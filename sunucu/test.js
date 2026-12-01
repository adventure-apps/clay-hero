// oda mantığının testi (ağ yok): node test.js
'use strict';
const assert = require('assert');
const { Santral } = require('./odalar');
const s = new Santral(), kutu = () => { const a = []; return { a, g: m => a.push(JSON.parse(m)) }; };
const A = kutu(), B = kutu(), a = s.baglan(A.g), b = s.baglan(B.g);
assert.equal(A.a[0].t, 'ben');
s.ileti(a, JSON.stringify({ t: 'gir', oda: 'lobi' })); s.ileti(a, JSON.stringify({ t: 'd', oda: 'lobi', yama: { pad: 'Ateş' } }));
s.ileti(b, JSON.stringify({ t: 'gir', oda: 'lobi' }));
const odaB = B.a.find(m => m.t === 'oda'); assert.equal(odaB.peers.length, 2); assert.equal(odaB.peers.find(p => p.peer === a.peer).d.pad, 'Ateş');
assert.ok(A.a.some(m => m.t === 'u' && m.peer === b.peer));
s.ileti(b, JSON.stringify({ t: 'd', oda: 'lobi', yama: { s: 12.5, d: -1 } })); assert.deepEqual(A.a[A.a.length - 1].d, { s: 12.5, d: -1 });
s.ileti(b, JSON.stringify({ t: 'd', oda: 'lobi', yama: { s: null } })); assert.deepEqual(A.a[A.a.length - 1].d, { d: -1 });
s.ileti(b, JSON.stringify({ t: 'd', oda: 'yaris-x', yama: { s: 1 } })); // girmediği odaya yazamaz
assert.ok(!A.a.some(m => m.oda === 'yaris-x'));
s.ileti(b, JSON.stringify({ t: 'd', oda: 'lobi', yama: { x: 'a'.repeat(5000) } })); assert.equal(B.a[B.a.length - 1].kod, undefined); // çok büyük ileti hiç işlenmez
s.ileti(b, 'bozuk'); s.ileti(b, JSON.stringify({ t: 'gir', oda: 'KÖTÜ AD' }));
s.kopar(b); assert.ok(A.a.some(m => m.t === 'c' && m.peer === b.peer)); assert.deepEqual(s.ozet(), { oda: 1, kisi: 1 });
s.kopar(a); assert.deepEqual(s.ozet(), { oda: 0, kisi: 0 });
// --- skor tablosu ---
const { Skorlar, adTemizle } = require('./skor');
assert.equal(adTemizle('  <b>Ateş</b> 🙂  '), 'bAteşb'); assert.equal(adTemizle('💥'), null); assert.equal(adTemizle('a'.repeat(40)).length, 12);
const sk = new Skorlar(''), K = n => 'kimlik' + String(n).padStart(8, '0');
assert.equal(sk.gonder('yok', { kimlik: K(1), ad: 'A', skor: 3 }, 'ip').hata, 'oyun');
assert.equal(sk.gonder('kule', { kimlik: 'kisa', ad: 'A', skor: 3 }, 'ip').hata, 'kimlik');
assert.equal(sk.gonder('kule', { kimlik: K(1), ad: 'A', skor: 1000 }, 'ip').hata, 'skor');
assert.equal(sk.gonder('kule', { kimlik: K(1), ad: 'A', skor: 2.5 }, 'ip').hata, 'skor');
assert.equal(sk.gonder('kule', { kimlik: K(1), ad: '!!', skor: 5 }, 'ip').hata, 'ad');
let r = sk.gonder('kule', { kimlik: K(1), ad: 'Ateş', skor: 12 }, 'ip1'); assert.equal(r.sira, 1); assert.equal(r.eniyi, 12);
r = sk.gonder('kule', { kimlik: K(2), ad: 'Bora', skor: 20 }, 'ip2'); assert.equal(r.sira, 1); assert.deepEqual(r.liste.map(x => x.ad), ['Bora', 'Ateş']); assert.equal(r.liste[0].ben, true);
r = sk.gonder('kule', { kimlik: K(1), ad: 'Ateş2', skor: 7 }, 'ip1'); assert.equal(r.eniyi, 12); assert.equal(r.liste[1].ad, 'Ateş2');   // düşük skor en iyiyi düşürmez, ad güncellenir
r = sk.gonder('kule', { kimlik: K(3), ad: 'Cem', skor: 20 }, 'ip3', Date.now() + 5); assert.equal(r.sira, 2);                          // eşitlikte önce yapan önde
for (let i = 0; i < 8; i++) r = sk.gonder('kule', { kimlik: K(9), ad: 'Hız', skor: 1 }, 'ipH'); assert.equal(sk.gonder('kule', { kimlik: K(9), ad: 'Hız', skor: 1 }, 'ipH').hata, 'cok_hizli');
assert.equal(sk.liste('kule', '', 2).liste.length, 2); assert.equal(sk.liste('yok'), null);
// --- süre tablosu (küçük iyi) ve çevre ---
const sy = new Skorlar(''), Y = 'yaris_istanbul';
assert.equal(sy.gonder(Y, { kimlik: K(1), ad: 'A', skor: 60 }, 'a').hata, 'skor'); assert.equal(sy.gonder(Y, { kimlik: K(1), ad: 'A', skor: '170' }, 'a').hata, 'skor');
for (let i = 1; i <= 12; i++) sy.gonder(Y, { kimlik: K(i), ad: 'O' + i, skor: 150 + i * 2.555 }, 'ip' + i);
r = sy.gonder(Y, { kimlik: K(6), ad: 'O6', skor: 190 }, 'ip6'); assert.equal(r.sira, 6); assert.equal(r.eniyi, 165.33);              // daha kötü süre en iyiyi bozmaz; iki ondalık
assert.deepEqual(r.cevre.map(x => x.sira), [2, 3, 4, 5, 6, 7, 8, 9, 10]); assert.equal(r.cevre[4].ben, true); assert.equal(r.liste[0].ad, 'O1');
r = sy.gonder(Y, { kimlik: K(6), ad: 'O6', skor: 151 }, 'ip6'); assert.equal(r.sira, 1); assert.deepEqual(r.cevre.map(x => x.sira), [1, 2, 3, 4, 5]);
r = sy.liste(Y, K(12)); assert.equal(r.sira, 12); assert.deepEqual(r.cevre.map(x => x.sira), [8, 9, 10, 11, 12]); assert.deepEqual(sy.liste(Y, 'yokyokyokyokyok1').cevre, []);
console.log('testler geçti');
