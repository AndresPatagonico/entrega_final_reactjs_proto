import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyAIJLcKTseuyl5b3esMj5AjXIjRhZC_NuE",
  authDomain: "entrega-final-reactjs-9f06b.firebaseapp.com",
  projectId: "entrega-final-reactjs-9f06b",
  storageBucket: "entrega-final-reactjs-9f06b.firebasestorage.app",
  messagingSenderId: "739189362522",
  appId: "1:739189362522:web:a7bd1538c2af41a1b82d63"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);