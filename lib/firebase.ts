// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAHPz7cwaztvA8kac52f6nxfaf1kxOoTzA",
  authDomain: "unigigs-53b04.firebaseapp.com",
  projectId: "unigigs-53b04",
  storageBucket: "unigigs-53b04.firebasestorage.app",
  messagingSenderId: "648952056717",
  appId: "1:648952056717:web:5c2d9504bd1d0e82e10bc4",
  measurementId: "G-MW2BV93WK5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);