import { initializeApp } from "firebase/app";
import {
  GoogleAuthProvider,
  getAuth,
  signInWithPopup,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { getFirestore, getDoc, setDoc, doc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCGPAn3LWz25ybiSzPf363m6ZmJFL9pqFk",
  authDomain: "vite-loja-virtual.firebaseapp.com",
  projectId: "vite-loja-virtual",
  storageBucket: "vite-loja-virtual.firebasestorage.app",
  messagingSenderId: "948211748689",
  appId: "1:948211748689:web:7692cb4bbf8be09a7fcd70",
};

const app = initializeApp(firebaseConfig);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: "select_account",
});
const auth = getAuth();

export const signInWithGooglePopup = () =>
  signInWithPopup(auth, googleProvider);

export const db = getFirestore();

export const createUserDocumentFromAuth = async (user, additionalInfo={}) => {
  const userDocRef = doc(db, "users", user.uid);
  const snapShot = await getDoc(userDocRef);
  if (!snapShot.exists()) {
    const { displayName, email } = user;
    const createAt = new Date();
    try {
      setDoc(userDocRef, {
        displayName,
        email,
        createAt,
        ...additionalInfo
      });
    } catch (err) {
      console.log("Erro ao criar o ususario", err.message);
    }
  }
  return userDocRef;
};

export const onAuthStateChangeListener = (callback) =>
  onAuthStateChanged(auth, callback);

export const createUserAuthWithEmailAndPassword = async (email, passprd) => {
  if (!email || !passprd) return;
  return await createUserWithEmailAndPassword(auth, email, passprd);
};

export const signInAuthUserWithEmailandPassword = async (email, password) => {
  if (!email || !password) return;
  return await signInWithEmailAndPassword(auth, email, password);
};
