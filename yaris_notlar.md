# Minik Araba: uygulama sürümü için notlar

## Arcade: bölümler, geri sayım ve araba açma (1 Ara 2026, YÜRÜRLÜKTE)

- Arcade 11 bölümdür; hepsi şimdilik İstanbul pistinde. Her bölüm geri sayımlı bir süreye karşı oynanır; süre bölümden bölüme kısalır: 185, 182, 179, 176, 173, 170, 167, 165, 163, 161, 160 sn (`BOLUM_SURE`; ilk hali 220 → 172 idi, Erman "geçmek biraz zor olmalı" deyince sıkılaştırıldı). Süre dolarsa bölüm kaybedilir.
- Oyun yalnız ilk araba (Klasik) açık başlar. Geçilen her bölüm sıradaki arabayı Arcade'de açar: önce 7 araba, sonra 5 kahraman arabası (N. bölüm, listedeki N+1. arabayı açar). İlerleme `yaris_kayit` içinde `bolum` alanında tutulur.
- Survivor ve Online'da bütün arabalar açıktır. Menüde her araba seçilebilir; Arcade'de kilitli olanlar küçük kilitle gösterilir ve o arabayla Arcade başlatılamaz.
- Renkler şimdilik hep açık.
- Yıldız: bitirme 1, can kaybetmeden 1, 10 sn ya da daha fazla süre kala bitirme 1.
- Ölçü (bot, hatasız tur): Klasik 163, Alev 165, Canavar 167, Takla 166, Süper 160, Hiper 155, Gölge 160 sn. İlk bölümde Klasik'le yaklaşık 22 sn hata payı var; son bölüm (160 sn) pratikte Hiper ister ve 5 sn pay bırakır. Süreler oynanarak ayarlanmalı.
- Aşağıdaki eski şehir tabanlı kilit kuralı (`KILIT_AKTIF`) kullanılmıyor; yeni şehirler eklenince bölümler şehirlere dağıtılabilir.

## Eski kural: şehir tabanlı araba ve renk kilitleri (KAPALI, kullanılmıyor)

Test sürerken bütün arabalar ve renkler açık. Uygulama sürümünde `yaris.html` içindeki
`const KILIT_AKTIF=false;` satırı `true` yapılır; kurallar kodda hazırdır.

Kurallar:
- Senaryoda oyuncu **tek araba (Klasik)** ve **tek renkle (kırmızı)** başlar.
- Senaryoda **bitirilen her şehir bir araba ve bir renk açar**.
- Açılan arabalar ve renkler **online yarışta ve diğer yarışlarda da** kullanılır.
- Kilitli arabaya menüde bakılabilir (önizleme, özellikler, hangi şehirde açılacağı), ama seçilemez.
- Şehri ilk kez bitirince sonuç ekranında "Yeni araba / Yeni renk" yazar.

| Sıra | Araba | Açan şehir | Renk |
|---|---|---|---|
| 1 | Klasik | baştan açık | Kırmızı |
| 2 | Alev | İstanbul | Mavi |
| 3 | Canavar | Londra | Yeşil |
| 4 | Takla | Tokyo | Mor |
| 5 | Süper | Paris | Sarı |
| 6 | Hiper | Los Angeles | (renk kalmadı) |
| 7 | Gölge | altıncı şehir (adı geçici: Rio) | (renk kalmadı) |

Şu an yalnızca İstanbul pisti var; diğer şehirler eklendikçe `PISTLER` listesine girer, kilitler kendiliğinden işler.

Test için: kilitler açıkken bile ana menüdeki sarı "CLAY HERO" rozetine art arda 5 kez dokunmak her şeyi açar (yeniden 5 dokunuş kapatır).

## Arabaların sürüş farkları (`ARABA_OZ`)

| Araba | Düz hız | Nitro hızı | Nitro süresi | Huyu |
|---|---|---|---|---|
| Klasik | 1,00 | 39,6 | 5,3 sn | Nitrosu en uzun süren |
| Alev | 1,00 | 41,6 | 4,4 sn | Nitroda hızlı; alçak, kaldırım taşı çok yavaşlatır |
| Canavar | 0,95 | 39,6 | 4,4 sn | Yokuşta güçlü, çok seker, kaldırıma çıkar |
| Takla | 1,00 | 40,6 | 3,8 sn | Sakız ve boyadan neredeyse etkilenmez, kaldırıma çıkar, yokuşta güçlü, çok seker; nitrosu kısa |
| Süper | 1,05 | 42,0 | 4,2 sn | Yokuşta zorlanır, az seker, alçak |
| Hiper | 1,09 | 42,5 | 4,4 sn | Çabuk hızlanır; rampada fazla uçar, burnunu vurur |
| Gölge | 1,05 | 40,6 | 2 × 3 sn | Çift nitro (ana ve yedek tüp aynı anda dolar, yedek daha yavaş), virajda savrulmaz |

