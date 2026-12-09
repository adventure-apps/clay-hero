> **Taşındı (4 Ara 2026):** oyun artık `adventure-apps/minik-araba` deposunda. Buradaki `yaris.html` yalnız yeni adrese yönlendirir (9 Ara 2026, Erman); bu notlar eski kopyaya aittir, güncel notlar yeni depoda.

# Minik Araba: uygulama sürümü için notlar

## Modlar ve arabalar (1 Ara 2026, YÜRÜRLÜKTE)

- **Arcade:** yalnız 10 araç (kahraman arabaları yok). 10 bölüm, hepsi şimdilik İstanbul pistinde, geri sayımlı süreye karşı: 185, 181, 177, 173, 169, 165, 163, 162, 161, 160 sn (`BOLUM_SURE`). Süre dolarsa bölüm kaybedilir. Oyun yalnız Klasik açık başlar; ilk dokuz bölümün her biri sıradaki aracı açar (Alev, Canavar, Takla, Süper, Hiper, Gölge, Bonbon, Arazi, Motor), onuncu bölüm finaldir.
- **Bonbon (8. araba, 2 Ara 2026):** pembe, yuvarlak hatlı küçük araba (Erman'ın gönderdiği oyuncak araba görselinden esinlenildi; marka, logo ve yazı kullanılmadı). Düzde en yavaş araba (hız 0,94 → 133), nitroda en hızlı (44,4 → 209). Sis farları: sis yarı süre (3,25 sn) ve yarı yoğunlukta etkiler (`direnc.sis` 0,5 ve `#sisPerde.hafif`). Erman: "daha az etkilenmeli" (tam bağışık değil). Renk seçilmezse pembe; başka renk seçilirse o renge boyanır. Bot hatasız turu 168 sn.
- **Arazi (9. araba, 2 Ara 2026):** ATV; yeşil çamurluklar, iri tırtıklı lastikler, kasklı hamur sürücü (Erman'ın gönderdiği oyuncak ATV görselinden esinlenildi; marka, logo ve yazı kullanılmadı). Tümsekte en az seken ve ezilen araba (`sek` 0,2, `ezme` 0,35). Hız ortalama (0,985); uzun düzde %3,5'e kadar hızlanır (`duz`), virajda %10 yavaşlar (`virajH`) ve daha çok savrulur (`savr` 1,5). Sakız ve Ressam boyasında en düşük hız 20 (Klasik 10): yarı etkilenir. Şimşek arızası yarı süre (0,65 sn). Bot hatasız turu 162 sn. Renk seçilmezse yeşil.
- **Motor (10. araç, 2 Ara 2026):** yarış motosikleti, öne yatmış kasklı hamur sürücüyle (Erman'ın gönderdiği oyuncak görselinden esinlenildi; marka, logo ve yazı kullanılmadı). En çabuk hızlanan (0'dan 25'e 0,80 sn; Hiper 0,87, Klasik 1,55; ilk hali 0,68 idi, Erman "fazla hızlı" dedi) ve nitroda en hızlı araç (45,6 → 214). Kırılgan: sakızda en düşük hız 5 (Klasik 10), şimşek 1,95 sn ve sis 9,75 sn (ikisi de 1,5 kat), nitro 24 sn'de dolar (Klasik 16,5). Tümsekte daha yükseğe fırlar (`tumsek`), inince 0,7 sn sağa sola savrulur (`inisSavr`). Bot turu 164-167 sn; savrulma yüzünden ara sıra suya düşer. Renk seçilmezse mavi.
- Yeni araba özellikleri (kodda `ARABA_OZ`): `ezme` iniş ezilmesi çarpanı, `virajH` virajlı bölümde azami hız çarpanı, `duz` viraj yokken zamanla eklenen azami hız payı. `sakizK` sakızdaki yavaşlama çarpanı, `tumsek` tümsekten havalanırken eklenen dikey hız, `inisSavr` tümsek inişinden sonraki yanal savrulma. İlerleme `yaris_kayit` içinde `bolum` alanında.
- Bölüm geçilince sonuç ekranında "YENİ ARABA AÇILDI" kartı çıkar; "Sonraki bölüm" önce "Arabanı seç" ekranını açar ve yeni açılan araba seçili gelir (oyuncu isterse eskisine döner).
- Ana menüdeki araba listesi Arcade garajıdır: kilitli arabaya bakılabilir (kartta "KİLİTLİ" yazar ve hangi bölümde açılacağı görünür) ama seçilemez.
- **Online (GEÇİCİ, test için):** `ONLINE_HEPSI=true` iken 9 araba ve 5 kahraman arabasının hepsi seçilebilir (Erman, 2 Ara 2026: "test etmem lazım"). Yayın öncesi `false` yapılırsa asıl kural geri gelir:
- **Online (asıl kural):** yalnız 5 kahraman arabası (ateş edenler). Online'a basan herkes (oyunu kuran da, katılan da) önce "Arabanı seç" ekranını görür: önizleme, güç ve "İlerle"; sonra oyun listesine geçer (`ayar.onKah`).
- **Survivor:** 7 araba görünür ama yalnız Arcade'de açılmış olanlar seçilir; kahraman arabaları yok. Survivor'a basınca aynı "Arabanı seç" ekranı açılır (`ayar.svSira`).
- Botlar: Survivor'da yalnız normal arabalarla (güç yok), Online'da yalnız kahraman arabalarıyla gelir.
- Online ve Survivor arabası yarış boyunca geçici takılır (`aracGecici`); menüye dönünce Arcade arabası geri gelir (`aracGeriAl`).
- Renkler şimdilik hep açık. Yıldız: bitirme 1, can kaybetmeden 1, 10 sn ya da daha fazla süre kala bitirme 1.
- Ölçü (bot, hatasız tur): Klasik 163, Alev 165, Canavar 167, Takla 166, Süper 160, Hiper 155, Gölge 160 sn. Süreler oynanarak ayarlanmalı.
- Süre geçmişi: önce 11 bölüm 220 → 172 sn; Erman "geçmek biraz zor olmalı" deyince 185 → 160; kahramanlar Arcade'den çıkınca 7 bölüme indi.

## Profil ve en iyiler tablosu (1 Ara 2026)

- Oyuncu adı ana menüde bir kez yazılır (`yaris_ad`); başka hiçbir yerde yeniden sorulmaz. Kule Bekçileri'nin skor tablosu da aynı adı kullanır.
- Ana menüde 📊 düğmesi profil sayfasını açar: ad, Arcade bölümü, açık araba sayısı, en iyi süre ve İstanbul pistinin en iyiler tablosu. Ana menüde skor gösterilmez.
- En iyiler tablosu: Arcade'de bitirilen her yarışın süresi droplet'teki servise gönderilir (`/skor/yaris_istanbul`, cihaz başına en iyi süre). Yarış sonunda oyuncunun sırası, kendi derecesi ve üstündeki ve altındaki dörder derece adlarıyla gösterilir. Ad yazılmamışsa süre gönderilmez.
- Skoru oyun bildirir; sunucu yalnız biçimi ve sınırları (120-1800 sn) denetler, hile mümkündür. Yeni pist eklenince `sunucu/skor.js` içindeki `OYUNLAR` listesine yeni tablo eklenir.

## Yayın öncesi kontrol (ders, 1 Ara 2026)

Tek satırlık kodun sonuna `//` açıklaması eklemek aynı satırdaki sonraki kodu yorum yapar. Bu hata üç kez yaşandı; sonuncusunda `let ARC=null;` yorumda kaldı ve yayındaki sürümde Arcade ile Online başlamadı. Açıklama her zaman kendi satırına yazılır. Yayın öncesi kontrol artık yalnız yüklemeyi değil, Arcade ve Survivor yarışının gerçekten başladığını da sınar.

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

- **Arcade:** 7 bölüm, geri sayımlı süreye karşı; geçilen her bölüm sıradaki arabayı açar (kurallar en üstte).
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
