# Minik Araba bağlantı servisi

Online yarışta oyuncuların birbirini görmesini sağlayan küçük WebSocket servisi. Oyun verisi tutmaz; yalnızca aynı odadaki oyuncuların anlık durumunu birbirine iletir.

## Kurulum (DigitalOcean droplet, Ubuntu)

Droplet'in web konsolunda root olarak:

```bash
curl -fsSL https://raw.githubusercontent.com/adventure-apps/clay-hero/main/sunucu/kur.sh | bash
```

Kendi alan adınla (önce alan adının A kaydını droplet IP'sine yönlendir):

```bash
curl -fsSL https://raw.githubusercontent.com/adventure-apps/clay-hero/main/sunucu/kur.sh | bash -s -- oyun.ornek.com
```

Betik Node.js ve Caddy'yi kurar, servisi `/opt/minik-araba` altına yerleştirir, SSL sertifikasını otomatik alır ve sonunda oyuna yazılacak `wss://…/ws` adresini gösterir. Bu adres `yaris.html` içindeki `SUNUCU` sabitine yazılır.

Güncellemek için aynı komut yeniden çalıştırılır.

## Skor tabloları

Servis ayrıca skor tabloları tutar: `kule` (Kule Bekçileri, en iyi dalga; büyük iyi) ve `yaris_istanbul` (Minik Araba İstanbul pisti, en iyi bitiş süresi; küçük iyi). Yanıtta oyuncunun sırası ve çevresi (üstünde ve altında dörder kayıt) da gelir. Yeni tablo `skor.js` içindeki `OYUNLAR` listesine eklenir.

- `GET /skor/kule?k=<kimlik>&n=20` → ilk n kayıt ve o kimliğin sırası
- `POST /skor/kule` `{kimlik, ad, skor}` → oyuncunun en iyi skoru güncellenir
- Kayıtlar `/var/lib/minik-araba/skor_kule.json` dosyasında; servis yeniden başlasa da kalır. Yedeklemek için bu dosyayı kopyalamak yeterli.
- Ad yalnız harf, rakam ve boşluk içerebilir, en çok 12 karakter. Kişi başına dakikada 8 gönderim.
- Skoru oyun bildirir, sunucu yalnız biçimi ve sınırları denetler; kararlı biri sahte skor gönderebilir. Uygunsuz bir adı silmek için dosyadan o satırı çıkarıp `systemctl restart minik-araba` yeterli.

## İşletim

- Durum: `systemctl status minik-araba`
- Kayıtlar: `journalctl -u minik-araba -n 50`
- Sağlık: `curl https://ALAN/saglik` → `{"tamam":true,"oda":0,"kisi":0}`
- Oyunun başka bir adreste yayınlanması gerekirse izinli adresler servis dosyasına `Environment=IZINLI=https://a.com,https://b.com` satırıyla eklenir.

## Sınırlar

Oda başına 64 kişi, lobide 2000 kişi, bağlantı başına saniyede 60 ileti, durum verisi 4 KB. Yalnızca izinli adreslerden (GitHub Pages ve adventuredigital.com) gelen bağlantılar kabul edilir.

## Test

```bash
npm test
```
