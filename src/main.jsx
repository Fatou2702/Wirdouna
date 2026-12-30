
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Enregistrement du Service Worker de Wirdouna
import { registerSW } from 'virtual:pwa-register'

// Importation du CSS de Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'

// Importation de notre CSS personnel
import './index.css'

// Importation du composant principal
import App from './App.jsx'

// ======================================================
// ENREGISTREMENT DE LA PWA
// ======================================================

const updateSW = registerSW({
  immediate: true,

  onRegistered(registration) {
    console.log('Service Worker Wirdouna enregistré :', registration)
  },

  onRegisterError(error) {
    console.error('Erreur enregistrement Service Worker :', error)
  }
})

// Affichage de l'application React
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
