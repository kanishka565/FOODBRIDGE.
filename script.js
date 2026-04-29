import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    getFirestore, collection, addDoc, getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Config
const firebaseConfig = {
    apiKey: "AIzaSyDwtHb8YTWc814BTEI2GK9F48KWgABEew0",
    authDomain: "foodbridgesystem-b5af7.firebaseapp.com",
    projectId: "foodbridgesystem-b5af7",
    storageBucket: "foodbridgesystem-b5af7.firebasestorage.app",
    messagingSenderId: "62306279535",
    appId: "1:62306279535:web:892f0fce4e97f11d03ed9a"
};

// Init
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

console.log("Firebase Ready ✅");


// ================= LOGIN PAGE =================
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
            await signInWithEmailAndPassword(auth, email, password);
            alert("Login Success ✅");
            window.location.href = "dashboard.html";
        } catch (err) {
            alert(err.message);
        }
    });

    // Signup button
    document.getElementById("signupBtn").addEventListener("click", async () => {
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
            await createUserWithEmailAndPassword(auth, email, password);
            alert("Account Created ✅");
        } catch (err) {
            alert(err.message);
        }
    });
}


// ================= DASHBOARD =================
const foodForm = document.getElementById("foodForm");

if (foodForm) {

    foodForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const foodName = document.getElementById("foodName").value;
        const quantity = document.getElementById("quantity").value;
        const location = document.getElementById("location").value;

        await addDoc(collection(db, "foods"), {
            foodName,
            quantity,
            location
        });

        alert("Food Added ✅");
        loadFoods();
    });

    async function loadFoods() {
        const list = document.getElementById("foodList");
        list.innerHTML = "";

        const snapshot = await getDocs(collection(db, "foods"));

        snapshot.forEach(doc => {
            const data = doc.data();

            const li = document.createElement("li");
            li.textContent = `${data.foodName} - ${data.quantity} - ${data.location}`;
            list.appendChild(li);
        });
    }

    loadFoods();

    // Logout
    document.getElementById("logoutBtn").addEventListener("click", async () => {
        await signOut(auth);
        window.location.href = "index.html";
    });
}