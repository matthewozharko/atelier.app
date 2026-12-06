module.exports = async function (req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Only POST" });
  const botToken = process.env.BOT_TOKEN;
  if (!botToken) return res.status(500).json({ error: "BOT_TOKEN не добавлен на Vercel" });

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});

    // Отправка готового постера 9:16 прямо пользователю в чат Telegram
    if (body.action === "poster") {
      const chatId = body.chatId;
      const imgB64 = body.imageBase64;
      if (!chatId || !imgB64) return res.status(400).json({ error: "Откройте приложение внутри Telegram" });

      const bin = Buffer.from(imgB64, "base64");
      const form = new FormData();
      form.append("chat_id", String(chatId));
      form.append("caption", "Твой разбор стиля в Atelier ✨\nПроверить свой лук: @atelier_style_ai_bot");
      form.append("photo", new Blob([bin], { type: "image/png" }), "atelier-story.png");

      const sr = await fetch("https://api.telegram.org/bot" + botToken + "/sendPhoto", {
        method: "POST",
        body: form
      });
      const sj = await sr.json();
      if (!sj.ok) return res.status(502).json({ error: sj.description || "Не удалось отправить фото" });
      return res.status(200).json({ ok: true });
    }

    // Создание счёта Telegram Stars
    const plan = body.plan || "month";
    const title = plan === "pack" ? "Пакет: 10 разборов Atelier" : "Atelier Клуб: Безлимит на месяц";
    const description = plan === "pack"
      ? "10 детальных разборов или прожарок с подбором образов под погоду"
      : "Безлимитные разборы, все 3 варианта капсул и AI-гардероб на 30 дней";
    const amount = plan === "pack" ? 50 : 150;

    const tgResp = await fetch("https://api.telegram.org/bot" + botToken + "/createInvoiceLink", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title,
        description: description,
        payload: "atelier_" + plan + "_" + Date.now(),
        provider_token: "",
        currency: "XTR",
        prices: [{ label: title, amount: amount }]
      })
    });

    const data = await tgResp.json();
    if (!data.ok) {
      return res.status(502).json({ error: "Telegram error: " + (data.description || "unknown") });
    }
    return res.status(200).json({ invoiceLink: data.result });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
