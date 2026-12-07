const { createHmac, timingSafeEqual } = require('node:crypto');

function telegramLaunch(raw, token) {
  if (typeof raw !== 'string' || raw.length > 16384) return null;
  const fields = new URLSearchParams(raw);
  const hash = fields.get('hash') || '';
  if (!/^[a-f0-9]{64}$/.test(hash)) return null;
  fields.delete('hash');
  fields.sort();
  const data = Array.from(fields, ([key, value]) => key + '=' + value).join('\n');
  const secret = createHmac('sha256', 'WebAppData').update(token).digest();
  const expected = createHmac('sha256', secret).update(data).digest();
  if (!timingSafeEqual(expected, Buffer.from(hash, 'hex'))) return null;
  const age = Date.now() / 1000 - Number(fields.get('auth_date'));
  if (!Number.isFinite(age) || age < -60 || age > 86400) return null;
  const user = JSON.parse(fields.get('user') || 'null');
  if (!user || !Number.isSafeInteger(user.id) || user.id <= 0 || user.is_bot) return null;
  const match = /^ref_([1-9]\d{0,15})$/.exec(fields.get('start_param') || '');
  return { id: String(user.id), inviter: match ? match[1] : '' };
}

// The first recorded launch and its reward commit together.
const launchScript = `
  if redis.call('SET', KEYS[1], '1', 'NX') and ARGV[1] == '1' then
    if redis.call('EXISTS', KEYS[2]) == 1 then
      redis.call('INCRBY', KEYS[3], 2)
    end
  end
  return tonumber(redis.call('GET', KEYS[4]) or '0')
`;
const spendScript = `
  local balance = tonumber(redis.call('GET', KEYS[1]) or '0')
  if redis.call('EXISTS', KEYS[2]) == 1 then return balance end
  if balance < 1 then return -1 end
  redis.call('SET', KEYS[2], '1', 'EX', 172800)
  return redis.call('DECR', KEYS[1])
`;

// Telegram is the durable ledger. A warm function only requests new transactions.
const monthLength = 30 * 24 * 60 * 60 * 1000;
const purchases = new Map();
let offset = 0;
let checkedAt = 0;
let pending;

async function syncPayments(token) {
  while (true) {
    const response = await fetch('https://api.telegram.org/bot' + token + '/getStarTransactions', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ offset, limit: 100 }), signal: AbortSignal.timeout(6000)
    });
    if (!response.ok) throw new Error('Ledger unavailable');
    const page = await response.json();
    if (!page.ok || !Array.isArray(page.result?.transactions)) throw new Error('Invalid ledger');
    for (const tx of page.result.transactions) {
      const payer = tx.source;
      if (payer?.type === 'user' && payer.transaction_type === 'invoice_payment' &&
          tx.amount === 150 && /^atelier_month_\d+$/.test(payer.invoice_payload || '')) {
        const id = String(payer.user.id);
        if (!purchases.has(id)) purchases.set(id, new Map());
        purchases.get(id).set(tx.id, tx.date * 1000);
      } else if (tx.receiver?.type === 'user') {
        // Telegram uses the original transaction ID for its refund.
        purchases.get(String(tx.receiver.user.id))?.delete(tx.id);
      }
    }
    offset += page.result.transactions.length;
    if (page.result.transactions.length < 100) break;
  }
  checkedAt = Date.now();
}

async function clubExpiry(id, token) {
  if (Date.now() - checkedAt >= 5000) {
    if (!pending) pending = syncPayments(token).finally(() => { pending = null; });
    await pending;
  }
  const dates = purchases.get(id);
  let until = 0;
  if (dates) {
    for (const date of Array.from(dates.values()).sort((a, b) => a - b)) {
      until = Math.max(until, date) + monthLength;
    }
  }
  return until;
}

module.exports = async function (req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();
  const { BOT_TOKEN, UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = process.env;
  if (!BOT_TOKEN) return res.status(503).json({ error: 'Приглашения пока не настроены.' });
  let body, launch;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    launch = telegramLaunch(body.initData, BOT_TOKEN);
  } catch { return res.status(400).json({ error: 'Некорректный запрос.' }); }
  if (!launch) return res.status(401).json({ error: 'Открой Atelier заново через Telegram.' });
  if (body.action === 'club') {
    try { return res.status(200).json({ until: await clubExpiry(launch.id, BOT_TOKEN) }); }
    catch { return res.status(503).json({ error: 'Не удалось проверить Клуб. Попробуй ещё раз.' }); }
  }
  if (!url || !token) return res.status(503).json({ error: 'Приглашения пока не настроены.' });
  const prefix = 'atelier:ref:v1:';
  const user = prefix + launch.id;
  const inviter = prefix + launch.inviter;
  let command;
  if (body.action === 'launch') {
    command = ['EVAL', launchScript, 4, user + ':seen', inviter + ':seen', inviter + ':credits', user + ':credits',
      launch.inviter && launch.inviter !== launch.id ? '1' : '0'];
  } else if (body.action === 'spend' && /^[a-f0-9-]{36}$/.test(body.requestId || '')) {
    command = ['EVAL', spendScript, 2, user + ':credits', user + ':used:' + body.requestId];
  } else return res.status(400).json({ error: 'Неизвестная операция.' });
  try {
    const response = await fetch(url, {
      method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify(command), signal: AbortSignal.timeout(6000)
    });
    const data = await response.json();
    if (!response.ok || !Number.isSafeInteger(data.result)) throw new Error();
    if (data.result < 0) return res.status(409).json({ error: 'Бонусные разборы закончились.' });
    return res.status(200).json({ balance: data.result, inviteCode: 'ref_' + launch.id });
  } catch { return res.status(503).json({ error: 'Не удалось обновить бонусы. Попробуй ещё раз.' }); }
};
