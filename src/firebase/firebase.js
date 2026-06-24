
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";



const firebaseConfig = {
  apiKey: "AIzaSyD2HsKK4QsWSZwlbJ87BcUzAX3qKp-zN50",
  authDomain: "moviereviews-60ca3.firebaseapp.com",
  projectId: "moviereviews-60ca3",
  storageBucket: "moviereviews-60ca3.firebasestorage.app",
  messagingSenderId: "885475582934",
  appId: "1:885475582934:web:566b5ba831ceb7d546ba77"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
