/* Clay Hero ortak menü: ses aç/kapa, duraklatma, ana menüye dönüş. oyun.js'ten ÖNCE yüklenir (ses yollarını sarmak için).
   Oyun döngüleri window.__durdu doğruyken kare atlar; duraklatma onu kullanır. 22 Kas 2026. */
(function () {
  "use strict";
  var bet = document.currentScript, ANA = bet.getAttribute("data-ana") || "../menu.html", OYUN = bet.getAttribute("data-oyun") || "", YAN = bet.getAttribute("data-yan") || "sag";
  var TRD = document.documentElement.lang === "tr";   // 28 Kas 2026: Türkçe sürüm (sayfa lang="tr"); dil cihaza göre, oyunda değiştirilmez
  function T(en, tr) { return TRD ? tr : en; }
  // Türkçe anlatım (29 Kas 2026): iPad filmin 2. ses kanalını (audioTracks) seçmedi, film İngilizce çaldı. Artık Türkçe sayfada film
  // sessiz oynar, Türkçe anlatım ayrı küçük dosyadan (filmler_ses/, film/ses_ayir.py) filmle eş zamanlı çalar. Görüntü iki kez inmez.
  // Tek ses öğesi kullanılır: iOS ilk dokunuşta onu açar, sonraki filmler (dokunuşsuz başlayanlar dahil) aynı öğeyle çalar.
  var HARITA = /*SES_HARITA*/{"dikenli_kahve_acik/donusum":"donusum.4819f9","dikenli_kahve_acik/kosu_giris":"kosu_giris.8e1bb1","dikenli_kahve_acik/la":"la.432a6c","dikenli_kahve_acik/paris":"paris.84a1cf","dikenli_kahve_acik/tirtil_giris":"tirtil_giris.719b94","dikenli_kahve_acik/tokyo":"tokyo.2d7bca","dikenli_kahve_acik/us":"us.9d10d6","dikenli_kahve_bugday/donusum":"donusum.4819f9","dikenli_kahve_bugday/kosu_giris":"kosu_giris.8e1bb1","dikenli_kahve_bugday/la":"la.432a6c","dikenli_kahve_bugday/paris":"paris.84a1cf","dikenli_kahve_bugday/tirtil_giris":"tirtil_giris.719b94","dikenli_kahve_bugday/tokyo":"tokyo.3b6b38","dikenli_kahve_bugday/us":"us.9d10d6","dikenli_sari_acik/donusum":"donusum.b08491","dikenli_sari_acik/kosu_giris":"kosu_giris.8e1bb1","dikenli_sari_acik/la":"la.432a6c","dikenli_sari_acik/paris":"paris.84a1cf","dikenli_sari_acik/tirtil_giris":"tirtil_giris.719b94","dikenli_sari_acik/tokyo":"tokyo.3b6b38","dikenli_sari_acik/us":"us.9d10d6","dikenli_siyah_acik/donusum":"donusum.b08491","dikenli_siyah_acik/kosu_giris":"kosu_giris.8e1bb1","dikenli_siyah_acik/la":"la.432a6c","dikenli_siyah_acik/paris":"paris.84a1cf","dikenli_siyah_acik/tirtil_giris":"tirtil_giris.719b94","dikenli_siyah_acik/tokyo":"tokyo.3b6b38","dikenli_siyah_acik/us":"us.9d10d6","dikenli_siyah_bugday/donusum":"donusum.4819f9","dikenli_siyah_bugday/kosu_giris":"kosu_giris.8e1bb1","dikenli_siyah_bugday/la":"la.432a6c","dikenli_siyah_bugday/paris":"paris.84a1cf","dikenli_siyah_bugday/tirtil_giris":"tirtil_giris.719b94","dikenli_siyah_bugday/tokyo":"tokyo.3b6b38","dikenli_siyah_bugday/us":"us.9d10d6","dikenli_siyah_koyu/donusum":"donusum.4819f9","dikenli_siyah_koyu/kosu_giris":"kosu_giris.8e1bb1","dikenli_siyah_koyu/la":"la.432a6c","dikenli_siyah_koyu/paris":"paris.84a1cf","dikenli_siyah_koyu/tirtil_giris":"tirtil_giris.719b94","dikenli_siyah_koyu/tokyo":"tokyo.2d7bca","dikenli_siyah_koyu/us":"us.9d10d6","duz_kahve_acik/donusum":"donusum.b08491","duz_kahve_acik/kosu_giris":"kosu_giris.8e1bb1","duz_kahve_acik/la":"la.432a6c","duz_kahve_acik/paris":"paris.84a1cf","duz_kahve_acik/tirtil_giris":"tirtil_giris.719b94","duz_kahve_acik/tokyo":"tokyo.3b6b38","duz_kahve_acik/us":"us.9d10d6","duz_kahve_bugday/donusum":"donusum.4819f9","duz_kahve_bugday/kosu_giris":"kosu_giris.8e1bb1","duz_kahve_bugday/la":"la.432a6c","duz_kahve_bugday/paris":"paris.84a1cf","duz_kahve_bugday/tirtil_giris":"tirtil_giris.719b94","duz_kahve_bugday/tokyo":"tokyo.3b6b38","duz_kahve_bugday/us":"us.9d10d6","duz_sari_acik/donusum":"donusum.4819f9","duz_sari_acik/kosu_giris":"kosu_giris.8e1bb1","duz_sari_acik/la":"la.432a6c","duz_sari_acik/paris":"paris.84a1cf","duz_sari_acik/tirtil_giris":"tirtil_giris.719b94","duz_sari_acik/tokyo":"tokyo.3b6b38","duz_sari_acik/us":"us.9d10d6","duz_siyah_acik/donusum":"donusum.b08491","duz_siyah_acik/kosu_giris":"kosu_giris.61a7cd","duz_siyah_acik/la":"la.432a6c","duz_siyah_acik/paris":"paris.84a1cf","duz_siyah_acik/tirtil_giris":"tirtil_giris.719b94","duz_siyah_acik/tokyo":"tokyo.2d7bca","duz_siyah_acik/us":"us.9d10d6","duz_siyah_bugday/donusum":"donusum.b08491","duz_siyah_bugday/kosu_giris":"kosu_giris.8e1bb1","duz_siyah_bugday/la":"la.2be0fa","duz_siyah_bugday/paris":"paris.84a1cf","duz_siyah_bugday/tirtil_giris":"tirtil_giris.719b94","duz_siyah_bugday/tokyo":"tokyo.3b6b38","duz_siyah_bugday/us":"us.9d10d6","duz_siyah_koyu/donusum":"donusum.4819f9","duz_siyah_koyu/kosu_giris":"kosu_giris.8e1bb1","duz_siyah_koyu/la":"la.432a6c","duz_siyah_koyu/paris":"paris.84a1cf","duz_siyah_koyu/tirtil_giris":"tirtil_giris.719b94","duz_siyah_koyu/tokyo":"tokyo.3b6b38","duz_siyah_koyu/us":"us.9d10d6","ortak/final_giris":"final_giris.0303bd","ortak/giris":"giris.426760","ortak/kacis_giris":"kacis_giris.0c3ef2","ortak/tirtil_portal":"tirtil_portal.3bb2bb","ortak/ufo":"ufo.b6c5db"}/*SES_HARITA_SON*/, trA = null, trV = null;
  function trHazir(v) {   // v: video öğesi. Türkçe anlatımı varsa ses öğesini o filme bağlar ve videoyu sessize alır
    if (!TRD || !v || v.tagName !== "VIDEO") return null;
    var u = v.currentSrc || v.src || (v.querySelector("source") || {}).src || "", m = u.match(/\/filmler\/(.+?)\.mp4/), ad = m && HARITA[decodeURIComponent(m[1])];
    if (!ad) { v.__trSessiz = 0; return null; }
    if (!trA) { trA = new Audio(); trA.preload = "auto"; trA.__trSes = 1; }
    var hedef = u.replace(/\/filmler\/.+$/, "/filmler_ses/" + ad + ".m4a");
    if (trA.__kaynak !== hedef) { trA.__kaynak = hedef; trA.src = hedef; }
    trV = v; v.__trSessiz = 1; v.muted = true; return trA;
  }
  function trBaslat(v) { var a = trHazir(v); if (!a) return; try { if (Math.abs(a.currentTime - v.currentTime) > .3) a.currentTime = v.currentTime; } catch (e) {} a.playbackRate = v.playbackRate || 1; a.muted = sesKapali; var p = eskiCal.call(a); if (p && p.catch) p.catch(function () {}); }
  function trKilitAc() { if (!trA || !trA.paused) return; try { var p = eskiCal.call(trA); if (p && p.catch) p.catch(function () {}); trA.pause(); } catch (e) {} }
  if (TRD) {
    document.addEventListener("pause", function (e) { if (e.target === trV && trA) trA.pause(); }, true);
    document.addEventListener("ended", function (e) { if (e.target === trV && trA) trA.pause(); }, true);
    document.addEventListener("emptied", function (e) { if (e.target === trV && trA) trA.pause(); }, true);
    document.addEventListener("seeked", function (e) { if (e.target === trV && trA) try { trA.currentTime = trV.currentTime; } catch (x) {} }, true);
    document.addEventListener("playing", function (e) { if (e.target && e.target.tagName === "VIDEO") trBaslat(e.target); }, true);
    document.addEventListener("timeupdate", function (e) {   // kayma düzeltmesi
      if (e.target !== trV || !trA || trV.paused) return;
      if (trA.paused) trBaslat(trV); else if (Math.abs(trA.currentTime - trV.currentTime) > .35) try { trA.currentTime = trV.currentTime; } catch (x) {}
    }, true);
  }
  var sesKapali = false; try { sesKapali = localStorage.getItem("ch_ses") === "0"; } catch (e) {}
  try { if (OYUN) { var g = JSON.parse(localStorage.getItem("ch_oynandi") || "{}"); g[OYUN] = 1; localStorage.setItem("ch_oynandi", JSON.stringify(g)); } } catch (e) {}

  // ---- ses: bütün sesler tek anahtardan ----
  var sesler = [], baglamlar = [], ustalar = [];
  var eskiCal = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    if (sesler.indexOf(this) < 0) { sesler.push(this); if (sesler.length > 60) sesler.shift(); }
    // 2 Ara 2026: anlatım artık film görüntüsü gerçekten oynayınca ("playing" -> trBaslat) başlar. Film daha inmemişken (uygulamada ilk açılış)
    // anlatım boş ekranda çalıyordu. Burada yalnız dokunuşun içinde ses öğesinin iOS kilidi açılır (çal + hemen durdur); uygulamalarda kilit yok.
    if (this.tagName === "VIDEO" && trHazir(this)) { this.muted = true; var r = eskiCal.apply(this, arguments); trKilitAc(); return r; }
    this.muted = sesKapali; return eskiCal.apply(this, arguments);
  };
  if (window.AudioNode && window.AudioDestinationNode) {
    var eskiBagla = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (hedef) {
      if (hedef instanceof AudioDestinationNode) {
        var b = hedef.context, i = baglamlar.indexOf(b);
        if (i < 0) { var u = b.createGain(); u.gain.value = sesKapali ? 0 : 1; eskiBagla.call(u, hedef); baglamlar.push(b); ustalar.push(u); i = baglamlar.length - 1; }
        if (this === ustalar[i]) return eskiBagla.apply(this, arguments);
        return eskiBagla.call(this, ustalar[i]);
      }
      return eskiBagla.apply(this, arguments);
    };
  }
  function sesUygula() { sesler.forEach(function (s) { s.muted = sesKapali || !!s.__trSessiz; }); if (trA) trA.muted = sesKapali; ustalar.forEach(function (u) { u.gain.value = sesKapali ? 0 : 1; }); try { localStorage.setItem("ch_ses", sesKapali ? "0" : "1"); } catch (e) {} }
  var duranlar = [];
  function sesDurdur(dur) {
    if (dur) { duranlar = sesler.filter(function (s) { return !s.paused && !s.ended && s.tagName !== "VIDEO"; }); duranlar.forEach(function (s) { s.pause(); }); baglamlar.forEach(function (b) { try { b.suspend(); } catch (e) {} }); }
    else { duranlar.forEach(function (s) { var p = eskiCal.call(s); if (p && p.catch) p.catch(function () {}); }); duranlar = []; baglamlar.forEach(function (b) { try { b.resume(); } catch (e) {} }); }
  }

  function kur() {
    var sahne = document.getElementById("sahne"); if (!sahne) return;
    function el(etiket, ozellik, ic) { var d = document.createElement(etiket); for (var k in ozellik) d.setAttribute(k, ozellik[k]); if (ic != null) d.textContent = ic; return d; }
    var kapak = document.getElementById("kapak");
    if (kapak && OYUN !== "sehirler") { var h = kapak.querySelector("h1"); if (h) h.parentNode.insertBefore(el("div", { "class": "ch-rozet" }, T("CLAY HERO", "HAMUR KAHRAMAN")), h); }
    var dur = el("button", { id: "chDur", "class": "ch-kose", type: "button", "aria-label": T("Pause", "Duraklat") }, "⏸");
    var ev = el("button", { id: "chEv", "class": "ch-kose", type: "button", "aria-label": T("Main menu", "Ana menü") }, "🏠");
    var ses = el("button", { id: "chSes", "class": "ch-kose", type: "button", "aria-label": T("Sound", "Ses") });
    if (YAN === "orta") { dur.style.left = "50%"; dur.style.marginLeft = "-34px"; } else dur.style[YAN === "sol" ? "left" : "right"] = "14px"; ev.style.left = "14px"; ses.style.right = "14px";
    var menu = el("div", { id: "chMenu" }), kart = el("div", { "class": "ch-kart" });
    var bDevam = el("button", { "class": "hamur kirmizi", type: "button" }, T("▶ Resume", "▶ Devam et")), bBastan = el("button", { "class": "hamur sari", type: "button" }, T("↻ Restart", "↻ Baştan başla"));
    var bSes = el("button", { "class": "hamur mor", type: "button" }), bEv = el("button", { "class": "hamur mavi", type: "button" }, T("🏠 Main menu", "🏠 Ana menü"));
    kart.appendChild(el("h1", {}, T("Paused", "Duraklatıldı"))); [bDevam, bBastan, bSes, bEv].forEach(function (b) { kart.appendChild(b); }); menu.appendChild(kart);
    [dur, ev, ses, menu].forEach(function (d) { sahne.appendChild(d); });
    function sesYaz() { ses.textContent = sesKapali ? "🔇" : "🔊"; bSes.textContent = sesKapali ? T("🔇 Sound: off", "🔇 Ses: kapalı") : T("🔊 Sound: on", "🔊 Ses: açık"); }
    function sesDegis() { sesKapali = !sesKapali; sesUygula(); sesYaz(); }
    function duraklat(ac) { window.__durdu = !!ac; menu.classList.toggle("acik", !!ac); sesDurdur(!!ac); }
    function eveGit() { window.__durdu = true; sesler.forEach(function (s) { try { s.pause(); } catch (e) {} }); location.href = ANA; }
    dur.addEventListener("click", function () { duraklat(true); }); bDevam.addEventListener("click", function () { duraklat(false); });
    bBastan.addEventListener("click", function () { location.reload(); }); ses.addEventListener("click", sesDegis); bSes.addEventListener("click", sesDegis);
    ev.addEventListener("click", eveGit); bEv.addEventListener("click", eveGit);
    addEventListener("keydown", function (e) { if (e.key === "Escape" || e.key === "p") { if (menu.classList.contains("acik")) duraklat(false); else if (dur.classList.contains("gor")) duraklat(true); } });
    document.addEventListener("visibilitychange", function () { if (document.hidden && dur.classList.contains("gor")) duraklat(true); });
    sesYaz();
    // ⏸ yalnız oyun oynanırken; 🏠 ve 🔊 yalnız kapakta
    function filmVar() { var f = document.getElementById("film"); return !!f && f.style.display !== "none" && !f.paused && !f.ended && getComputedStyle(f).display !== "none"; }
    setInterval(function () {
      var acik = document.querySelector(".ekran.acik"), kp = !!acik && acik.id === "kapak", m = menu.classList.contains("acik");
      dur.classList.toggle("gor", !acik && !m && !filmVar()); ev.classList.toggle("gor", kp); ses.classList.toggle("gor", kp);
    }, 250);
    window.__chMenu = { duraklat: duraklat, ses: function () { return !sesKapali; } };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kur); else kur();
})();
