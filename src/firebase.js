// Импорт нужных SDK
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage"; // если понадобятся файлы
// import { getAuth } from "firebase/auth"; // если будет логин

// Твой конфиг
 const firebaseConfig = {
    apiKey: "AIzaSyBmug6ZfgAEmIJRI3wY__jwOxTS515HCQ8",
    authDomain: "events-map-app-d059e.firebaseapp.com",
    projectId: "events-map-app-d059e",
    storageBucket: "events-map-app-d059e.firebasestorage.app",
    messagingSenderId: "357946868175",
    appId: "1:357946868175:web:dfb5380fc3ade68672d2ba",
    measurementId: "G-D4HTG97YFM"
  };

// Инициализация Firebase
const app = initializeApp(firebaseConfig);

// Экспорт Firestore
export const db = getFirestore(app);

// (дополнительно можно экспортировать storage и auth)
