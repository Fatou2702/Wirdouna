import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Importation du CSS de Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'

// Importation de notre CSS personnel
import './index.css'

// Importation du composant principal
import App from './App.jsx'

// Affichage de l'application React
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)