import { bosOlcut, ilceler, kuralIleAnla } from './arama.mjs';
import { yapayZekaIleAnla } from './gemini.mjs';
import { sorular } from './sorular.mjs';

const ai = process.argv[2] === 'ai';
const anahtar = process.env.GEMINI_API_KEY;
if (ai && !anahtar) { console.error('Önce GEMINI_API_KEY ortam değişkenini tanımla.'); process.exit(1); }
let dogru = 0;
for (const [soru, b] of sorular) {
  const beklenen = { ...bosOlcut(), ...b, il: b.il ?? ilceler[b.ilce] ?? null };
  let bulunan;
  try { bulunan = ai ? await yapayZekaIleAnla(soru, { anahtar, model: process.env.GEMINI_MODEL || undefined }) : kuralIleAnla(soru); }
  catch (e) { console.log(`HATA  ${soru} (${e.message})`); continue; }
  const fark = Object.keys(beklenen).filter((k) => beklenen[k] !== bulunan[k]);
  if (!fark.length) dogru++;
  console.log(`${fark.length ? 'YANLIŞ' : 'DOĞRU '} ${soru}${fark.length ? ` -> ${fark.map((k) => `${k}: ${bulunan[k]}`).join(', ')}` : ''}`);
  if (ai) await new Promise((r) => setTimeout(r, 4500)); // ücretsiz kota için bekle
}
console.log(`\n${ai ? 'Yapay zekâ' : 'Anahtar kelime'}: ${dogru}/${sorular.length} cümle tam doğru`);
