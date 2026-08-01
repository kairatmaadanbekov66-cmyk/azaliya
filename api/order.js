export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  const { name, phone, product, comment } = req.body || {};

  if (typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ ok: false, error: 'Укажите имя' });
  }
  if (typeof phone !== 'string' || !phone.trim()) {
    return res.status(400).json({ ok: false, error: 'Укажите телефон' });
  }
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.error('Telegram не настроен: нет токена или chat id');
    return res.status(500).json({ ok: false, error: 'Сервис временно недоступен' });
  }

  const lines = [
    '🌸 Новый заказ с сайта AZALIYA',
    '',
    `Имя: ${name.trim()}`,
    `Телефон: ${phone.trim()}`,
  ];
  if (typeof product === 'string' && product.trim()) lines.push(`Букет: ${product.trim()}`);
  if (typeof comment === 'string' && comment.trim()) lines.push(`Комментарий: ${comment.trim()}`);

  try {
    const tgRes = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: lines.join('\n') }),
      }
    );
    const data = await tgRes.json();
    if (!data.ok) {
      console.error('Ошибка Telegram API:', data);
      return res.status(502).json({ ok: false, error: 'Не удалось отправить заказ' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Не удалось достучаться до Telegram API:', err);
    return res.status(502).json({ ok: false, error: 'Не удалось отправить заказ' });
  }
}
