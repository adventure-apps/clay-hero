// Skor tabloları (şimdilik Kule Bekçileri: en iyi dalga). Ağdan bağımsız mantık; kayıt tek JSON dosyasında.
// Bir oyuncu = cihazda üretilen rastgele kimlik. Her kimliğin en iyi skoru tutulur; ad sonradan değişebilir.
// Dürüstlük notu: skoru istemci bildirir, sunucu yalnız biçimi ve sınırları denetler; hile mümkündür.
'use strict';
const fs = require('fs');
const path = require('path');
const OYUNLAR = { kule: { azami: 999 } };              // oyun -> en büyük kabul edilen skor
const KIMLIK = /^[a-z0-9]{12,40}$/;
const SINIR = { kayit: 5000, liste: 50, dakikadaGonderi: 8 };

function adTemizle(ad) {
  const t = String(ad == null ? '' : ad).normalize('NFC').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12).trim();
  return t || null;
}

class Skorlar {
  constructor(klasor) {
    this.klasor = klasor || ''; this.t = {}; this.hiz = new Map(); this.yazT = null;
    for (const o of Object.keys(OYUNLAR)) this.t[o] = new Map();
    if (this.klasor) for (const o of Object.keys(OYUNLAR)) {
      try { for (const k of JSON.parse(fs.readFileSync(this._dosya(o), 'utf8'))) if (k && KIMLIK.test(k.k) && Number.isInteger(k.s)) this.t[o].set(k.k, { ad: adTemizle(k.ad) || 'Oyuncu', s: k.s, z: +k.z || 0 }); } catch (_) { /* dosya yok ya da bozuk: boş başla */ }
    }
  }
  _dosya(o) { return path.join(this.klasor, 'skor_' + o + '.json'); }
  _kaydet(o) {
    if (!this.klasor || this.yazT) return;
    this.yazT = setTimeout(() => {
      this.yazT = null;
      for (const oy of Object.keys(OYUNLAR)) {
        const veri = JSON.stringify([...this.t[oy]].map(([k, v]) => ({ k, ad: v.ad, s: v.s, z: v.z })));
        const d = this._dosya(oy); try { fs.writeFileSync(d + '.yeni', veri); fs.renameSync(d + '.yeni', d); } catch (_) { /* disk hatası: bellekte kalır */ }
      }
    }, 1000);
    if (this.yazT.unref) this.yazT.unref();
  }
  _sirali(o) { return [...this.t[o]].sort((a, b) => b[1].s - a[1].s || a[1].z - b[1].z); }
  // Dönüş: { liste:[{ad,s,ben}], sira, eniyi } ; kimlik verilirse o oyuncunun yeri
  liste(o, kimlik, n = 20) {
    if (!OYUNLAR[o]) return null;
    const sr = this._sirali(o), i = kimlik ? sr.findIndex(([k]) => k === kimlik) : -1;
    return { liste: sr.slice(0, Math.max(1, Math.min(SINIR.liste, n | 0 || 20))).map(([k, v]) => ({ ad: v.ad, s: v.s, ben: k === kimlik || undefined })), sira: i >= 0 ? i + 1 : null, eniyi: i >= 0 ? sr[i][1].s : null, toplam: sr.length };
  }
  // ip: hız sınırı için. Dönüş: liste(...) ya da { hata }
  gonder(o, veri, ip, simdi = Date.now()) {
    const oyun = OYUNLAR[o]; if (!oyun) return { hata: 'oyun' };
    if (!veri || typeof veri !== 'object') return { hata: 'bicim' };
    const k = veri.kimlik, s = veri.skor, ad = adTemizle(veri.ad);
    if (typeof k !== 'string' || !KIMLIK.test(k)) return { hata: 'kimlik' };
    if (!Number.isInteger(s) || s < 1 || s > oyun.azami) return { hata: 'skor' };
    if (!ad) return { hata: 'ad' };
    const h = this.hiz.get(ip) || []; while (h.length && simdi - h[0] > 60000) h.shift();
    if (h.length >= SINIR.dakikadaGonderi) return { hata: 'cok_hizli' };
    h.push(simdi); this.hiz.set(ip, h); if (this.hiz.size > 20000) this.hiz.clear();
    const t = this.t[o], eski = t.get(k);
    if (!eski) { if (t.size >= SINIR.kayit) { const sr = this._sirali(o), son = sr[sr.length - 1]; if (son[1].s >= s) return this.liste(o, k); t.delete(son[0]); } t.set(k, { ad, s, z: simdi }); }
    else { eski.ad = ad; if (s > eski.s) { eski.s = s; eski.z = simdi; } }
    this._kaydet(o);
    return this.liste(o, k);
  }
}
module.exports = { Skorlar, adTemizle, SINIR };
