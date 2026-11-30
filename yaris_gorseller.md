# Minik Araba (yaris.html): Higgsfield ile üretilecek görseller

Oyun 3D, kamera arabanın arkasında. Şu an binalar kutu, cepheler `oyun/varlik/arka.jpg`'den kesiliyor ve perspektifli duruyor. Aşağıdaki görseller gelince 3D sokağa birebir yerleştirilecek.

**Stil:** Mevcut Clay Hero görselleriyle aynı claymation/oyun hamuru dünyası. Referans olarak `oyun/varlik/arka.jpg` (İstanbul) verilmeli. Yumuşak stüdyo ışığı, parmak izi dokusu, doygun ama sıcak renkler.

**Teslim:** Dosyalar `oyun/yaris/varlik/` altına, aşağıdaki adlarla. İlk tur yalnız İstanbul.

## 1. Bina cepheleri (en önemli)

- **Adet:** 8 farklı İstanbul evi (`cephe_ist_1.png` … `cephe_ist_8.png`).
- **Bakış açısı:** Tam önden, dik (ortografik) bakış; perspektif ve açı yok. Tek bir ev, zemin katın altından çatı tepesine kadar.
- **Arka plan:** Şeffaf PNG. Gökyüzü ve sokak olmamalı; çatı ve saçak silueti şeffaf zemin üstünde.
- **Boyut:** 1024×1536 (dikey). Ev, kenarlara kadar dolu.
- **Çeşitlilik:** 2–4 katlı, cumbalı ya da cumbasız, farklı pastel renkler (mavi, yeşil, sarı, turuncu, pembe). Kiremit çatı, ahşap pencereler. Bir ikisinin zemin katı dükkân olabilir (simitçi, bakkal, çay ocağı).
- 1–2 tanesi köşe binası gibi geniş olabilir: 1536×1536.

## 2. Zemin dokuları (döşenebilir, kenarları birleşen)

| Dosya | Boyut | Açıklama |
|---|---|---|
| `zemin_parke.jpg` | 1024×1024 | Hamur parke taşı yol, tam üstten bakış |
| `zemin_kaldirim.jpg` | 1024×1024 | Daha düzgün, açık renk kaldırım taşları, üstten |
| `zemin_tahta.jpg` | 1024×1024 | Rampa ve köprü için hamur tahta kalaslar, üstten |
| `zemin_su.jpg` | 1024×1024 | Kanal suyu, hamur dalgalar, üstten |
| `rampa_ok.jpg` | 512×1024 | Sarı zemin, siyah ok (chevron) şeritleri, üstten; oklar yukarıyı gösterir |

## 3. Ufuk manzarası

- `ufuk_ist.png`, 4096×1024, şeffaf gökyüzü.
- İstanbul silueti önden: Galata Kulesi, camiler, minareler ve uzakta deniz. Alt kenar düz (ufuk çizgisi), sokak yok.

## 4. Sokak eşyaları ve engeller (şeffaf PNG, önden; arkadan gelen kameraya bakan yüz)

| Dosya | Açıklama |
|---|---|
| `sandik.png` | Ahşap sandık, hafif 3/4 önden |
| `bariyer.png` | Kırmızı-beyaz yol bariyeri, önden (mevcut `oyun/varlik/bariyer.png` gibi ama daha net) |
| `simit_arabasi.png` | Kırmızı simitçi arabası, önden |
| `tramvay_arka.png` | Nostaljik kırmızı tramvay, arkadan (sokağın ucunda duran büyük engel) |
| `lamba.png` | Siyah sokak lambası, önden |
| `saksi_agac.png` | Saksıda küçük ağaç, önden |
| `kedi_1.png`, `kedi_2.png` | Sokak kedisi, oturan ve yürüyen (engel/canavar yerine) |

## 5. Uzaktan kumandalı araba (isteğe bağlı ama kaliteyi çok artırır)

- **Kareler:** Aynı hamur RC arabanın 5 karesi, şeffaf PNG, 1024×1024.
  - `araba_arka.png`: Tam arkadan, düz yolda
  - `araba_arka_sol.png` ve `araba_arka_sag.png`: Arkadan, 20° sola ya da sağa dönerken
  - `araba_havada.png`: Arkadan, burnu hafif yukarıda, tekerlekler sarkık
  - `araba_yanik.png`: Arkadan, kararmış, dumanlı
- **Görünüş:** Kırmızı gövde, beyaz çift şerit, uzun anten (ucunda kırmızı top), arka rüzgârlık. Kamera hep arkada olduğu için 3D model yerine bu karelerle çizilebilir.

## 6. Efektler (şeffaf PNG)

- `ates_1.png` … `ates_4.png`: Hamur alev topakları
- `duman_1.png`, `duman_2.png`: Koyu gri hamur duman bulutları
- `toz.png`: Açık kahve toz bulutu

## Sonra

Dosyalar repoya gelince `yaris.html` şunları yapacak:
- Kutu binalar kaldırılacak; şeffaf cepheler sokak boyunca dizilecek, siluetleri çatılarıyla birlikte görünecek.
- Zemin, ufuk ve engeller bu görsellerle değişecek.
- Araba kareleri gelirse 3D araba yerine onlar kullanılacak.

Aynı liste Londra, Tokyo, Paris ve Los Angeles için de tekrarlanabilir.
