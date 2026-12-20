
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Entete from '../components/Entete'

function Historique() {
  const navigate = useNavigate()

  const [historique, setHistorique] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('wirdouna-historique') || '[]'
      )
    } catch {
      return []
    }
  })

  // Calculer les statistiques.
  const totalSeances = historique.length

  const totalRepetitions = historique.reduce(
    (total, seance) => total + (Number(seance.totalRepetitions) || 0),
    0
  )

  const totalFormules = historique.reduce(
    (total, seance) => total + (Number(seance.nombreFormules) || 0),
    0
  )

  // Supprimer une séance de l'historique.
  function supprimerSeance(id) {
    const confirmation = window.confirm(
      'Veux-tu vraiment supprimer cette séance ?'
    )

    if (!confirmation) return

    const nouvelHistorique = historique.filter(
      (seance) => seance.id !== id
    )

    setHistorique(nouvelHistorique)

    localStorage.setItem(
      'wirdouna-historique',
      JSON.stringify(nouvelHistorique)
    )
  }

  // Effacer tout l'historique.
  function effacerHistorique() {
    const confirmation = window.confirm(
      'Veux-tu vraiment effacer tout ton historique ?'
    )

    if (!confirmation) return

    setHistorique([])

    localStorage.removeItem('wirdouna-historique')
  }

  return (
    <div className="dashboard">
      <Entete
        retour="/accueil"
        onBack={() => navigate('/accueil')}
      />

      <main className="container dashboard-content">

        {/* Présentation */}
        <section className="greeting">
          <p>TON PARCOURS SPIRITUEL</p>

          <h1>Mon historique</h1>

          <span>
            Retrouve les séances de rappel que tu as accomplies.
          </span>
        </section>

        {/* Statistiques */}
        <section className="row g-3 mb-4">

          <div className="col-12 col-md-4">
            <div className="goal-card text-center h-100">
              <p className="card-label">SÉANCES TERMINÉES</p>

              <h2 style={{ color: '#D6B66D' }}>
                {totalSeances}
              </h2>

              <p>Programmes accomplis</p>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="goal-card text-center h-100">
              <p className="card-label">RÉPÉTITIONS</p>

              <h2 style={{ color: '#D6B66D' }}>
                {totalRepetitions.toLocaleString('fr-FR')}
              </h2>

              <p>Total effectué</p>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="goal-card text-center h-100">
              <p className="card-label">FORMULES</p>

              <h2 style={{ color: '#D6B66D' }}>
                {totalFormules}
              </h2>

              <p>Formules accomplies</p>
            </div>
          </div>

        </section>

        {/* Liste des séances */}
        <section className="objective-section">

          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3>Mes séances</h3>

            {historique.length > 0 && (
              <button
                type="button"
                className="reset-button"
                onClick={effacerHistorique}
              >
                Tout effacer
              </button>
            )}
          </div>

          {historique.length === 0 ? (
            <div className="goal-card text-center">

              <div
                style={{
                  fontSize: '45px',
                  color: '#D6B66D',
                  marginBottom: '15px'
                }}
              >
                ◷
              </div>

              <h3>Aucune séance pour le moment</h3>

              <p>
                Tes programmes terminés apparaîtront ici.
                Commence ton premier moment de rappel !
              </p>

              <button
                type="button"
                className="choose-button continue-button mt-3"
                onClick={() => navigate('/wirds')}
              >
                Choisir un wird →
              </button>

            </div>
          ) : (
            historique.map((seance) => (
              <div
                className="goal-card mb-3"
                key={seance.id}
              >
                <p className="card-label">
                  {seance.categorie || 'WIRD'}
                </p>

                <h3>{seance.nom || 'Séance de rappel'}</h3>

                <p>
                  <span style={{ color: '#D6B66D' }}>
                    Date :
                  </span>{' '}
                  {seance.date || 'Date inconnue'}
                </p>

                <p>
                  {seance.nombreFormules || 0} formules accomplies
                </p>

                <p>
                  {Number(seance.totalRepetitions || 0).toLocaleString('fr-FR')} répétitions
                </p>

                <button
                  type="button"
                  className="reset-button mt-2"
                  onClick={() => supprimerSeance(seance.id)}
                >
                  Supprimer cette séance
                </button>
              </div>
            ))
          )}

        </section>

      </main>
    </div>
  )
}

export default Historique
