
import { useEffect } from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate
} from 'react-router-dom'

// ======================================================
// IMPORTATION DES PAGES
// ======================================================

import Couverture from './pages/Couverture'
import Accueil from './pages/Accueil'
import ChoixWird from './pages/ChoixWird'
import Objectif from './pages/Objectif'
import Compteur from './pages/Compteur'
import ContenuCategorie from './pages/ContenuCategorie'
import Coran from './pages/Coran'
import LectureSourate from './pages/LectureSourate'

import EspacePersonnel from './pages/EspacePersonnel'
import Favoris from './pages/Favoris'
import Parametres from './pages/Parametres'
import Historique from './pages/Historique'

// ======================================================
// IMPORTATION DES COMPOSANTS
// ======================================================

import NavigationBas from './components/NavigationBas'
import Entete from './components/Entete'

import { LecteurAudioProvider } from './context/LecteurAudioContext'

// Firebase.
import { assurerConnexionAnonyme, db } from './firebase'

import {
  doc,
  setDoc,
  serverTimestamp
} from 'firebase/firestore'

// CSS général.
import './App.css'


// ======================================================
// 1. SUIVI DE L'ACTIVITÉ
// ======================================================

function SuiviActivite() {

  useEffect(() => {

    let derniereSynchronisation = 0
    let synchronisationEnCours = false

    async function enregistrerActivite() {

      const maintenant = Date.now()

      if (
        maintenant - derniereSynchronisation < 5 * 60 * 1000 ||
        synchronisationEnCours
      ) return

      synchronisationEnCours = true

      try {

        const utilisateur = await assurerConnexionAnonyme()

        await setDoc(
          doc(db, 'devices', utilisateur.uid),
          {
            derniereActivite: serverTimestamp()
          },
          {
            merge: true
          }
        )

        derniereSynchronisation = Date.now()

      } catch (erreur) {

        console.error(
          'Erreur enregistrement activité :',
          erreur
        )

      } finally {

        synchronisationEnCours = false

      }
    }

    enregistrerActivite()

    const evenements = [
      'click',
      'touchstart',
      'keydown',
      'scroll'
    ]

    evenements.forEach((evenement) => {
      window.addEventListener(
        evenement,
        enregistrerActivite,
        { passive: true }
      )
    })

    function retourApplication() {
      if (document.visibilityState === 'visible') {
        enregistrerActivite()
      }
    }

    document.addEventListener(
      'visibilitychange',
      retourApplication
    )

    return () => {

      evenements.forEach((evenement) => {
        window.removeEventListener(
          evenement,
          enregistrerActivite
        )
      })

      document.removeEventListener(
        'visibilitychange',
        retourApplication
      )
    }

  }, [])

  return null
}


// ======================================================
// 2. EN-TÊTE GLOBAL
// ======================================================

function EnteteApplication() {

  const location = useLocation()
  const navigate = useNavigate()

  // La couverture conserve son propre écran.
  if (location.pathname === '/') {
    return null
  }

  // Revenir réellement à la page précédente.
  function retournerEnArriere() {

    // Si l'application vient juste d'être ouverte
    // sur une page, revenir à l'accueil.
    if (location.key === 'default') {
      navigate('/accueil')
      return
    }

    // Sinon, utiliser l'historique du navigateur.
    navigate(-1)
  }

  return (
    <Entete onBack={retournerEnArriere} />
  )
}


// ======================================================
// 3. NAVIGATION DU BAS
// ======================================================

function NavigationApplication() {

  const location = useLocation()

  if (location.pathname === '/') {
    return null
  }

  return <NavigationBas />
}


// ======================================================
// 4. DÉCOR PERMANENT DE WIRDOUNA
// ======================================================

function FondWirdouna() {

  return (
    <div className="fond-wirdouna" aria-hidden="true">

      <div className="fond-aurore fond-aurore-une" />
      <div className="fond-aurore fond-aurore-deux" />
      <div className="fond-aurore fond-aurore-trois" />

      <div className="fond-etoiles" />

      <div className="fond-lueur-centre" />

      <div className="fond-planete">

        <div className="fond-anneau fond-anneau-un" />
        <div className="fond-anneau fond-anneau-deux" />
        <div className="fond-anneau fond-anneau-trois" />

        <div className="fond-horizon" />

        <div className="fond-planete-surface" />

      </div>

    </div>
  )
}


// ======================================================
// 5. ROUTES DE L'APPLICATION
// ======================================================

function PagesApplication() {

  return (
    <Routes>

      <Route path="/" element={<Couverture />} />

      <Route path="/accueil" element={<Accueil />} />

      <Route path="/wirds" element={<ChoixWird />} />

      <Route path="/categorie" element={<ContenuCategorie />} />

      <Route path="/objectif" element={<Objectif />} />

      <Route path="/compteur" element={<Compteur />} />

      <Route path="/coran" element={<Coran />} />

      <Route
        path="/lecture-sourate/:numero"
        element={<LectureSourate />}
      />

      <Route
        path="/espace-personnel"
        element={<EspacePersonnel />}
      />

      <Route path="/favoris" element={<Favoris />} />

      <Route path="/parametres" element={<Parametres />} />

      <Route path="/historique" element={<Historique />} />

    </Routes>
  )
}


// ======================================================
// 6. CONTENEUR DES PAGES
// ======================================================

function ConteneurPages() {

  const location = useLocation()

  const avecEntete = location.pathname !== '/'

  return (
    <div
      className={
        avecEntete
          ? 'app-pages avec-entete-global'
          : 'app-pages'
      }
    >
      <PagesApplication />
    </div>
  )
}


// ======================================================
// 7. APPLICATION PRINCIPALE
// ======================================================

function App() {

  return (

    <BrowserRouter>

      <LecteurAudioProvider>

        <SuiviActivite />

        <FondWirdouna />

        {/* En-tête unique et fixe. */}
        <EnteteApplication />

        {/* Pages avec espace réservé sous l'en-tête. */}
        <ConteneurPages />

        <NavigationApplication />

      </LecteurAudioProvider>

    </BrowserRouter>
  )
}

export default App
