import { mekanlar } from './mekanlar.mjs';

export const OZELLIKLER = ['sessiz', 'grup', 'priz', 'wifi', 'kafe'];
const ETIKET = { sessiz: 'sessiz', grup: 'grup çalışmasına uygun', priz: 'priz var', wifi: 'WiFi var', kafe: 'kafe var' };
const EKSIK = { sessiz: 'sessiz ortam', grup: 'grup çalışması', priz: 'priz', wifi: 'WiFi', kafe: 'kafe' };
export const iller = [...new Set(mekanlar.map((x) => x.il))];
export const ilceler = Object.fromEntries(mekanlar.map((x) => [x.ilce, x.il]));

const SEHIRLER = 'Adana,Adıyaman,Afyonkarahisar,Ağrı,Aksaray,Amasya,Ankara,Antalya,Ardahan,Artvin,Aydın,Balıkesir,Bartın,Batman,Bayburt,Bilecik,Bingöl,Bitlis,Bolu,Burdur,Bursa,Çanakkale,Çankırı,Çorum,Denizli,Diyarbakır,Düzce,Edirne,Elazığ,Erzincan,Erzurum,Eskişehir,Gaziantep,Giresun,Gümüşhane,Hakkari,Hatay,Iğdır,Isparta,İstanbul,İzmir,Kahramanmaraş,Karabük,Karaman,Kars,Kastamonu,Kayseri,Kilis,Kırıkkale,Kırklareli,Kırşehir,Kocaeli,Konya,Kütahya,Malatya,Manisa,Mardin,Mersin,Muğla,Muş,Nevşehir,Niğde,Ordu,Osmaniye,Rize,Sakarya,Samsun,Siirt,Sinop,Sivas,Şanlıurfa,Şırnak,Tekirdağ,Tokat,Trabzon,Tunceli,Uşak,Van,Yalova,Yozgat,Zonguldak'.split(',');

export const sadelestir = (s) =>
  String(s).toLocaleLowerCase('tr').replace(/[ıöüşçğâî]/g, (h) => ({ ı: 'i', ö: 'o', ü: 'u', ş: 's', ç: 'c', ğ: 'g', â: 'a', î: 'i' })[h]);

const EK = "(?:['’]?(?:d[ae]n?|t[ae]n?|[dt][ae]ki|y?[ae]|n?[iu]n))?";
const gecer = (metin, ad) => new RegExp(`(?:^|[^a-z])${sadelestir(ad)}${EK}(?![a-z])`).test(metin);

export const bosOlcut = () => ({ il: null, ilce: null, gecAcik: false, sessiz: false, grup: false, priz: false, wifi: false, kafe: false });

// 1) Yedek yöntem: yapay zekâya ulaşılamazsa anahtar kelimelerle anla.
export function kuralIleAnla(soru) {
  const t = sadelestir(soru);
  const o = bosOlcut();
  o.ilce = Object.keys(ilceler).find((x) => gecer(t, x)) ?? null;
  o.il = o.ilce ? ilceler[o.ilce] : SEHIRLER.find((x) => gecer(t, x)) ?? null;
  o.gecAcik = /(gece|gec saat|gec kapan|aksam|sabaha kadar|24 saat|7\/24)/.test(t);
  o.sessiz = /(sessiz|sakin|gurultusuz)/.test(t);
  o.grup = /(grup|arkadas|ekip|birlikte|beraber|kisilik|proje toplanti)/.test(t);
  o.priz = /(priz|sarj)/.test(t);
  o.wifi = /(wifi|wi-fi|internet)/.test(t);
  o.kafe = /(kafe|kahve|cay|yemek|atistir)/.test(t);
  return o;
}

// 2) Yapay zekâdan gelen cevabı denetle: beklenmeyen alan ve değerler elenir.
export function denetle(ham) {
  const o = bosOlcut();
  if (!ham || typeof ham !== 'object') return o;
  for (const k of ['gecAcik', ...OZELLIKLER]) o[k] = ham[k] === true;
  const bul = (liste, v) => (typeof v === 'string' ? liste.find((x) => sadelestir(x) === sadelestir(v.trim())) ?? null : null);
  o.ilce = bul(Object.keys(ilceler), ham.ilce);
  o.il = o.ilce ? ilceler[o.ilce] : bul(SEHIRLER, ham.il);
  return o;
}

// 3) Sıralama: sonuçlar yalnızca mekanlar listesinden gelir.
export function sirala(o) {
  let aday = mekanlar;
  let not = null;
  if (o.il) {
    aday = mekanlar.filter((x) => x.il === o.il);
    if (!aday.length) return { sonuclar: [], not: `${o.il} için örnek veri yok. Şu illerle deneyebilirsin: ${iller.join(', ')}.` };
  }
  if (o.ilce) aday = aday.filter((x) => x.ilce === o.ilce);
  if (!o.il) not = 'Konum yazmadığın için bütün illere bakıldı.';

  const istenen = OZELLIKLER.filter((k) => o[k]);
  const sonuclar = aday
    .map((x) => {
      const bos = x.kapasite - x.dolu;
      const uyan = istenen.filter((k) => x.ozellikler.includes(k)).map((k) => ETIKET[k]);
      const eksik = istenen.filter((k) => !x.ozellikler.includes(k)).map((k) => EKSIK[k]);
      if (o.gecAcik) x.kapanis >= 22 ? uyan.push('geç saate kadar açık') : eksik.push('geç saate kadar açık olma');
      return { ad: x.ad, il: x.il, ilce: x.ilce, bos, doluluk: Math.round((x.dolu / x.kapasite) * 100), kapanis: x.kapanis, uyan, eksik };
    })
    .sort((a, b) => (b.bos > 0) - (a.bos > 0) || a.eksik.length - b.eksik.length || b.bos - a.bos)
    .slice(0, 3);
  return { sonuclar, not };
}
