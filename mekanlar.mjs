// Örnek veri: mekân adları ve doluluk değerleri uydurmadır.
const m = (ad, il, ilce, kapasite, dolu, kapanis, ozellikler) => ({ ad, il, ilce, kapasite, dolu, kapanis, ozellikler });

// kapanis: kapanış saati (24 = gece yarısı ve sonrası da açık)
// ozellikler: sessiz, grup, priz, wifi, kafe
export const mekanlar = [
  m('Çınar Çalışma Salonu', 'Aydın', 'Efeler', 120, 82, 24, ['sessiz', 'priz', 'wifi']),
  m('İncir Dalı Kütüphanesi', 'Aydın', 'Efeler', 80, 74, 20, ['sessiz', 'wifi']),
  m('Menderes Ortak Çalışma', 'Aydın', 'Efeler', 60, 21, 23, ['grup', 'priz', 'wifi', 'kafe']),
  m('Sahil Okuma Evi', 'Aydın', 'Kuşadası', 45, 12, 22, ['sessiz', 'priz', 'wifi', 'kafe']),
  m('Bornova Ders Evi', 'İzmir', 'Bornova', 150, 96, 24, ['grup', 'priz', 'wifi', 'kafe']),
  m('Defne Kütüphanesi', 'İzmir', 'Bornova', 200, 190, 21, ['sessiz', 'priz', 'wifi']),
  m('Körfez Çalışma Salonu', 'İzmir', 'Konak', 90, 40, 23, ['sessiz', 'priz', 'wifi', 'kafe']),
  m('Saat Kulesi Okuma Salonu', 'İzmir', 'Konak', 70, 70, 19, ['sessiz', 'wifi']),
  m('Moda Çalışma Atölyesi', 'İstanbul', 'Kadıköy', 85, 60, 24, ['grup', 'priz', 'wifi', 'kafe']),
  m('Martı Kütüphanesi', 'İstanbul', 'Kadıköy', 160, 115, 22, ['sessiz', 'priz', 'wifi']),
  m('Çarşı Ders Salonu', 'İstanbul', 'Beşiktaş', 110, 104, 24, ['sessiz', 'priz', 'wifi']),
  m('İskele Ortak Alan', 'İstanbul', 'Beşiktaş', 65, 30, 21, ['grup', 'wifi', 'kafe']),
  m('Başkent Çalışma Evi', 'Ankara', 'Çankaya', 180, 120, 24, ['sessiz', 'priz', 'wifi']),
  m('Kuğulu Grup Salonu', 'Ankara', 'Çankaya', 75, 33, 22, ['grup', 'priz', 'wifi', 'kafe']),
];
