# StudySpot

Aradığın çalışma alanını kendi cümlenle yazdığın, yapay zekânın isteğini anlayıp uygun yerleri sıraladığı konsept web uygulaması. Öğrenci projesidir; mekânlar ve doluluk değerleri örnektir.

Demo: https://studyspotfinal.netlify.app

## Nasıl çalışır?

1. Kullanıcı bir cümle yazar: "Üç kişiyiz, Çankaya'da sunum hazırlayacağız."
2. `netlify/functions/ara.mjs` cümleyi Gemini'ye gönderir. Gemini cümleyi ölçütlere çevirir: ilçe Çankaya, grup çalışması.
3. Gelen cevap denetlenir, beklenmeyen değerler elenir (`src/arama.mjs`).
4. Mekânlar bu ölçütlere göre sıralanır. Yapay zekâ mekân önermez, bu yüzden listede olmayan bir yer uyduramaz.
5. Gemini'ye ulaşılamazsa anahtar kelime yöntemi devreye girer ve ekranda bu belirtilir.

API anahtarı sunucu tarafında, Netlify ortam değişkeninde durur. Tarayıcıya gönderilmez.

## Test

20 örnek cümlede bütün ölçütlerin doğru çıkarılıp çıkarılmadığına bakılır.

| Yöntem | Tam doğru |
|---|---|
| Anahtar kelime | 13/20 |

`npm test` anahtar kelime yöntemini, `npm run test:ai` Gemini'yi ölçer. İkincisi için `GEMINI_API_KEY` ortam değişkeni gerekir.

## Yayınlama

Netlify'da bu depoyu bağla, ortam değişkenlerine `GEMINI_API_KEY` ekle. İstersen `GEMINI_MODEL` ile modeli değiştirebilirsin.
