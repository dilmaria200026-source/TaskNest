// Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Config Firebase
const firebaseConfig = {
  apiKey: "AIzaSyD2GwZICTt_pPK-DsSBmaYWC-Rj8RcC9eI",
  authDomain: "to-do-11aa4.firebaseapp.com",
  projectId: "to-do-11aa4",
  storageBucket: "to-do-11aa4.firebasestorage.app",
  messagingSenderId: "1021008613314",
  appId: "1:1021008613314:web:84bc834229d4a1b33d905b",
  measurementId: "G-8PNVSHLYCJ"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Google provider
const googleProvider = new GoogleAuthProvider();


// 🔐 LOGIN EMAIL
function login() {
  const correo = document.getElementById("correo").value;
  const contraseña = document.getElementById("contraseña").value;

  signInWithEmailAndPassword(auth, correo, contraseña)
    .then((userCredential) => {
      console.log("Login correcto:", userCredential.user.email);
      window.location.href = "TaskNest.html";
    })
    .catch((error) => {
      console.error(error.message);
      alert("Usuario o contraseña incorrectos");
    });
}


// 🔵 LOGIN GOOGLE
function signInWithGoogle() {
  signInWithPopup(auth, googleProvider)
    .then((result) => {
      console.log("Google login OK:", result.user.email);
      window.location.href = "TaskNest.html";
    })
    .catch((error) => {
      console.error(error.message);
      alert("Error al iniciar con Google");
    });
}


// 👀 OBSERVADOR SESIÓN
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("Usuario activo:", user.email);
  } else {
    console.log("No hay usuario logueado");
  }
});


// 🔗 CONECTAR CON HTML
document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginButton");
  if (loginBtn) loginBtn.addEventListener("click", login);

  const googleBtn = document.getElementById("google-signin-button");
  if (googleBtn) googleBtn.addEventListener("click", signInWithGoogle);
});


// 🌍 HACER FUNCIONES GLOBALES (IMPORTANTE)
window.login = login;
window.signInWithGoogle = signInWithGoogle;