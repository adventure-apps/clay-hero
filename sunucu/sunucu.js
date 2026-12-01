// Minik Araba bağlantı servisi: WebSocket sunucusu. Caddy arkasında 127.0.0.1:8787'de çalışır (SSL'i Caddy verir).
'use strict';
const http = require('http');
const { WebSocketServer } = require('ws');
const { Santral } = require('./odalar');

const PORT = +process.env.PORT || 8787;
// Yalnızca oyunun yayınlandığı adreslerden bağlantı kabul edilir (virgülle ayrılmış liste, IZINLI ortam değişkeni)
const IZINLI = (process.env.IZINLI || 'https://adventure-apps.github.io,https://www.adventuredigital.com,https://adventuredigital.com').split(',').map(s => s.trim()).filter(Boolean);
const santral = new Santral();

const srv = http.createServer((req, res) => {
  if (req.url === '/saglik') { res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ tamam: true, ...santral.ozet() })); }
  else { res.writeHead(404); res.end(); }
});
const wss = new WebSocketServer({ server: srv, path: '/ws', maxPayload: 8192,
  verifyClient: info => IZINLI.includes(info.origin || '') });

wss.on('connection', ws => {
  const b = santral.baglan(m => { if (ws.readyState === 1 && ws.bufferedAmount < 262144) ws.send(m); });
  ws.canli = true; ws.on('pong', () => { ws.canli = true; });
  ws.on('message', (veri, ikili) => { if (!ikili) santral.ileti(b, veri.toString()); });
  ws.on('close', () => santral.kopar(b)); ws.on('error', () => {});
});
// kopmuş bağlantıları temizle
setInterval(() => { for (const ws of wss.clients) { if (!ws.canli) { ws.terminate(); continue; } ws.canli = false; ws.ping(); } }, 25000);
srv.listen(PORT, '127.0.0.1', () => console.log('Minik Araba bağlantı servisi hazır, kapı', PORT, 'izinli:', IZINLI.join(' ')));
