
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import { getDatabase} from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyC0YEdGWZSTCg-qCuAULsYVDqhjfYfAzwM",
  authDomain: "lms-react-firebase-f8297.firebaseapp.com",
  databaseURL: "https://lms-react-firebase-f8297-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "lms-react-firebase-f8297",
  storageBucket: "lms-react-firebase-f8297.firebasestorage.app",
  messagingSenderId: "723619376191",
  appId: "1:723619376191:web:35886c62f2b077c9f0dc8a"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);