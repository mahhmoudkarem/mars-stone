// Run from the project root: node download-images.mjs
import { mkdir, writeFile, access } from 'node:fs/promises';

await access('src/app/core/data.ts'); // fails fast if run from the wrong folder
const base = 'https://allseasons-stone.net/wp-content/uploads/2023/12/';
const images = {
  // marble
  cleopatra: 'jpg', filetto: 'jpg-1', 'galala-cream': 'jpg-2', 'galala-extra': 'jpg-3',
  'new-katrina': 'jpg-4', khatmia: 'jpg-5', 'melly-grey-dark': 'jpg-6', 'melly-grey-fossil': 'jpg-7',
  samaha: 'jpg-8', 'sinai-pearl': 'jpg-10', 'sunny-dark': 'jpg-11', 'sunny-light': 'jpg-12',
  'sunny-medium': 'jpg-13', 'sunny-menia': 'jpg-14', zafarana: 'jpg-15',
  // granite
  'black-aswan': 'black-swan-resized1', gandola: 'Gandiola-resized1', 'grey-el-sherka': '3-8',
  halayeb: 'h', 'new-halayeb': 'new-h', 'red-aswan': 'red-swan', 'red-forsan': 'red-forsan-1',
  'red-royal': 'royal', 'rosa-el-nasr': 'rosa1', 'rosa-hodi': 'rosa-1', verdi: 'verdi',
  'white-safaga': 'safaga',
};

await mkdir('public/images/products', { recursive: true });
let ok = 0;
for (const [slug, file] of Object.entries(images)) {
  try {
    const res = await fetch(`${base}${file}.jpg`, { signal: AbortSignal.timeout(30000) });
    if (!res.ok || !res.headers.get('content-type')?.startsWith('image/')) throw new Error(`HTTP ${res.status}`);
    await writeFile(`public/images/products/${slug}.jpg`, Buffer.from(await res.arrayBuffer()));
    ok++;
  } catch (e) {
    console.log(`FAILED ${slug} (${file}.jpg): ${e.message}`);
  }
}

// open this page to check every photo matches its name
await writeFile('check-images.html', Object.keys(images).map((s) =>
  `<figure style="display:inline-block;margin:8px"><img src="public/images/products/${s}.jpg" width="240"><figcaption>${s}</figcaption></figure>`).join('\n'));
console.log(`${ok}/${Object.keys(images).length} downloaded. Open check-images.html`);