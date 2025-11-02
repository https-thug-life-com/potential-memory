<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>القرآن الكريم</title>
  <style>
    body {
      font-family: 'Scheherazade', serif;
      background-color: #f4f4f4;
      padding: 20px;
      text-align: center;
    }
    .ayah {
      background-color: #fff;
      margin: 10px auto;
      padding: 15px;
      border: 1px solid #ccc;
      width: 80%;
      font-size: 24px;
      line-height: 2;
    }
    h1 {
      color: #007b5e;
    }
  </style>
</head>
<body>
  <h1>سورة الفاتحة</h1>

  <div class="ayah">بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ</div>
  <div class="ayah">الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ</div>
  <div class="ayah">الرَّحْمَـٰنِ الرَّحِيمِ</div>
  <div class="ayah">مَالِكِ يَوْمِ الدِّينِ</div>
  <div class="ayah">إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ</div>
  <div class="ayah">اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ</div>
  <div class="ayah">صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ</div>
</body>
</html>
import { Analytics } from '@vercel/analytics/next';
 
function MyApp({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  );
}
 
export default MyApp;