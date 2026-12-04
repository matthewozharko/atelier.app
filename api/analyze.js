for (let i = 0; i < attempts.length; i++) {
      const modelName = attempts[i];
      const url = "https://generativelanguage.googleapis.com/v1beta/" + modelName + ":generateContent?key=" + apiKey;

      const reqBody = {
        contents: [{
          parts: [
            { text: systemInstruction },
            { inline_data: { mime_type: "image/jpeg", data: imageBase64 } }
          ]
        }],
        generationConfig: {
          temperature: mode === "roast" ? 0.85 : 0.4
        }
      };

      if (modelName.indexOf("gemini") !== -1) {
        reqBody.generationConfig.responseMimeType = "application/json";
      }

      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reqBody)
      });

      if (resp.ok) {
        const json = await resp.json();
        if (json.candidates && json.candidates[0] && json.candidates[0].content) {
          geminiData = json;
          break;
        }
      } else {
        const errTxt = await resp.text();
        errorLog.push(modelName + " (" + resp.status + "): " + errTxt.slice(0, 80));
        if (resp.status === 503) {
          await new Promise(function (r) { setTimeout(r, 1000); });
        }
      }
    }

    if (!geminiData) {
      return res.status(502).json({
        error: "Модели заняты. Проверены: " + candidateModels.slice(0, 6).join(", ") + " | Лог: " + errorLog.join(" ; ")
      });
    }

    let rawText = geminiData.candidates[0].content.parts[0].text;
    const startIdx = rawText.indexOf("{");
    const endIdx = rawText.lastIndexOf("}");
    if (startIdx !== -1 && endIdx !== -1) {
      rawText = rawText.slice(startIdx, endIdx + 1);
    }
    const parsed = JSON.parse(rawText);

    return res.status(200).json(parsed);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};
