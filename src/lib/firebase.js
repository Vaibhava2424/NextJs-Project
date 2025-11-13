// src/lib/firebase.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your real Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBhs5of3C-guj0B34Abw670i3IpyqwOCck",
  authDomain: "nextjsproject-b02ed.firebaseapp.com",
  projectId: "nextjsproject-b02ed",
  storageBucket: "nextjsproject-b02ed.firebasestorage.app",
  messagingSenderId: "504398922637",
  appId: "1:504398922637:web:37c0a3e66f28df5660f3c4",
  measurementId: "G-C3T42QPV6E"
};

// Initialize Firebase app only once
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// ✅ Export these for use in your login page
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
