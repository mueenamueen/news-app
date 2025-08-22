import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getFirestore } from "firebase/firestore";
import {getAuth} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA6nlNiX2IAHg5ExATth07ocveaFuHl8eo",
  authDomain: "se10login.firebaseapp.com",
  databaseURL: "https://se10login-default-rtdb.firebaseio.com",
  projectId: "se10login",
  storageBucket: "se10login.firebasestorage.app",
  messagingSenderId: "860492503747",
  appId: "1:860492503747:web:dccaeb5261eb52d11fe076",
  measurementId: "G-BW86LSFFTQ",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const firestore = getFirestore(app);
const auth = getAuth(app);

export { db, firestore, auth };
