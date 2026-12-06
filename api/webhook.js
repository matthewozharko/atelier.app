module.exports = async function (req, res) {
  if (req.method !== "POST") return res.status(200).send("OK");
  const botToken = process.env.BOT_TOKEN;
  if (!botToken) return res.status(200).send("No token");

  try {
    const update = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});

    if (update.pre_checkout_query) {
      await fetch("https://api.telegram.org/bot" + botToken + "/answerPreCheckoutQuery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pre_checkout_query_id: update.pre_checkout_query.id,
          ok: true
        })
      });
    } else if (update.message && update.message.successful_payment) {
      await fetch("https://api.telegram.org/bot" + botToken + "/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: update.message.chat.id,
          text: "Оплата прошла успешно! Доступ к Atelier активирован."
        })
      });
    } else if (update.message && update.message.text && update.message.text.indexOf("/start") === 0) {
      await fetch("https://api.telegram.org/bot" + botToken + "/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: update.message.chat.id,
          text: "Добро пожаловать в Atelier.\n\nНажмите кнопку ниже, чтобы сделать честный разбор или смешную прожарку вашего образа:",
          reply_markup: {
            inline_keyboard: [[
              { text: "Открыть Atelier", web_app: { url: "https://" + req.headers.host } }
            ]]
          }
        })
      });
    }
  } catch (e) {}

  return res.status(200).json({ ok: true });
};
