import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDDUTK6b9_u7qTzpzh7vKX26wFlHWW1Htg",
    authDomain: "tegustore-b5b5b.firebaseapp.com",
    projectId: "tegustore-b5b5b",
    storageBucket: "tegustore-b5b5b.firebasestorage.app",
    messagingSenderId: "580253041180",
    appId: "1:580253041180:web:6d5e962c3429a1caca15d9",
    measurementId: "G-V0C9STD9ZM"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);