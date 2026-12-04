module.exports = async function (req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Only POST allowed" });
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(500).json({ error: "No GEMINI_API_KEY" });

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const imageBase64 = body.imageBase64;
    const mode = body.mode || "roast";
    const occasion = body.occasion || "На каждый день";
    if (!imageBase64) return res.status(400).json({ error: "No image" });

    const modePrompt = mode === "roast"
      ? "РЕЖИМ ПРОЖАРКА: Пиши как дерзкий остроумный стендап-комик и модный критик. Шути метко про одежду, обувь и сочетания (никогда про лицо и тело!)."
      : "РЕЖИМ ТОП-СТИЛИСТ: Пиши как дорогой персональный стилист. Спокойно, с разбором пропорций, фактур и цветов.";

    const promptText = [
      "Ты главный стилист клуба Atelier. Повод: " + occasion + ".",
      modePrompt,
      "Верни ответ СТРОГО как чистый JSON без лишнего текста:",
      '{"score":7.8,"vibe_tag":"Тег до 3 слов","headline":"Заголовок до 7 слов","main_comment":"Разбор 3-4 предложения","good_points":["Плюс 1","Плюс 2"],"bad_points":["Минус 1","Минус 2"],"palette_hex":["#1e293b","#f8fafc","#64748b","#1e40af"],"shopping_list":[{"item":"Вещь на русском","why":"Зачем","search_query":"поиск на wildberries"},{"item":"Вещь 2","why":"Зачем","search_query":"поиск на wildberries"}]}'
    ].join("\n");

    const listResp = await fetch("https://generativelanguage.googleapis.com/v1beta/models?key=" + apiKey);
    let candidateModels = [];
    if (listResp.ok) {
      const listJson = await listResp.json();
      const allModels = (listJson.models || [])
        .filter(function (m) { return m.supportedGenerationMethods && m.supportedGenerationMethods.indexOf("generateContent") !== -1; })
        .map(function (m) { return m.name; });
      const priority = ["models/gemini-3.8-flash", "models/gemini-3.8-flash-lite", "models/gemini-3.8-pro", "models/gemini-flash-latest"];
      priority.forEach(function (p) { if (allModels.indexOf(p) !== -1) candidateModels.push(p); });
      allModels.forEach(function (name) {
        if (candidateModels.indexOf(name) === -1 && (name.indexOf("gemini") !== -1 || name.indexOf("gemma-3") !== -1) &&
            name.indexOf("2.0") === -1 && name.indexOf("2.5") === -1 && name.indexOf("1.5") === -1 &&
            name.indexOf("tts") === -1 && name.indexOf("robotics") === -1 && name.indexOf("image") === -1) {
          candidateModels.push(name);
        }
      });
    }
    if (candidateModels.length === 0) candidateModels = ["models/gemini-3.8-flash", "models/gemini-flash-latest"];

    const attempts = [candidateModels[0]].concat(candidateModels.slice(0, 4));
    let geminiData = null;
    let errorLog = [];

    for (let i = 0; i < attempts.length; i++) {
      const modelName = attempts[i];
      const reqBody = {
        contents: [{ parts: [{ text: promptText }, { inline_data: { mime_type: "image/jpeg", data: imageBase64 } }] }],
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
