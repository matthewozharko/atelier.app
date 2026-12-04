module.exports = async function (req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Only POST allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Ключ GEMINI_API_KEY не добавлен в настройки Vercel' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const { imageBase64, mode, occasion } = body || {};

    if (!imageBase64) {
      return res.status(400).json({ error: 'Картинка не получена' });
    }

    const modePrompt = mode === 'roast'
      ? РЕЖИМ "ПРОЖАРКА": Пиши как остроумный, дерзкий стендап-комик и элитный фэшн-критик. Шути метко, ярко и смешно, но строго про одежду, обувь, цвета и сочетания (никогда не шути про лицо, тело или внешность человека!).
      : РЕЖИМ "ТОП-СТИЛИСТ": Пиши как дорогой персональный стилист. Спокойно, уважительно, с объяснением пропорций, фактур и цветовых сочетаний.;

    const systemInstruction = Ты — главный стилист закрытого модного клуба Atelier.
К тебе загрузили фото образа человека для повода: "${occasion || 'На каждый день'}".
${modePrompt}

Верни ответ СТРОГО в формате JSON (без лишнего текста и тегов) с такими полями:
{
  "score": 7.8,
  "vibe_tag": "Короткий тег до 3 слов (например: 'Городской шик' или 'Спортзал на выезде')",
  "headline": "Яркий заголовок-вердикт до 7 слов",
  "main_comment": "Основной разбор или смешная прожарка на 3-4 емких предложения",
  "good_points": ["Что сидит круто 1", "Что хорошо 2"],
  "bad_points": ["Что стоит поправить 1", "Что мешает 2"],
  "palette_hex": ["#1e293b", "#f8fafc", "#64748b", "#1e40af"],
  "shopping_list": [
    {
      "item": "Название конкретной вещи на русском (например: Широкие прямые джинсы графит)",
      "why": "Коротко зачем это сюда (до 6 слов)",
      "search_query": "широкие прямые джинсы графит"
    },
    {
      "item": "Вторая конкретная вещь (например: Матовые белые кожаные кеды)",
      "why": "Коротко зачем это сюда",
      "search_query": "кеды кожаные белые классические"
    }
  ]
};

    const models = ['gemini-3.8-flash', 'gemini-2.5-flash', 'gemini-2.0-flash'];
    let geminiData = null;
    let lastErr = '';

    for (const model of models) {
      const url = https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey};
      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [
              { text: systemInstruction },
              { inline_data: { mime_type: 'image/jpeg', data: imageBase64 } }
            ]
          }],
          generationConfig: {
            temperature: mode === 'roast' ? 0.85 : 0.4,
            responseMimeType: 'application/json'
          }
        })
      });

      if (resp.ok) {
        geminiData = await resp.json();
        break;
      } else {
        lastErr = await resp.text();
        if (resp.status !== 404 && resp.status !== 503) break;
      }
    }

    if (!geminiData) {
      return res.status(502).json({ error: 'Gemini временно недоступен: ' + lastErr.slice(0, 150) });
    }

    let rawText = geminiData.candidates[0].content.parts[0].text;
    rawText = rawText.replace(/`json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(rawText);

    return res.status(200).json(parsed);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};
