# Minik Araba (yaris.html): Higgsfield ile üretilecek 3D modeller

**Hedef:** Örnek videodaki (Tiny Ride reklamı) kaliteye yaklaşmak. Kamera arabanın arkasında olduğu için her şey gerçek 3D model olmalı.

## Akış (Higgsfield arayüzünde ya da üretim yapabilen bir oturumda)

1. **Görsel üret** (GPT Image ya da Nano Banana).
   - Her nesne için tek görsel; beyaz/düz arka plan, nesne ortada, tamamı görünür, hafif 3/4 açı.
   - Stil cümlesi (her isteme ekle): *claymation, plasticine / modelling clay, handmade, visible fingerprints, soft studio lighting, warm saturated colors, single object centered on plain white background, full object visible, 3/4 view*
   - Referans görsel olarak `oyun/varlik/arka.jpg` (hamur İstanbul) verilirse renkler ve stil diğer Clay Hero oyunlarıyla tutar.
2. **3D'ye çevir:** **Tripo H3.1 Image to 3D**. Ayarlar: `texture: true`, `pbr: true`, `texture_quality: detailed`, `geometry_quality: standard`. Hesaptaki papağan ve ağaçlar bu modelle üretildi, sonuç çok iyi.
3. **Haber ver.** Claude, Higgsfield geçmişinden (3D üretimleri) GLB dosyalarını indirir. Önce küçültür (yüz sayısı ve doku boyutu), sonra oyuna yerleştirir. Dosya adlarıyla uğraşmaya gerek yok; ne olduğunu söylemeniz yeterli.

## Liste (önem sırasıyla)

| # | Nesne | Not |
|---|---|---|
| 1 | **Uzaktan kumandalı araba** | Kırmızı gövde, beyaz çift şerit, büyük tırtıklı lastikler, uzun anten (ucunda kırmızı top), arka rüzgârlık. Oyunun yıldızı, en iyi sonucu seçin. |
| 2 | **İstanbul evleri ×6** | Tek tek ahşap Osmanlı evleri: cumbalı, kiremit çatılı, pastel renkli (mavi, yeşil, sarı, turuncu, pembe, beyaz). 2–3 katlı. Biri zemin katı dükkân (simitçi ya da bakkal). |
| 3 | **Galata Kulesi** | Ufukta duracak. |
| 4 | **Cami** (kubbeli, iki minareli) | Ufukta duracak. |
| 5 | **Sarı-siyah oklu fırlatma rampası** | Tahta kama biçiminde. |
| 6 | **Tahta iniş rampası / küçük tahta köprü** | |
| 7 | **Nostaljik kırmızı tramvay** | Engel ya da sokak süsü. |
| 8 | **Simitçi arabası** | Kırmızı, camlı, simitli. |
| 9 | **Ahşap sandık** ve **kırmızı-beyaz yol bariyeri** | Çarpınca yanılan engeller. |
| 10 | **Sokak lambası**, **saksıda ağaç**, **bank** | Kaldırım süsleri. |
| 11 | **Sokak kedisi** (oturan) | Engel. |
| 12 | **Simit** (tek) | Toplanacak ödül. |

## Zemin dokuları (3D değil, düz görsel)

Kenarları birleşen (seamless), tam üstten bakış, 1024×1024:
- Hamur parke taşı
- Kaldırım taşı
- Tahta kalas
- Kanal suyu

## Oyuna eklenecekler (modeller gelince)

- Gerçek gölgeler ve yumuşak stüdyo ışığı
- Minyatür etkisi (tilt-shift): Videodaki "minik araba, dev dünya" hissi
- Köşe kararması (ambient occlusion) ve sıcak renk ayarı

Aynı liste sonra Londra, Tokyo, Paris ve Los Angeles için tekrarlanabilir.