Rampanın üstünde ve havada bütün arabalar aynı hıza sabitlenir (atlama mesafeleri değişmesin diye).
Ekrandaki hız göstergesi oyun hızının 4,7 katını gösterir: normal sürüş 141, en hızlı araba düzde nitroyla 200.

## Kahramanlar (yalnızca online)

Tek tip kumandalı araba, rengi kahramana göre; hızı Klasik ile aynı. Güçler kendiliğinden atılır (düğmeye de basılabilir).

| Kahraman | Renk | Güç | Bekleme |
|---|---|---|---|
| Simitçi | yeşil | Nitro tüplerini uzaktan toplar; öndeki rakibin nitrosunu emer | 16 sn |
| Sis Ustası | mavi | Öndeki rakibin ekranını 6,5 sn sisler (yavaşlatmaz; botları biraz yavaşlatır) | 13 sn |
| Ninja | kırmızı | Araba zıplar (engel ya da araba önüne çıkınca); zıplarken %10 hızlanır; x2 ile daha yükseğe zıplar ve o seferlik 1,6 sn'de dolar | 4 sn |
| Ressam | mor | Öndeki rakibin önüne pembe boya döker | 11 sn |
| Şimşek | sarı | Öndeki rakibi çarpar: araba 1,3 sn durur, direksiyon kilitlenir | 14,5 sn |

Pistteki kahraman simgeleri (yalnızca online): kendi simgeni alırsan bir sonraki gücün iki katı olur;
başka kahramanın simgesini alırsan o güce bağışık olursun. Yalnızca son alınan simge geçerlidir: bağışıklık alınca iki kat güç gider, kendi simgeni alınca bağışıklık gider.

## Online

