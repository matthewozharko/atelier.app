module.exports = async function (req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Only POST allowed" });
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(500).json({ error: "No GEMINI_API_KEY" });

  try {
    let body;
    try { body = typeof req.body === "string" ? JSON.parse(req.body) : req.body; }
    catch { return res.status(400).json({error:"Не удалось прочитать запрос. Выбери фото ещё раз."}); }
    if (!body || typeof body !== "object") return res.status(400).json({error:"Пустой запрос."});
    const action = body.action || "analyze";
    const imageBase64 = body.imageBase64;
    const mode = body.mode || "roast";
    const occasion = body.occasion || "На каждый день";
    const weather = body.weather || "0°C";

    const deadline = Date.now()+26500;
    async function callGemini(modelPath, parts, isJson, temp) {
      const ctrl = new AbortController();
      const t = setTimeout(function () { ctrl.abort(); }, Math.min(16000, Math.max(1, deadline - Date.now())));
      try {
        const cfg = { temperature: temp };
        if (isJson) cfg.responseMimeType = "application/json";
        const r = await fetch("https://generativelanguage.googleapis.com/v1beta/" + modelPath + ":generateContent?key=" + apiKey, {
          method: "POST",
          signal: ctrl.signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: parts }], generationConfig: cfg })
        });
        return {ok:r.ok,status:r.status, payload:r.ok ? await r.json() : null};
      } finally {
        clearTimeout(t);
      }
    }

    if (action === "tryon") {
      if (!imageBase64) return res.status(400).json({ error: "No image" });
      const outfitText = body.outfit || "stylish modern outfit";
      const listR = await fetch("https://generativelanguage.googleapis.com/v1beta/models?key=" + apiKey);
      let imgModels = [];
      if (listR.ok) {
        const lj = await listR.json();
        imgModels = (lj.models || []).filter(function (m) {
          return m.supportedGenerationMethods && m.supportedGenerationMethods.indexOf("generateContent") !== -1 &&
            (m.name.indexOf("image") !== -1 || m.name.indexOf("banana") !== -1);
        }).map(function (m) { return m.name; });
      }
      for (let i = 0; i < imgModels.length; i++) {
        try {
          const r = await fetch("https://generativelanguage.googleapis.com/v1beta/" + imgModels[i] + ":generateContent?key=" + apiKey, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [
                { text: "Edit this photo: keep the exact same person, face and background, replace only their clothes with: " + outfitText + ". Realistic photo." },
                { inline_data: { mime_type: "image/jpeg", data: imageBase64 } }
              ]}],
              generationConfig: { responseModalities: ["IMAGE", "TEXT"] }
            })
          });
          if (r.ok) {
            const j = await r.json();
            const parts = (j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || [];
            for (let p = 0; p < parts.length; p++) {
              const idata = parts[p].inlineData || parts[p].inline_data;
              if (idata && idata.data) {
                return res.status(200).json({ image: "data:" + (idata.mimeType || idata.mime_type || "image/png") + ";base64," + idata.data });
              }
            }
          }
        } catch (e) {}
      }
      return res.status(200).json({ unavailable: true, message: "Виртуальная примерка доступна на PRO-тарифе API (на бесплатном лимите генерация фото закрыта)." });
    }

    const codes = [...new Set(Array.from(String(occasion).matchAll(/\b(AT(?:10|[1-9]))\s+[a-z0-9]+:/gi), m=>m[1].toUpperCase()))];
    const wardrobe = action === "wardrobe";
    if (wardrobe && (!Array.isArray(body.items) || !body.items.length)) return res.status(400).json({error:"Добавь вещи в гардероб."});
    let promptParts = [];
    if (action === "wardrobe") {
      const items = body.items || [];
      const wPrompt = [
        "Ты стилист Atelier. Погода: " + weather + ". Не упоминай названия городов. Вещи в шкафу:",
        items.map(function (t, idx) { return idx + ": " + t; }).join("\n"),
        "Выбери лучший комплект под погоду. Верни СТРОГО JSON:",
        '{"score":9.5,"selected_indices":[0,1,2],"comment":"Объясни выбор в двух предложениях."}' 
      ].join("\n");
      promptParts = [{ text: wPrompt }];
    } else {
      if (!imageBase64) return res.status(400).json({ error: "No image" });
      const modePrompt = mode === "roast"
        ? "РЕЖИМ ПРОЖАРКА: Пиши как дерзкий остроумный стендап-комик. Шути доброжелательно только про сочетание вещей. Для рекомендаций учти погоду " + weather + " (никогда про лицо/тело и НИКОГДА не упоминай конкретные города вроде Питера или Москвы)."
        : "РЕЖИМ ТОП-СТИЛИСТ: Пиши как дорогой стилист. Спокойно разбери пропорции и цвета на фото. Для рекомендаций учти погоду " + weather + " (без упоминания городов).";

      const context = String(occasion)
        .replace(/В title каждой капсулы.*?Без ссылок и артикулов\./s,"Без ссылок и артикулов.")
        .replace(/В поиске опиши вещь.*?ярлыков\./s,"");
      const promptText = [
        "Ты стилист Atelier. Пиши по-русски. Оценивай одежду на фото, без оценок внешности, тела, возраста, достатка или стоимости бренда. Для новых комплектов задана погода " + weather,
        modePrompt, context,
        codes.length ? "Выбери три разных кода из списка в порядке убывания соответствия. В capsules верни только title с кодом. Вещи уже сохранены в приложении. Не пиши items, summary, search_query или названия новых вещей." :
          "Предложи три разных комплекта. В каждом верни title, summary и массив items с полями item и why.",
        "Верни один JSON-объект без Markdown. Сначала определи фактический стиль фото. Оцени только его. Не штрафуй за несовпадение с желаемым стилем, поводом или температурой. Режим юмора меняет только тон. В criteria верни 4 числа от 0 до 10 по порядку: силуэт и пропорции, палитра, согласованность вещей, детали и обувь. Для невидимого критерия верни null. 5 — нейтральное сочетание, 7 — удачное, 9 — цельное и выразительное. Обоснуй оценку видимыми признаками. Отдельно в конце main_comment объясни переход к запрошенному стилю на примере первого выбранного AT, сравни крой или палитру с фото и предложи одно изменение без покупок. AT не печатай в комментарии. Не выдумывай скрытые вещи. main_comment до 4 предложений, по два коротких плюса и минуса, 4 цвета #RRGGBB.",
        JSON.stringify({criteria:[8,7,8,null],vibe_tag:"Вайб",headline:"Заголовок",main_comment:"Разбор",good_points:["Плюс"],bad_points:["Минус"],palette_hex:["#1e293b"],
          capsules:codes.length ? codes.slice(0,3).map(title=>({title})) : [{title:"Образ",summary:"Идея",items:[{item:"Бренд и модель",why:"Причина"}]}]})
      ].join("\n");
      promptParts = [{ text: promptText }, { inline_data: { mime_type: "image/jpeg", data: imageBase64 } }];
    }

    // Удаляем только запятые перед закрывающей скобкой вне строк.
    function parseAnswer(text) {
      const t = text.trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"");
      try { return JSON.parse(t); } catch {}
      const repaired = t.replace(/"(?:[^"\\]|\\.)*"|,(?=\s*[}\]])/g, token => token === "," ? "" : token);
      try { return JSON.parse(repaired); } catch { return null; }
    }
    const nonempty = s => typeof s === "string" && s.trim().length > 0;
    function validated(d) {
      if(!wardrobe && Array.isArray(d?.criteria) && d.criteria.length===4 && d.criteria.every(v=>v===null||(Number.isFinite(v)&&v>=0&&v<=10))){
        const nums=d.criteria.filter(Number.isFinite);
        if(nums.length<2)return null;
        d.score=Math.round(10*nums.reduce((a,b)=>a+b,0)/nums.length)/10;
      }else if(!wardrobe)return null;
      if (!d || !Number.isFinite(d.score) || d.score < 0 || d.score > 10) return null;
      if (wardrobe) {
        const ids = d.selected_indices;
        if (!nonempty(d.comment) || !Array.isArray(ids) || !ids.length ||
            !ids.every(i => Number.isInteger(i) && i>=0 && i<body.items.length)) return null;
        return {score:d.score,comment:d.comment,selected_indices:[...new Set(ids)]};
      }
      if (!nonempty(d.headline) || !nonempty(d.main_comment) ||
          ![d.good_points,d.bad_points].every(arr=>Array.isArray(arr)&&arr.every(nonempty)) ||
          !Array.isArray(d.palette_hex) || !Array.isArray(d.capsules)) return null;
      let capsules=d.capsules;
      if (codes.length) {
        const selected = capsules.map(c=>typeof c==="string"?c:c?.title)
          .filter(nonempty).map(s=>s.trim().toUpperCase()).filter(s=>codes.includes(s));
        if (!selected.length) return null;
        capsules=[...new Set([...selected,...codes])].slice(0,3).map(title=>({title}));
      } else if (!capsules.length || !capsules.every(c=>nonempty(c?.title)&&Array.isArray(c.items)&&c.items.length&&c.items.every(v=>nonempty(v?.item)))) return null;
      return {score:d.score,criteria:d.criteria,headline:d.headline,vibe_tag:nonempty(d.vibe_tag)?d.vibe_tag:"",
        main_comment:d.main_comment,good_points:d.good_points,bad_points:d.bad_points,
        palette_hex:d.palette_hex.filter(c=>typeof c==="string"&&/^#[a-f0-9]{6}$/i.test(c)).slice(0,6),capsules};
    }
    let attempts=0;
    async function attempt(model) {
      if (Date.now()>=deadline-500) return null;
      try {
        const temp = attempts++ ? 0.15 : wardrobe ? 0.25 : mode==="roast" ? 0.65 : 0.35;
        const r = await callGemini(model,promptParts,model.includes("gemini"),temp);
        if (!r.ok) {
          console.warn("Atelier provider",model,r.status);
          return {skip:[400,401,403,404,429].includes(r.status)};
        }
        for(const candidate of r.payload?.candidates || []) {
          if (candidate.finishReason && candidate.finishReason!=="STOP") continue;
          const parts = candidate.content?.parts;
          if (!Array.isArray(parts)) continue;
          const answer=parts.filter(p=>!p?.thought && typeof p?.text==="string").map(p=>p.text).join("");
          const result=validated(parseAnswer(answer));
          if(result) return {result};
        }
        console.warn("Atelier invalid model output",model,r.payload?.candidates?.[0]?.finishReason);
      } catch(e) { console.warn("Atelier provider request failed",model,e.name); }
      return null;
    }
    const primary="models/gemini-3.8-flash";
    for(let i=0;i<2;i++){
      const reply=await attempt(primary);
      if(reply?.result) return res.status(200).json(reply.result);
      if(reply?.skip) break;
    }
    if(Date.now()<deadline-1000){
      try {
        const list=await fetch("https://generativelanguage.googleapis.com/v1beta/models?key="+apiKey,
          {signal:AbortSignal.timeout(Math.min(3500,deadline-Date.now()))});
        const available=list.ok ? (await list.json()).models || [] : [];
        const backups=available.filter(m=>m.supportedGenerationMethods?.includes("generateContent") &&
          m.name!==primary && /^models\/gemini-/.test(m.name) &&
          !/tts|image|robotics|audio|live|embedding|computer-use|deep-research/.test(m.name))
          .sort((a,b)=>Number(b.name.includes("flash"))-Number(a.name.includes("flash")));
        for(const m of backups.slice(0,3)){
          const reply=await attempt(m.name);
          if(reply?.result) return res.status(200).json(reply.result);
        }
      } catch(e) { console.warn("Atelier fallback unavailable",e.name); }
    }
    return res.status(502).json({error:"Не удалось получить полный разбор. Попробуй ещё раз через минуту."});
  } catch (err) {
    console.warn("Atelier analysis failed",err.name);
    return res.status(500).json({error:"Не удалось выполнить запрос. Попробуй ещё раз."});
  }
};
