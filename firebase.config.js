
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCAr7TrK-3JM06cvDw1QakVwJIhszeMHU0",
  authDomain: "website-login-register-86068.firebaseapp.com",
  projectId: "website-login-register-86068",
  storageBucket: "website-login-register-86068.firebasestorage.app",
  messagingSenderId: "249684363170",
  appId: "1:249684363170:web:84f42fb2f77e990339d4fb",
  measurementId: "G-MTQ1H78QWC"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);