// Küçültülmüş modelleri (model_yeni) sıkıştırılmış geometriyle yeniden yazar.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { reorder } from '@gltf-transform/functions';
import { MeshoptEncoder } from 'meshoptimizer';
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const [GIR, CIK] = process.argv.slice(2);
await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const zz16 = d0 => { const d = ((d0 + 32768) & 0xffff) - 32768; return ((d << 1) ^ (d >> 15)) & 0xffff; };
let t0 = 0, t1 = 0, g0 = 0, g1 = 0;
for (const f of fs.readdirSync(GIR).filter(f => f.endsWith('.json'))) {
  const doc = await io.read(path.join(GIR, f));
  await doc.transform(reorder({ encoder: MeshoptEncoder, level: 'medium' }));
  const { json, resources } = await io.writeJSON(doc);
  const veri = u => 'data:' + (/\.jpe?g$/.test(u) ? 'image/jpeg' : /\.png$/.test(u) ? 'image/png' : 'application/octet-stream') + ';base64,' + Buffer.from(resources[u]).toString('base64');
  for (const i of json.images || []) if (i.uri && resources[i.uri]) i.uri = veri(i.uri);
  if (json.buffers.length !== 1 || json.meshes.length !== 1 || json.meshes[0].primitives.length !== 1) throw new Error(f + ': beklenmeyen yapı');
  const buf = Buffer.from(resources[json.buffers[0].uri]), p = json.meshes[0].primitives[0], A = json.accessors, V = json.bufferViews;
  const ap = A[p.attributes.POSITION], an = A[p.attributes.NORMAL], au = A[p.attributes.TEXCOORD_0], ai = A[p.indices];
  if (Object.keys(p.attributes).length !== 3 || ap.componentType !== 5126 || an.componentType !== 5126 || au.componentType !== 5126 || ai.componentType !== 5123) throw new Error(f + ': beklenmeyen veri türü');
  const yer = a => { const v = V[a.bufferView]; return { o: (v.byteOffset || 0) + (a.byteOffset || 0), s: v.byteStride || (a.type === 'VEC3' ? 12 : a.type === 'VEC2' ? 8 : 2) }; };
  const n = ap.count, P = yer(ap), N = yer(an), U = yer(au), I = yer(ai), ni = ai.count;
  const oku = (y, k, c) => buf.readFloatLE(y.o + k * y.s + c * 4);
  const pmin = [1e9, 1e9, 1e9], pmax = [-1e9, -1e9, -1e9], umin = [1e9, 1e9], umax = [-1e9, -1e9];
  for (let k = 0; k < n; k++) { for (let c = 0; c < 3; c++) { const v = oku(P, k, c); if (v < pmin[c]) pmin[c] = v; if (v > pmax[c]) pmax[c] = v; } for (let c = 0; c < 2; c++) { const v = oku(U, k, c); if (v < umin[c]) umin[c] = v; if (v > umax[c]) umax[c] = v; } }
  // düzlemsel, fark kodlu akış: konum 3×u16, normal 3×i8, uv 2×u16, dizin u16
  const cikti = Buffer.alloc(n * 6 + n * 3 + n * 4 + ni * 2 + 8); let w = 0;
  for (let c = 0; c < 3; c++) { let once = 0; const a = pmax[c] - pmin[c] || 1; for (let k = 0; k < n; k++) { const q = Math.round((oku(P, k, c) - pmin[c]) / a * 65535); cikti.writeUInt16LE(zz16(q - once), w); w += 2; once = q; } }
  for (let c = 0; c < 3; c++) { let once = 0; for (let k = 0; k < n; k++) { const q = Math.max(-127, Math.min(127, Math.round(oku(N, k, c) * 127))); cikti.writeUInt8((q - once) & 255, w); w += 1; once = q; } }
  if (w % 2) w++;
  for (let c = 0; c < 2; c++) { let once = 0; const a = umax[c] - umin[c] || 1; for (let k = 0; k < n; k++) { const q = Math.round((oku(U, k, c) - umin[c]) / a * 65535); cikti.writeUInt16LE(zz16(q - once), w); w += 2; once = q; } }
  { let once = 0; for (let k = 0; k < ni; k++) { const q = buf.readUInt16LE(I.o + k * 2); cikti.writeUInt16LE(zz16(q - once), w); w += 2; once = q; } }
  const r6 = v => +v.toPrecision(7);
  json.buffers[0] = { byteLength: buf.length, uri: 'data:application/octet-stream;base64,' + cikti.subarray(0, w).toString('base64'),
    q: { n, ni, p: [P.o, P.s], nr: [N.o, N.s], u: [U.o, U.s], i: I.o, pmin: pmin.map(r6), pmax: pmax.map(r6), umin: umin.map(r6), umax: umax.map(r6) } };
  // konum sınırları sıkıştırılmış değerlere göre (yükleyici doğrulaması için)
  const cik = JSON.stringify(json); fs.writeFileSync(path.join(CIK, f), cik);
  const a = fs.readFileSync(path.join(GIR, f)); t0 += a.length; t1 += cik.length; const z0 = zlib.gzipSync(a).length, z1 = zlib.gzipSync(cik).length; g0 += z0; g1 += z1;
  console.log(f.padEnd(22), (a.length / 1e6).toFixed(2), '->', (cik.length / 1e6).toFixed(2), 'MB   gzip', (z0 / 1e6).toFixed(2), '->', (z1 / 1e6).toFixed(2));
}
console.log('toplam', (t0 / 1e6).toFixed(1), '->', (t1 / 1e6).toFixed(1), 'MB   gzip', (g0 / 1e6).toFixed(1), '->', (g1 / 1e6).toFixed(1));
