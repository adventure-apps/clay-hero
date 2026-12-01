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
console.log('testler geçti');
