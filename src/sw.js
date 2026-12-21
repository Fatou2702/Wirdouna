
import { precacheAndRoute } from 'workbox-precaching'

import { initializeApp } from 'firebase/app'
import {
  getMessaging,
  onBackgroundMessage
} from 'firebase/messaging/sw'

// ======================================================
// 1. CACHE DES FICHIERS DE L'APPLICATION
// ======================================================

precacheAndRoute(self.__WB_MANIFEST)

// ======================================================
// 2. CONNEXION À FIREBASE
// ======================================================

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}

const app = initializeApp(firebaseConfig)

const messaging = getMessaging(app)

// ======================================================
// 3. RÉCEPTION DES NOTIFICATIONS EN ARRIÈRE-PLAN
// ======================================================

onBackgroundMessage(messaging, (payload) => {
  console.log('Notification reçue par Wirdouna :', payload)

  const titre =
    payload.data?.title ||
    payload.notification?.title ||
    'Wirdouna 🌙'

  const options = {
    body:
      payload.data?.body ||
      payload.notification?.body ||
      'Il est temps de retrouver votre Wird du jour.',

    icon: '/icons/pwa-192x192.png',

    badge: '/icons/pwa-192x192.png',

    data: {
      url: payload.data?.url || '/'
    }
  }

  return self.registration.showNotification(titre, options)
})

// ======================================================
// 4. OUVRIR WIRDOUNA EN CLIQUANT SUR UNE NOTIFICATION
// ======================================================

self.addEventListener('notificationclick', (event) => {
  event.notification.close()

  const url = event.notification.data?.url || '/'

  event.waitUntil(
    self.clients.matchAll({
      type: 'window',
      includeUncontrolled: true
    }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          client.navigate(url)
          return client.focus()
        }
      }

      return self.clients.openWindow(url)
    })
  )
})
