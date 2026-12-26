/* ════════════════════════════════════════════════════════════════════
   FIREBASE AYARLARI — telefon ↔ tablet otomatik senkron için
   --------------------------------------------------------------------
   1) https://console.firebase.google.com → "Add project" (ücretsiz)
   2) Sol menü ⚙ → Project settings → "Your apps" → Web app ekle (</> ikonu)
   3) Sana verilen "firebaseConfig" nesnesindeki değerleri buraya yapıştır
   4) Build → Authentication → Sign-in method → "Email/Password" → Enable
   5) Build → Firestore Database → Create database → Production mode
   6) Firestore → Rules sekmesine bu repodaki firestore.rules dosyasının
      tamamını yapıştır ve Publish et (senkron + leaderboard izinleri)

   Aşağıdaki alanlar BOŞ kalırsa uygulama eskisi gibi sadece yerel
   (localStorage) çalışır — hiçbir şey bozulmaz. Doldurunca senkron açılır.
   ════════════════════════════════════════════════════════════════════ */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBqwMn7vTxk0j81QLOPxpWVQjSgPmUMnYU",
  authDomain: "hakan-72bbb.firebaseapp.com",
  projectId: "hakan-72bbb",
  storageBucket: "hakan-72bbb.firebasestorage.app",
  messagingSenderId: "1031992015959",
  appId: "1:1031992015959:web:80230d247df4ef2f7d3712",
  measurementId: "G-HV0WV043BV"
};
