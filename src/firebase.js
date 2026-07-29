// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDQl2pn3JSuS16QDuAkgcbY9ynun5iWSR4",
  authDomain: "sdntegalpanjang-56768.firebaseapp.com",
  projectId: "sdntegalpanjang-56768",
  storageBucket: "sdntegalpanjang-56768.firebasestorage.app",
  messagingSenderId: "1089644540832",
  appId: "1:1089644540832:web:4bd3c5cdacf6350ff62ac5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
