
import { initializeApp, getApps, getApp } from 'firebase/app'

import {
  getMessaging,
  isSupported
} from 'firebase/messaging'

import {
  getAuth,
  signInAnonymously
} from 'firebase/auth'

import {
  getFirestore
} from 'firebase/firestore'

// ======================================================
// 1. CONFIGURATION FIREBASE
// ======================================================

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}

// ======================================================
// 2. INITIALISATION DE FIREBASE
// ======================================================

const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp()

// ======================================================
// 3. AUTHENTIFICATION ANONYME
// ======================================================

export const auth = getAuth(app)

// Connexion anonyme de chaque installation
export async function assurerConnexionAnonyme() {
  try {
    if (auth.currentUser) {
      return auth.currentUser
    }

    const resultat = await signInAnonymously(auth)

    return resultat.user

  } catch (erreur) {
    console.error('Erreur de connexion anonyme :', erreur)
    throw erreur
  }
}

// ======================================================
// 4. CONNEXION À FIRESTORE
// ======================================================

export const db = getFirestore(app)

// ======================================================
// 5. FIREBASE CLOUD MESSAGING
// ======================================================

export const messagingPromise = isSupported().then((supported) => {
  if (supported) {
    return getMessaging(app)
  }

  return null
})

export default app
