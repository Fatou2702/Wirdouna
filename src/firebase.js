
import { initializeApp, getApps, getApp } from 'firebase/app'
import { getMessaging, isSupported } from 'firebase/messaging'

// Configuration Firebase récupérée depuis le fichier .env
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}

// Initialisation de Firebase
const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp()

// Vérification de la compatibilité avec les notifications Push
export const messagingPromise = isSupported().then((supported) => {
  if (supported) {
    return getMessaging(app)
  }

  return null
})

export default app
