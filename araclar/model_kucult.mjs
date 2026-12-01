import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, simplify } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'node:fs'; import path from 'node:path';
const [GIR, CIK, ...sec] = process.argv.slice(2);
await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const oran = ad => /_uzak$/.test(ad) ? 1 : /^ev_/.test(ad) ? .35 : ad === 'galata' ? .35 : ad === 'araba' ? .5 : ad === 'cami' ? .4 : /^kedi_/.test(ad) ? .45 : null;
const ucgen = doc => doc.getRoot().listMeshes().reduce((t, m) => t + m.listPrimitives().reduce((a, p) => a + (p.getIndices() ? p.getIndices().getCount() : p.getAttribute('POSITION').getCount()) / 3, 0), 0);
let t0 = 0, t1 = 0;
for (const f of fs.readdirSync(GIR).filter(f => f.endsWith('.json'))) {
  const ad = f.replace('.json', ''); if (sec.length && !sec.includes(ad)) continue;
  const doc = await io.read(path.join(GIR, f));
  const once = ucgen(doc); let r = oran(ad); if (r == null) r = once >= 20000 ? .6 : 1;
  await doc.transform(weld());
  if (r < 1) await doc.transform(simplify({ simplifier: MeshoptSimplifier, ratio: r, error: 0.004 }));
  const buyuk = !/_uzak$/.test(ad) && /^(ev_|araba$|galata$|tramvay$|kedi_|cami$)/.test(ad);
  const renkler = new Set(doc.getRoot().listMaterials().map(m => m.getBaseColorTexture()).filter(Boolean));
  for (const tx of doc.getRoot().listTextures()) {
    const img = tx.getImage(); if (!img) continue; const m = await sharp(img).metadata();
    const azami = /_uzak$/.test(ad) ? 512 : buyuk ? 1024 : renkler.has(tx) && once >= 20000 ? 1024 : 512;
    if (m.width > azami) { tx.setImage(await sharp(img).resize(azami, azami, { kernel: 'lanczos3' }).jpeg({ quality: 86, mozjpeg: true }).toBuffer()); tx.setMimeType('image/jpeg'); }
  }
  const { json, resources } = await io.writeJSON(doc);
  const veri = u => 'data:' + (/\.jpe?g$/.test(u) ? 'image/jpeg' : /\.png$/.test(u) ? 'image/png' : /\.webp$/.test(u) ? 'image/webp' : 'application/octet-stream') + ';base64,' + Buffer.from(resources[u]).toString('base64');
  for (const b of json.buffers || []) if (b.uri && resources[b.uri]) b.uri = veri(b.uri);
  for (const i of json.images || []) if (i.uri && resources[i.uri]) i.uri = veri(i.uri);
  const cik = JSON.stringify(json); fs.writeFileSync(path.join(CIK, f), cik);
  const a = fs.statSync(path.join(GIR, f)).size; t0 += a; t1 += cik.length;
  console.log(ad.padEnd(20), String(once).padStart(7), '->', String(ucgen(doc)).padStart(7), 'üçgen', (a / 1e6).toFixed(1).padStart(5), '->', (cik.length / 1e6).toFixed(1).padStart(5), 'MB');
}
console.log('toplam', (t0 / 1e6).toFixed(1), '->', (t1 / 1e6).toFixed(1), 'MB');
