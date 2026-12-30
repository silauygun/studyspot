import { kuralIleAnla, sirala } from './arama.mjs';
import { yapayZekaIleAnla } from './gemini.mjs';

export const ara = async (req) => {
  if (req.method !== 'POST') return Response.json({ hata: 'Yalnızca POST' }, { status: 405 });
  let soru = '';
  try { soru = String((await req.json()).soru ?? '').trim(); } catch { /* boş kalır */ }
  if (soru.length < 3 || soru.length > 200) return Response.json({ hata: 'Lütfen 3-200 karakter arası bir cümle yaz.' }, { status: 400 });

  let olcut;
  let yontem = 'yapay-zeka';
  try {
    if (!process.env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY tanımlı değil');
    olcut = await yapayZekaIleAnla(soru, { anahtar: process.env.GEMINI_API_KEY, model: process.env.GEMINI_MODEL || undefined });
  } catch (e) {
    console.error('Yedek yönteme geçildi:', e.message);
    olcut = kuralIleAnla(soru);
    yontem = 'anahtar-kelime';
  }
  return Response.json({ yontem, olcut, ...sirala(olcut) });
};

