import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, PORT = 8787 } = process.env;

if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
  console.warn(
    'Внимание: TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID не заданы в .env — заказы не будут доставляться.'
  );
}

const app = express();
app.use(express.json());

app.post('/api/order', async (req, res) => {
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
    return res.json({ ok: true });
  } catch (err) {
    console.error('Не удалось достучаться до Telegram API:', err);
    return res.status(502).json({ ok: false, error: 'Не удалось отправить заказ' });
  }
});

// В проде отдаём собранный фронтенд (npm run build) через этот же процесс.
const distDir = path.join(__dirname, '..', 'dist');
app.use(express.static(distDir));
app.use((_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Order server слушает http://localhost:${PORT}`);
});
