import { createReadStream } from 'node:fs';
import { appendFile, mkdir, readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 3001);
const distDir = path.join(__dirname, 'dist');
const leadsDir = process.env.LEADS_DIR || path.join(__dirname, 'leads');
const leadsFile = path.join(leadsDir, 'orders.jsonl');
const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN || '';
const telegramChatId = process.env.TELEGRAM_CHAT_ID || '';

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

function sendJson(response, status, payload) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  response.end(JSON.stringify(payload));
}

function sanitize(value, maxLength = 300) {
  return String(value || '').trim().slice(0, maxLength);
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function readJsonBody(request) {
  const chunks = [];
  let size = 0;

  for await (const chunk of request) {
    size += chunk.length;
    if (size > 1024 * 1024) {
      throw new Error('Слишком большой запрос');
    }
    chunks.push(chunk);
  }

  const rawBody = Buffer.concat(chunks).toString('utf8');
  return rawBody ? JSON.parse(rawBody) : {};
}

async function sendTelegram(lead) {
  if (!telegramBotToken || !telegramChatId) {
    return false;
  }

  const text = [
    '<b>Новая заявка НиБНиМ</b>',
    `Имя: ${escapeHtml(lead.name)}`,
    `Телефон: ${escapeHtml(lead.phone)}`,
    `Формат: ${escapeHtml(lead.format)}`,
    `Страница: ${escapeHtml(lead.page)}`,
    `Дата: ${escapeHtml(lead.createdAt)}`,
  ].join('\n');

  const response = await fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: telegramChatId,
      text,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Telegram API error: ${response.status} ${details}`);
  }

  return true;
}

async function handleOrder(request, response) {
  try {
    const body = await readJsonBody(request);
    const lead = {
      createdAt: new Date().toISOString(),
      name: sanitize(body.name, 120),
      phone: sanitize(body.phone, 80),
      format: sanitize(body.format, 160),
      page: sanitize(body.page, 500),
      userAgent: sanitize(request.headers['user-agent'], 500),
      ip: sanitize(request.headers['x-forwarded-for'] || request.socket.remoteAddress, 120),
    };

    if (!lead.name || !lead.phone || !lead.format) {
      sendJson(response, 400, {
        ok: false,
        message: 'Заполните имя, телефон и формат мероприятия.',
      });
      return;
    }

    await mkdir(leadsDir, { recursive: true });
    await appendFile(leadsFile, `${JSON.stringify(lead)}\n`, 'utf8');

    let telegramSent = false;
    try {
      telegramSent = await sendTelegram(lead);
    } catch (error) {
      console.error(error);
    }

    sendJson(response, 200, {
      ok: true,
      saved: true,
      telegramSent,
    });
  } catch (error) {
    console.error(error);
    sendJson(response, 500, {
      ok: false,
      message: 'Не удалось принять заявку. Попробуйте написать нам в Telegram.',
    });
  }
}

async function serveStatic(request, response) {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const safePath = path.normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  const requestedPath = path.join(distDir, safePath === '/' ? 'index.html' : safePath);

  let filePath = requestedPath;
  try {
    const fileStat = await stat(filePath);
    if (fileStat.isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }
  } catch {
    filePath = path.join(distDir, 'index.html');
  }

  try {
    const extension = path.extname(filePath);
    const contentType = mimeTypes[extension] || 'application/octet-stream';
    response.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': extension === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable',
    });
    createReadStream(filePath).pipe(response);
  } catch {
    const fallback = await readFile(path.join(distDir, 'index.html'));
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(fallback);
  }
}

createServer((request, response) => {
  if (request.method === 'POST' && request.url === '/api/order') {
    handleOrder(request, response);
    return;
  }

  if (request.method === 'GET' || request.method === 'HEAD') {
    serveStatic(request, response);
    return;
  }

  sendJson(response, 405, { ok: false, message: 'Method not allowed' });
}).listen(port, () => {
  console.log(`NiB NiM server listening on http://localhost:${port}`);
});
