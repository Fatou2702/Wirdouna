
import { getToken } from 'firebase/messaging'
import { messagingPromise } from './firebase'

// ======================================================
// ACTIVATION DES NOTIFICATIONS WIRDOUNA
// ======================================================

export async function activerNotifications() {
  try {
    // 1. Vérifier si le navigateur accepte les notifications
    if (!('Notification' in window)) {
      return {
        success: false,
        message: 'Ton navigateur ne prend pas en charge les notifications.'
      }
    }

    // 2. Vérifier si les Service Workers sont disponibles
    if (!('serviceWorker' in navigator)) {
      return {
        success: false,
        message: 'Les notifications ne sont pas disponibles sur cet appareil.'
      }
    }

    // 3. Vérifier la clé VAPID
    const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY

    if (!vapidKey) {
      return {
        success: false,
        message: 'La configuration des notifications est incomplète.'
      }
    }

    // 4. Demander l'autorisation à l'utilisateur
    const permission = await Notification.requestPermission()

    if (permission !== 'granted') {
      return {
        success: false,
        message: 'Tu n’as pas autorisé les notifications.'
      }
    }

    // 5. Récupérer le service Firebase Messaging
    const messaging = await messagingPromise

    if (!messaging) {
      return {
        success: false,
        message: 'Les notifications Firebase ne sont pas compatibles avec cet appareil.'
      }
    }

    // 6. Récupérer le Service Worker actif
    const inscription = await navigator.serviceWorker.ready

    // 7. Récupérer le jeton unique de cet appareil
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

    // 8. Retourner le résultat
    return {
      success: true,
      message: 'Les notifications sont activées sur cet appareil.',
      token
    }

  } catch (erreur) {
    console.error('Erreur notifications Wirdouna :', erreur)

    return {
      success: false,
      message: 'Une erreur est survenue pendant l’activation des notifications.'
    }
  }
}
