import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDzxjIwXWTg7yrzLbdOsgUZDR2ZurHyyBU",
  authDomain: "notes-app-25545.firebaseapp.com",
  projectId: "notes-app-25545",
  storageBucket: "notes-app-25545.firebasestorage.app",
  messagingSenderId: "634616079796",
  appId: "1:634616079796:web:a27f00ffdcd1d407f3fee1"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);