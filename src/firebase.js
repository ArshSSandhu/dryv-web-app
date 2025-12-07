// Firebase setup (modular v9+). Replace config with your project's keys.
import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth'

// Firebase config now reads from Vite environment variables (VITE_...)
// Set these locally in a `.env.local` file during development and in Vercel as env vars.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export async function signInWithGoogle(){
  // This will open a popup for Google sign-in
  const result = await signInWithPopup(auth, provider)
  // result.user contains user info
  return result.user
}

export async function signOutUser(){
  await signOut(auth)
}

export function onAuthChange(cb){
  // cb receives Firebase user or null
  return onAuthStateChanged(auth, cb)
}

export { auth }
