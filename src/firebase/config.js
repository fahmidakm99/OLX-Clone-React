import firebase from "firebase";
import 'firebase/auth'
import 'firebase/firestore'
import 'firebase/auth'
import 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyBjAkCzJhbRixOqGh3mpSyURhvqFCXRsDY",
  authDomain: "olxclone-b6636.firebaseapp.com",
  projectId: "olxclone-b6636",
  storageBucket: "olxclone-b6636.firebasestorage.app",
  messagingSenderId: "1064736084161",
  appId: "1:1064736084161:web:eff22263af39e2d982c440",
  measurementId: "G-7SPL0FW1J7"
};

export default firebase.initializeApp(firebaseConfig)