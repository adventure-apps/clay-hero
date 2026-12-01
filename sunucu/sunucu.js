// Minik Araba bağlantı servisi: WebSocket sunucusu. Caddy arkasında 127.0.0.1:8787'de çalışır (SSL'i Caddy verir).
'use strict';
const http = require('http');
const { WebSocketServer } = require('ws');
const { Santral } = require('./odalar');
const { Skorlar } = require('./skor');

const PORT = +process.env.PORT || 8787;
// Yalnızca oyunun yayınlandığı adreslerden bağlantı kabul edilir (virgülle ayrılmış liste, IZINLI ortam değişkeni)
const IZINLI = (process.env.IZINLI || 'https://adventure-apps.github.io,https://www.adventuredigital.com,https://adventuredigital.com').split(',').map(s => s.trim()).filter(Boolean);
const santral = new Santral();
const skorlar = new Skorlar(process.env.VERI || '');   // VERI: skor dosyalarının klasörü (boşsa yalnız bellekte)

// Skor uçları: GET /skor/<oyun>?k=<kimlik>&n=20  ve  POST /skor/<oyun>  {kimlik, ad, skor}. Yalnız izinli adreslerden.
function skorIste(req, res, url) {
  const m = /^\/skor\/([a-z][a-z0-9_]{1,23})$/.exec(url.pathname); if (!m) return false;
  const origin = req.headers.origin || '', izinli = IZINLI.includes(origin);
  const bas = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', vary: 'Origin' };
  if (izinli) { bas['access-control-allow-origin'] = origin; bas['access-control-allow-methods'] = 'GET, POST, OPTIONS'; bas['access-control-allow-headers'] = 'content-type'; bas['access-control-max-age'] = '600'; }
  const yanit = (kod, o) => { res.writeHead(kod, bas); res.end(o == null ? '' : JSON.stringify(o)); };
  if (req.method === 'OPTIONS') { yanit(izinli ? 204 : 403); return true; }
  if (req.method === 'GET') { const l = skorlar.liste(m[1], url.searchParams.get('k') || '', +url.searchParams.get('n') || 20); yanit(l ? 200 : 404, l || { hata: 'oyun' }); return true; }
  if (req.method !== 'POST') { yanit(405, { hata: 'yontem' }); return true; }
  if (!izinli) { yanit(403, { hata: 'adres' }); return true; }
  let govde = '', fazla = false;
  req.on('data', d => { govde += d; if (govde.length > 600) { fazla = true; req.destroy(); } });
  req.on('end', () => {
    if (fazla) return; let v; try { v = JSON.parse(govde); } catch (_) { return yanit(400, { hata: 'bicim' }); }
    const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
    const s = skorlar.gonder(m[1], v, ip); yanit(s.hata ? (s.hata === 'cok_hizli' ? 429 : 400) : 200, s);
  });
  return true;
}
const srv = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/saglik') { res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ tamam: true, ...santral.ozet() })); }
  else if (skorIste(req, res, url)) { /* yanıtlandı */ }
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
