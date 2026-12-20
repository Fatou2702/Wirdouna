
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Couverture from './pages/Couverture'
import Accueil from './pages/Accueil'
import ChoixWird from './pages/ChoixWird'
import Objectif from './pages/Objectif'
import Compteur from './pages/Compteur'
import ContenuCategorie from './pages/ContenuCategorie'

import EspacePersonnel from './pages/EspacePersonnel'
import Favoris from './pages/Favoris'
import Parametres from './pages/Parametres'
import Historique from './pages/Historique'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Couverture />} />
        <Route path="/accueil" element={<Accueil />} />
        <Route path="/wirds" element={<ChoixWird />} />
        <Route path="/categorie" element={<ContenuCategorie />} />
        <Route path="/objectif" element={<Objectif />} />
        <Route path="/compteur" element={<Compteur />} />

        <Route path="/espace-personnel" element={<EspacePersonnel />} />
        <Route path="/favoris" element={<Favoris />} />
        <Route path="/parametres" element={<Parametres />} />
        <Route path="/historique" element={<Historique />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
