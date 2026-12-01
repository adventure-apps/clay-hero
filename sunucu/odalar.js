// Minik Araba bağlantı servisi: oda mantığı (ağdan bağımsız, test edilebilir).
// Her bağlantı bir "peer"dir; odalara girer, kendi durumunu (presence) yayınlar, odadakilerin durumunu alır.
// İletiler (JSON): istemci -> {t:'gir',oda} {t:'cik',oda} {t:'d',oda,yama}   sunucu -> {t:'ben',peer} {t:'oda',oda,peers:[{peer,d}]} {t:'u',oda,peer,d} {t:'c',oda,peer} {t:'hata',oda,kod}
'use strict';
const ODA_ADI = /^[a-z0-9][a-z0-9_.-]{0,47}$/;
const SINIR = { odaBasinaKisi: 64, lobiKisi: 2000, kisiBasinaOda: 4, durumBayt: 4096, saniyedeIleti: 60 };

class Santral {
  constructor() { this.odalar = new Map(); this.sayac = 0; }
  // gonder(metin): bu bağlantıya yazı gönderir
  baglan(gonder) {
    const peer = 'p' + (++this.sayac).toString(36) + Math.random().toString(36).slice(2, 8);
    const b = { peer, gonder, odalar: new Set(), kova: SINIR.saniyedeIleti, kovaT: Date.now() };
    this._yaz(b, { t: 'ben', peer });
    return b;
  }
  _yaz(b, o) { try { b.gonder(JSON.stringify(o)); } catch (_) {} }
  _yayin(oda, o, haric) { for (const u of oda.uyeler.values()) if (u.b !== haric) this._yaz(u.b, o); }
  ileti(b, metin) {
    // hız sınırı: saniyede en çok SINIR.saniyedeIleti ileti
    const simdi = Date.now(); b.kova = Math.min(SINIR.saniyedeIleti, b.kova + (simdi - b.kovaT) / 1000 * SINIR.saniyedeIleti); b.kovaT = simdi;
    if (b.kova < 1) return; b.kova -= 1;
    if (typeof metin !== 'string' || metin.length > SINIR.durumBayt + 512) return;
    let m; try { m = JSON.parse(metin); } catch (_) { return; }
    if (!m || typeof m !== 'object' || typeof m.oda !== 'string' || !ODA_ADI.test(m.oda)) return;
    if (m.t === 'gir') this._gir(b, m.oda);
    else if (m.t === 'cik') this._cik(b, m.oda);
    else if (m.t === 'd') this._durum(b, m.oda, m.yama);
  }
  _gir(b, ad) {
    if (b.odalar.has(ad)) return;
    if (b.odalar.size >= SINIR.kisiBasinaOda) return this._yaz(b, { t: 'hata', oda: ad, kod: 'cok_oda' });
    let oda = this.odalar.get(ad);
    if (!oda) { oda = { uyeler: new Map() }; this.odalar.set(ad, oda); }
    if (oda.uyeler.size >= (ad === 'lobi' ? SINIR.lobiKisi : SINIR.odaBasinaKisi)) return this._yaz(b, { t: 'hata', oda: ad, kod: 'dolu' });
    oda.uyeler.set(b.peer, { b, d: {} }); b.odalar.add(ad);
    this._yaz(b, { t: 'oda', oda: ad, peers: [...oda.uyeler].map(([peer, u]) => ({ peer, d: u.d })) });
    this._yayin(oda, { t: 'u', oda: ad, peer: b.peer, d: {} }, b);
  }
  _cik(b, ad) {
    const oda = this.odalar.get(ad); if (!oda || !b.odalar.has(ad)) return;
    oda.uyeler.delete(b.peer); b.odalar.delete(ad);
    if (!oda.uyeler.size) this.odalar.delete(ad); else this._yayin(oda, { t: 'c', oda: ad, peer: b.peer });
  }
  _durum(b, ad, yama) {
    const oda = this.odalar.get(ad), u = oda && oda.uyeler.get(b.peer);
    if (!u || !yama || typeof yama !== 'object' || Array.isArray(yama)) return;
    const yeni = { ...u.d };
    for (const k of Object.keys(yama)) { if (k.length > 32) return; if (yama[k] === null) delete yeni[k]; else yeni[k] = yama[k]; }
    let boy; try { boy = Buffer.byteLength(JSON.stringify(yeni)); } catch (_) { return; }
    if (boy > SINIR.durumBayt) return this._yaz(b, { t: 'hata', oda: ad, kod: 'buyuk' });
    u.d = yeni; this._yayin(oda, { t: 'u', oda: ad, peer: b.peer, d: yeni }, b);
  }
  kopar(b) { for (const ad of [...b.odalar]) this._cik(b, ad); }
  ozet() { return { oda: this.odalar.size, kisi: [...this.odalar.values()].reduce((t, o) => t + o.uyeler.size, 0) }; }
}
module.exports = { Santral, SINIR, ODA_ADI };