Şu an claude.ai sayfasının kendi bağlantısıyla çalışır. Yarış 8 arabalıktır: en çok 8 gerçek oyuncu (Aralık 2026'da 4'ten 8'e çıktı), kalan yerler botlarla dolar; botları oyunu açan cihaz yürütür ve diğerlerine yayınlar. Uygulamada ayrı bir gerçek zamanlı servis gerekir.

## Oyun modları

- **Arcade:** 11 bölüm, geri sayımlı süreye karşı; geçilen her bölüm sıradaki arabayı açar (kurallar en üstte).
- **Survivor:** 1–19 hayalet bot rakiple (en çok 20 araba) eleme yarışı. Rakip sayısı ve zorluk (Kolay, Normal, Zor) Survivor ekranında seçilir. En zor bot Turbo her yarışta vardır; Normal'de kadronun ilk beşi, Zor'da ilk onu nitro kullanır, Kolay'da hiçbiri. **Bütün arabalar ve kahramanlar açıktır** (kilitlerden etkilenmez). Her eleme kapısında bir araba elenir ve bitişe tam üç araba kalır. Oyuncu elenmez: sonuncuysa hemen önündeki bot elenir. Yarış, üçüncü araba Galata kapısına girince biter; sonuç ekranında ilk üç madalyalarıyla yazar. Üç bot üç ayrı kişilikte gelir (rekabetçi, ortalama, sakar; rastgele dağıtılır), kahramanları ve güçleri vardır.
- **Online:** arkadaşlarla 2–8 kişi. Arcade'de açılan arabalar burada da kullanılır.

Şimşek'in iki kat gücü zincirlenir: hedefin yakınındaki bütün arabalar çarpılır.

## Arabaların kahraman güçlerine direnci

| Araba | Direnç |
|---|---|
| Klasik | Nitro emme: yalnızca yarısı emilir |
| Alev | Şimşek: arıza süresi %35'e iner |
| Canavar | Sis: yavaşlama süresi %40'a iner |
| Takla | Sakız ve Ressam'ın boyası: neredeyse yavaşlatmaz |
| Süper | Nitro emme: yarısı emilir; sis biraz kısa sürer |
| Hiper | Zayıf: sis ve şimşek %25 daha uzun etkiler |
| Gölge | Şimşek: süre %60'a iner; yedek nitro tüpü emilemez |

## Profil ve oyuncu adı

- Oyuncu adı ana menüde bir kez yazılıp kaydedilir, "Düzenle" ile değiştirilir; arabanın üstünde ve online listelerde görünür.
- Şu an ad yalnızca cihazda saklanır. Aynı online odada aynı ad varsa sonradan girenin adına bir sayı eklenir.
- **Uygulamada yapılacak:** adların sunucuda tutulması ve alınmış bir adın başkası tarafından alınamaması (benzersiz ad). Bunun için hesap/sunucu gerekir; bu sayfada yok.

## Kahraman arabaları

Kahramanlar araba listesinde ayrı arabalardır (8–12. kartlar); renkleri kahramana göre sabittir, alttaki renk seçimi yalnızca diğer arabalar içindir.
Sakız ve boya, araba ne kadar hızlıysa ve o an ne kadar hızlı gidiyorsa o kadar çok yavaşlatır (Takla ve Gölge hariç).

## Botlar (sabit kadro, 19 bot)

Adları ve sürüş karakterleri sabittir; bu adlar oyuncu adı olarak alınamaz. Arabaları her yarışta 12 arabadan rastgele seçilir.
En iyiden en kötüye: Turbo, Roket, Fırtına, Yıldırım, Kaptan (ilk beş: yarışmacı, nitro kullanır), Rüzgar, Zıpzıp, Pusula, Bulut, Karamel, Pamuk, Fıstık, Lokum, Çakıl, Uykucu, Tırtıl, Bıdık, Şapşal, Sakar.
Turbo her yarışta vardır; diğerleri rastgele seçilir.

## Uygulama ikonu

`oyun/yaris/ikon-512.png`, `ikon-192.png`, `ikon-180.png`; oyunun içindeki `ikonUret()` ile üretildi (kahramanlı Klasik araba, yıldızlı mor gökyüzü, Arnavut kaldırımı yol). `yaris.webmanifest` ana ekrana eklemeyi sağlar.
Clay Hero'nun asıl ikonu kalitesinde (elle çizilmiş gibi hamur sahne) bir ikon için görselin Higgsfield'da üretilmesi gerekir.

## Online sunucu

- Claude görünümünde hazır oda servisi kullanılır. Dışarıda (GitHub Pages, uygulama) oyun kendi bağlantı servisimize bağlanır: `sunucu/` klasörü (Node.js + WebSocket, önünde Caddy ile SSL).
- Kurulum ve işletim: `sunucu/README.md`. Droplet'te tek komutla kurulur.
- Oyundaki adres `yaris.html` içindeki `SUNUCU` sabitidir (`wss://ALAN/ws`). Boşsa dışarıda online kapalı kalır. Şu anki sunucu: DigitalOcean droplet `Ad-Venture-Games` (159.65.112.171), adres `wss://159-65-112-171.sslip.io/ws`; kalıcı bir alt alan adına geçilmesi önerilir.
- Servis yalnızca izinli adreslerden (GitHub Pages, adventuredigital.com) bağlantı kabul eder; uygulama farklı bir adresten yayınlanırsa `IZINLI` listesine eklenmeli.
- Servis oyuncu hesabı tutmaz; benzersiz profil adı için ileride hesap/veritabanı eklenmeli.

## Model boyutları

- Modeller (`oyun/yaris/model/*.json`) Aralık 2026'da küçültüldü: üçgen sayısı sadeleştirildi (evler 120 bin → 42 bin, Galata 200 bin → 70 bin, araba 150 bin → 75 bin), 2048 dokular 1024'e, küçük eşyaların yardımcı dokuları 512'ye indirildi. Toplam 100,8 MB → 44,6 MB.
- Yeni model eklenince aynı işlem uygulanmalı (gltf-transform: weld + simplify, sharp ile doku küçültme). Betik: `araclar/model_kucult.mjs`.
- Geometri sıkıştırması (Aralık 2026): model dosyalarında geometri paketli durur (konum 16 bit, normal 8 bit, doku koordinatı 16 bit, fark kodlu; `buffers[0].q`). Oyun yüklerken `geoAc` ile özgün 32 bit tamponu yeniden kurar, bu yüzden oyunun geri kalanı (araba gövdesini işleyen kod dahil) farkı görmez; ek kütüphane yok. Dosya toplamı 44,6 MB → 30,0 MB, sıkıştırılmış indirme 31,5 MB → 18,9 MB. Betik: `araclar/model_paketle.mjs` (önce küçült, sonra paketle; ikisi de `@gltf-transform`, `meshoptimizer`, `sharp` ister).
- Kalan ağırlığın çoğu dokular (JPEG). İleride WebP'ye çevrilirse indirme bir miktar daha düşer.
