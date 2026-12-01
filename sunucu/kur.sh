#!/usr/bin/env bash
# Minik Araba bağlantı servisi kurulumu (Ubuntu droplet, root olarak bir kez çalıştırılır).
# Kullanım:  bash kur.sh [alan-adi]
# Alan adı verilmezse sunucunun IP adresinden otomatik bir adres üretilir (ornek: 1-2-3-4.sslip.io).
set -euo pipefail
ALAN="${1:-}"
DEPO="https://raw.githubusercontent.com/adventure-apps/clay-hero/main/sunucu"
DIZIN=/opt/minik-araba
VERI=/var/lib/minik-araba   # skor tabloları burada tutulur

if [ -z "$ALAN" ] && [ -f /etc/caddy/Caddyfile ]; then
  ALAN=$(awk '/^[a-z0-9].*\{[[:space:]]*$/ {print $1; exit}' /etc/caddy/Caddyfile)
fi
if [ -z "$ALAN" ]; then
  IP=$(curl -4 -fsS https://ifconfig.me || curl -4 -fsS https://api.ipify.org)
  ALAN="$(echo "$IP" | tr . -).sslip.io"
fi
echo "==> Adres: $ALAN"

export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get install -y curl ca-certificates gnupg debian-keyring debian-archive-keyring apt-transport-https

if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 18 ]; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y nodejs
fi
if ! command -v caddy >/dev/null; then
  curl -1sLf https://dl.cloudsmith.io/public/caddy/stable/gpg.key | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt > /etc/apt/sources.list.d/caddy-stable.list
  apt-get update -y
  apt-get install -y caddy
fi

id minikaraba >/dev/null 2>&1 || useradd --system --home "$DIZIN" --shell /usr/sbin/nologin minikaraba
mkdir -p "$DIZIN"
for d in odalar.js skor.js sunucu.js package.json; do curl -fsSL "$DEPO/$d" -o "$DIZIN/$d"; done
(cd "$DIZIN" && npm install --omit=dev --no-audit --no-fund)
mkdir -p "$VERI"
chown -R minikaraba:minikaraba "$DIZIN" "$VERI"

cat > /etc/systemd/system/minik-araba.service <<UNIT
[Unit]
Description=Minik Araba baglanti servisi
After=network.target

[Service]
User=minikaraba
WorkingDirectory=$DIZIN
ExecStart=/usr/bin/node sunucu.js
Environment=PORT=8787
Environment=VERI=$VERI
Restart=always
RestartSec=2
NoNewPrivileges=true
ProtectSystem=strict
ReadWritePaths=$VERI
ProtectHome=true
PrivateTmp=true
MemoryMax=300M

[Install]
WantedBy=multi-user.target
UNIT

# Her oyunun yönlendirmesi ayrı dosyada durur (aynı makinede Novo Poker de çalışır); ana dosya hepsini içe alır.
mkdir -p /etc/caddy/oyunlar
cat > /etc/caddy/oyunlar/minik-araba.caddy <<CADDY
handle {
	reverse_proxy 127.0.0.1:8787
}
CADDY
cat > /etc/caddy/Caddyfile <<CADDY
$ALAN {
	import /etc/caddy/oyunlar/*.caddy
}
CADDY

if command -v ufw >/dev/null; then ufw allow OpenSSH >/dev/null; ufw allow 80/tcp >/dev/null; ufw allow 443/tcp >/dev/null; ufw --force enable >/dev/null; fi

systemctl daemon-reload
systemctl enable --now minik-araba
systemctl restart minik-araba
systemctl enable caddy
systemctl restart caddy

sleep 6
echo
if curl -fsS "https://$ALAN/saglik"; then
  echo; echo "==> HAZIR. Oyuna yazilacak adres:  wss://$ALAN/ws"
else
  echo "==> Servis kuruldu ama https://$ALAN/saglik henuz yanit vermedi."
  echo "    Alan adinin bu sunucuya yonlendigini kontrol et, 1-2 dakika sonra tekrar dene:  curl https://$ALAN/saglik"
fi
