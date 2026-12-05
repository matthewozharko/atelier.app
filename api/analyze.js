module.exports = async function (req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Only POST allowed" });
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(500).json({ error: "No GEMINI_API_KEY" });

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const action = body.action || "analyze";
    const imageBase64 = body.imageBase64;
    const mode = body.mode || "roast";
    const occasion = body.occasion || "На каждый день";
    const weather = body.weather || "0°C";

    async function callGemini(modelPath, parts, isJson, temp) {
      const ctrl = new AbortController();
      const t = setTimeout(function () { ctrl.abort(); }, 20000);
      try {
        const cfg = { temperature: temp };
        if (isJson) cfg.responseMimeType = "application/json";
        const r = await fetch("https://generativelanguage.googleapis.com/v1beta/" + modelPath + ":generateContent?key=" + apiKey, {
          method: "POST",
          signal: ctrl.signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: parts }], generationConfig: cfg })
        });
        clearTimeout(t);
        return r;
      } catch (err) {
        clearTimeout(t);
        throw err;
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

    let promptParts = [];
    if (action === "wardrobe") {
      const items = body.items || [];
      const wPrompt = [
        "Ты стилист Atelier. Погода: " + weather + ". Не упоминай названия городов. Вещи в шкафу:",
        items.map(function (t, idx) { return idx + ": " + t; }).join("\n"),
        "Выбери лучший комплект под погоду. Верни СТРОГО JSON:",
        '{"score":9.5,"selected_indices":[0,1,2],"comment":"Почему это круто при ' + weather + ' (2 предложения)"}'
      ].join("\n");
      promptParts = [{ text: wPrompt }];
    } else {
      if (!imageBase64) return res.status(400).json({ error: "No image" });
      const modePrompt = mode === "roast"
        ? "РЕЖИМ ПРОЖАРКА: Пиши как дерзкий остроумный стендап-комик. Шути метко про одежду, обувь и вайб при погоде " + weather + " (никогда про лицо/тело и НИКОГДА не упоминай конкретные города вроде Питера или Москвы)."
        : "РЕЖИМ ТОП-СТИЛИСТ: Пиши как дорогой стилист. Спокойно разбери пропорции, цвета и соответствие погоде " + weather + " (без упоминания городов).";

      const promptText = [
        "Ты главный стилист Atelier. Повод: " + occasion + ". Погода: " + weather + ".",
        modePrompt,
        "ВАЖНО ДЛЯ ПОИСКА WILDBERRIES (search_query): В поле search_query ВСЕГДА пиши точный запрос: 1) тип вещи, 2) пол (мужской/женский, определи по фото), 3) фасон (удлиненный, широкие, оверсайз), 4) ПРОСТОЙ РУССКИЙ ЦВЕТ (не пиши 'айвори' или 'тауп' в поиск — пиши 'молочный', 'бежевый', 'графитовый', 'черный', 'коричневый'), чтобы на Wildberries сразу находилась именно такая вещь!",
        "Придумай 3 варианта капсулы под эту погоду. Верни СТРОГО JSON:",
        '{"score":7.8,"vibe_tag":"Тег до 3 слов","headline":"Заголовок до 7 слов","main_comment":"Разбор 3-4 предложения","good_points":["Плюс 1","Плюс 2"],"bad_points":["Минус 1","Минус 2"],"palette_hex":["#1e293b","#f8fafc","#64748b","#1e40af"],"capsules":[{"title":"Вариант 1: Базовый апгрейд","summary":"Описание образа под ' + weather + '","outfit_prompt":"outfit description in English","items":[{"item":"Вещь на русском","why":"Зачем","search_query":"пуховик мужской удлиненный бежевый"},{"item":"Вторая вещь","why":"Зачем","search_query":"брюки мужские широкие серые шерстяные"}]},{"title":"Вариант 2: Стрит-кэжуал","summary":"Тизер второго образа"},{"title":"Вариант 3: Вечерний люкс","summary":"Тизер третьего образа"}]}'
      ].join("\n");
      promptParts = [{ text: promptText }, { inline_data: { mime_type: "image/jpeg", data: imageBase64 } }];
    }

    let geminiData = null;
    const errs = [];
    const tempVal = mode === "roast" ? 0.85 : 0.4;

    for (let k = 0; k < 2; k++) {
      try {
        const r = await callGemini("models/gemini-3.8-flash", promptParts, true, tempVal);
        if (r.ok) { geminiData = await r.json(); break; }
        errs.push("3.8-flash(" + r.status + "): " + (await r.text()).slice(0, 70));
        if (r.status === 503) await new Promise(function (fn) { setTimeout(fn, 1500); });
        else break;
      } catch (e) { errs.push("3.8-flash: " + e.message); }
    }

    if (!geminiData) {
      const listR = await fetch("https://generativelanguage.googleapis.com/v1beta/models?key=" + apiKey);
      if (listR.ok) {
        const lj = await listR.json();
        const backups = (lj.models || []).filter(function (m) {
          const n = m.name;
          return m.supportedGenerationMethods && m.supportedGenerationMethods.indexOf("generateContent") !== -1 &&
            n !== "models/gemini-3.8-flash" && (n.indexOf("gemini") !== -1 || n.indexOf("gemma-3") !== -1) &&
            n.indexOf("1.5") === -1 && n.indexOf("2.0") === -1 && n.indexOf("2.5") === -1 &&
            n.indexOf("tts") === -1 && n.indexOf("image") === -1 && n.indexOf("robotics") === -1;
        }).map(function (m) { return m.name; }).slice(0, 3);

        for (let b = 0; b < backups.length; b++) {
          try {
            const r = await callGemini(backups[b], promptParts, backups[b].indexOf("gemini") !== -1, tempVal);
            if (r.ok) { geminiData = await r.json(); break; }
            errs.push(backups[b] + "(" + r.status + ")");
          } catch (e) { errs.push(backups[b] + ": " + e.message); }
        }
      }
    }

    if (!geminiData) return res.status(502).json({ error: "Перегруз ИИ: " + errs.join(" | ") });
    let rawText = geminiData.candidates[0].content.parts[0].text;
    const s = rawText.indexOf("{");
    const e = rawText.lastIndexOf("}");
    if (s !== -1 && e !== -1) rawText = rawText.slice(s, e + 1);
    return res.status(200).json(JSON.parse(rawText));
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
