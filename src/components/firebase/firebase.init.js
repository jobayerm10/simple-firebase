// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD1jrnlrNVENw7fl5q58OItuPpTVYNZ3SU",
  authDomain: "simple-firebase-f9426.firebaseapp.com",
  projectId: "simple-firebase-f9426",
  storageBucket: "simple-firebase-f9426.firebasestorage.app",
  messagingSenderId: "380146446688",
  appId: "1:380146446688:web:374bc13dcd243b786eee05",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
export default auth;
