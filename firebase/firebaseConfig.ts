// firebase/firebaseConfig.ts
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBtczvwR3GRiYDt2QucKhUuRBA_2GCWo-s",
    authDomain: "movieapp-fdc79.firebaseapp.com",
    databaseURL: "https://movieapp-fdc79-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "movieapp-fdc79",
    storageBucket: "movieapp-fdc79.firebasestorage.app",
    messagingSenderId: "102391336116",
    appId: "1:102391336116:web:755f3c389ece809f575be1"
};

// 🔥 Estää duplicate-app virheen
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };
export const auth = getAuth(app);
export const db = getFirestore(app);
export const realtimeDb = getDatabase(app);
