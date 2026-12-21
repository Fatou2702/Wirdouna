
import { getToken } from 'firebase/messaging'

import {
  messagingPromise,
  assurerConnexionAnonyme,
  db
} from './firebase'

import {
  doc,
  setDoc,
  serverTimestamp
} from 'firebase/firestore'

// ======================================================
// ACTIVATION DES NOTIFICATIONS WIRDOUNA
// ======================================================

export async function activerNotifications() {
  try {

    // 1. Vérifier la compatibilité du navigateur
    if (!('Notification' in window)) {
      return {
        success: false,
        message: 'Ton navigateur ne prend pas en charge les notifications.'
      }
    }

    if (!('serviceWorker' in navigator)) {
      return {
        success: false,
        message: 'Les notifications ne sont pas disponibles sur cet appareil.'
      }
    }

    // 2. Vérifier la clé VAPID
    const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY

    if (!vapidKey) {
      return {
        success: false,
        message: 'La configuration des notifications est incomplète.'
      }
    }

    // 3. Demander l'autorisation
    let permission = Notification.permission

    if (permission !== 'granted') {
      permission = await Notification.requestPermission()
    }

    if (permission !== 'granted') {
      return {
        success: false,
        message: 'Tu n’as pas autorisé les notifications.'
      }
    }

    // 4. Se connecter anonymement à Firebase
    const utilisateur = await assurerConnexionAnonyme()

    // 5. Récupérer Firebase Messaging
    const messaging = await messagingPromise

    if (!messaging) {
      return {
        success: false,
        message: 'Les notifications Firebase ne sont pas compatibles avec cet appareil.'
      }
    }

    // 6. Récupérer le Service Worker
    const inscription = await navigator.serviceWorker.ready

    // 7. Récupérer le jeton unique de l'appareil
    const token = await getToken(messaging, {
      vapidKey,
      serviceWorkerRegistration: inscription
    })

    if (!token) {
      return {
        success: false,
        message: 'Impossible de récupérer le jeton de notification.'
      }
    }

    // 8. Enregistrer l'appareil dans Firestore
    await setDoc(
      doc(db, 'devices', utilisateur.uid),
      {
        token: token,
        plateforme: 'web',
        notificationsAutorisees: true,
        derniereMiseAJour: serverTimestamp()
      },
      { merge: true }
    )

    // 9. Confirmer l'activation
    return {
      success: true,
      message: 'Les notifications sont activées et cet appareil est enregistré.'
    }

  } catch (erreur) {

    console.error('Erreur notifications Wirdouna :', erreur)

    return {
      success: false,
      message: erreur.message ||
        'Une erreur est survenue pendant l’activation des notifications.'
    }
  }
}
