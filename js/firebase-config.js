/**
 * Firebase Configuration Logic
 * You must replace the configuration object below with your own project's settings.
 * Visit: https://console.firebase.google.com/ to create a project.
 */

const firebaseConfig = {
  apiKey: "AIzaSyCfr7ve0CpIi9i-6NrmZ1ZtEayYfkS4f24",
  authDomain: "riksha-booking.firebaseapp.com",
  projectId: "riksha-booking",
  storageBucket: "riksha-booking.firebasestorage.app",
  messagingSenderId: "849129608386",
  appId: "1:849129608386:web:f00abb1971f9192d40975b",
  measurementId: "G-BMWWF6RWNP"
};

// If using CDN:
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc, collection, query, where, onSnapshot, updateDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db, signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged, signOut, setDoc, doc, getDoc, collection, query, where, onSnapshot, updateDoc };
