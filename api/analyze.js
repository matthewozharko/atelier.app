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
    const weather = body.weather || "0°C, прохладно";

    const listResp = await fetch("https://generativelanguage.googleapis.com/v1beta/models?key=" + apiKey);
    let allModels = [];
    if (listResp.ok) {
      const listJson = await listResp.json();
      allModels = (listJson.models || [])
        .filter(function (m) { return m.supportedGenerationMethods && m.supportedGenerationMethods.indexOf("generateContent") !== -1; })
        .map(function (m) { return m.name; });
    }

    // --- РЕЖИМ ВИРТУАЛЬНОЙ ПРИМЕРКИ (AI TRY-ON) ---
    if (action === "tryon") {
      if (!imageBase64) return res.status(400).json({ error: "No image" });
      const outfitText = body.outfit || "стильный современный кэжуал";
      const imgModels = allModels.filter(function (n) {
        return n.indexOf("image") !== -1 || n.indexOf("banana") !== -1;
      });
      if (imgModels.length === 0) {
        return res.status(200).json({ unavailable: true, message: "Модель генерации изображений доступна только на PRO-тарифе API." });
      }
      for (let i = 0; i < imgModels.length; i++) {
        const mName = imgModels[i];
        const r = await fetch("https://generativelanguage.googleapis.com/v1beta/" + mName + ":generateContent?key=" + apiKey, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{
              parts: [
                { text: "Edit this photo: keep the exact same person, face, hair, body proportions, pose and mirror background, but replace their clothes with: " + outfitText + ". Realistic photography, natural lighting." },
                { inline_data: { mime_type: "image/jpeg", data: imageBase64 } }
              ]
            }],
            generationConfig: { responseModalities: ["IMAGE", "TEXT"] }
          })
        });
        if (r.ok) {
          const j = await r.json();
          const parts = (j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || [];
          for (let p = 0; p < parts.length; p++) {
            const idata = parts[p].inlineData || parts[p].inline_data;
            if (idata && idata.data) {
              return res.status(200).json({ image: "data:" + (idata.mimeType  idata.mime_type  "image/png") + ";base64," + idata.data });
            }
          }
        }
      }
      return res.status(200).json({ unavailable: true, message: "Бесплатный лимит фото-примерки исчерпан. Функция доступна в подписке." });
    }

    // Подбор текстовой Vision-модели
    let candidateModels = [];
    const priority = ["models/gemini-3.8-flash", "models/gemini-3.8-flash-lite", "models/gemini-3.8-pro", "models/gemini-flash-latest"];
    priority.forEach(function (p) { if (allModels.indexOf(p) !== -1) candidateModels.push(p); });
    allModels.forEach(function (name) {
      if (candidateModels.indexOf(name) === -1 && (name.indexOf("gemini") !== -1 || name.indexOf("gemma-3") !== -1) &&
          name.indexOf("2.0") === -1 && name.indexOf("2.5") === -1 && name.indexOf("1.5") === -1 &&
          name.indexOf("tts") === -1 && name.indexOf("robotics") === -1 && name.indexOf("image") === -1) {
        candidateModels.push(name);
      }
    });
    if (candidateModels.length === 0) candidateModels = ["models/gemini-3.8-flash", "models/gemini-flash-latest"];
    const attempts = [candidateModels[0]].concat(candidateModels.slice(0, 4));
    // --- РЕЖИМ ПОДБОРА ИЗ ГАРДЕРОБА ---
    let promptParts = [];
    if (action === "wardrobe") {
      const items = body.items || [];
      const wPrompt = [
        "Ты стилист Atelier. Погода на улице: " + weather + ".",
        "Вот список вещей в шкафу пользователя (с индексами от 0):",
        items.map(function (t, idx) { return idx + ": " + t; }).join("\n"),
        "Выбери лучший комплект под указанную погоду (зимой обязательно теплую куртку/ботинки, летом легкое). Верни СТРОГО JSON:",
        '{"score":9.5,"selected_indices":[0,1,2],"comment":"Короткое объяснение в 2 предложения почему это круто смотрится при погоде ' + weather + '"}'
      ].join("\n");
      promptParts = [{ text: wPrompt }];
    } else {
      if (!imageBase64) return res.status(400).json({ error: "No image" });
      const modePrompt = mode === "roast"
        ? "РЕЖИМ ПРОЖАРКА: Пиши как дерзкий остроумный стендап-комик и модный критик. Шути метко про одежду, обувь и сочетания с учетом погоды " + weather + " (никогда про лицо и тело!)."
        : "РЕЖИМ ТОП-СТИЛИСТ: Пиши как дорогой персональный стилист. Спокойно, с разбором пропорций, фактур, цветов и соответствия погоде " + weather + ".";

      const promptText = [
        "Ты главный стилист клуба Atelier. Повод: " + occasion + ". Погода на улице: " + weather + ".",
        modePrompt,
        "Также придумай 3 разных готовых варианта капсулы (как можно одеться лучше с учетом погоды " + weather + ").",
        "Верни ответ СТРОГО как чистый JSON без лишнего текста:",
        '{"score":7.8,"vibe_tag":"Тег до 3 слов","headline":"Заголовок до 7 слов","main_comment":"Разбор 3-4 предложения","good_points":["Плюс 1","Плюс 2"],"bad_points":["Минус 1","Минус 2"],"palette_hex":["#1e293b","#f8fafc","#64748b","#1e40af"],"capsules":[{"title":"Вариант 1: Базовый апгрейд","summary":"Краткое описание образа под погоду ' + weather + '","outfit_prompt":"stylish outfit description in English for image editing","items":[{"item":"Вещь на русском","why":"Зачем","search_query":"поиск на wildberries"},{"item":"Вторая вещь","why":"Зачем","search_query":"поиск на wildberries"}]},{"title":"Вариант 2: Стрит-кэжуал","summary":"Тизер второго образа (2 предложения)"},{"title":"Вариант 3: Вечерний люкс","summary":"Тизер третьего образа (2 предложения)"}]}'
      ].join("\n");
      promptParts = [{ text: promptText }, { inline_data: { mime_type: "image/jpeg", data: imageBase64 } }];
    }

    let geminiData = null;
    let errorLog = [];
    for (let i = 0; i < attempts.length; i++) {
      const modelName = attempts[i];
      const reqBody = {
        contents: [{ parts: promptParts }],
        generationConfig: { temperature: mode === "roast" ? 0.85 : 0.4 }
      };
      if (modelName.indexOf("gemini") !== -1) reqBody.generationConfig.responseMimeType = "application/json";

      const resp = await fetch("https://generativelanguage.googleapis.com/v1beta/" + modelName + ":generateContent?key=" + apiKey, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reqBody)
      });

      if (resp.ok) {
        const json = await resp.json();
        if (json.candidates && json.candidates[0] && json.candidates[0].content) { geminiData = json; break; }
      } else {
        const errTxt = await resp.text();
        errorLog.push(modelName + " (" + resp.status + "): " + errTxt.slice(0, 80));
        if (resp.status === 503) await new Promise(function (r) { setTimeout(r, 1000); });
      }
    }

    if (!geminiData) return res.status(502).json({ error: "Модели заняты: " + errorLog.join(" ; ") });

    let rawText = geminiData.candidates[0].content.parts[0].text;
    const s = rawText.indexOf("{");
    const e = rawText.lastIndexOf("}");
    if (s !== -1 && e !== -1) rawText = rawText.slice(s, e + 1);
    return res.status(200).json(JSON.parse(rawText));
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
