module.exports = async function (req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Only POST" });
  const botToken = process.env.BOT_TOKEN;
  if (!botToken) return res.status(500).json({ error: "BOT_TOKEN не добавлен на Vercel" });

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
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
