
import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Entete from '../components/Entete'

function Compteur() {
  const location = useLocation()
  const navigate = useNavigate()

  // Récupérer le programme transmis par la page Objectif.
  const programme = location.state?.programme || []

  // Récupérer la catégorie choisie.
  const categorie = location.state?.categorie

  // Vérifier si le programme concerne les Askar.
  const estAskar = categorie?.nom === 'Askar'

  // Index de la formule actuellement affichée.
  const [indexActuel, setIndexActuel] = useState(
    location.state?.indexActuel || 0
  )

  // Nombre de répétitions effectuées pour chaque formule.
  const [comptages, setComptages] = useState(
    () => programme.map(() => 0)
  )

  // Empêcher l'enregistrement plusieurs fois de la même séance.
  const seanceEnregistree = useRef(false)

  // Vérifier qu'un programme existe.
  if (programme.length === 0) {
    return (
      <div className="dashboard">
        <Entete retour="/wirds" />

        <main className="container dashboard-content text-center">
          <h2>Aucun programme sélectionné</h2>
          <p>Retourne à la bibliothèque pour choisir ton Wird.</p>
        </main>
      </div>
    )
  }

  // Vérifier que l'index actuel reste dans les limites du programme.
  const indexSecurise = Math.min(indexActuel, programme.length - 1)

  // Récupérer la formule actuelle.
  const wird = programme[indexSecurise]
  const objectif = wird.objectif
  const count = comptages[indexSecurise]

  // Vérifier si la formule est un nom d'Allah.
  const estNomAllah = wird.type === 'nom-divin'

  // Calculer la progression.
  const progression = Math.min((count / objectif) * 100, 100)

  // Vérifier si toutes les formules sont terminées.
  const programmeTermine = programme.every(
    (formule, index) => comptages[index] >= formule.objectif
  )

  // ======================================================
  // ENREGISTREMENT AUTOMATIQUE DANS L'HISTORIQUE
  // ======================================================

  useEffect(() => {
    if (!programmeTermine || programme.length === 0) {
      return
    }

    // Éviter les doublons.
    if (seanceEnregistree.current) {
      return
    }

    seanceEnregistree.current = true

    // Calculer le nombre réel de répétitions effectuées.
    const totalRepetitions = comptages.reduce(
      (total, nombre) => total + nombre,
      0
    )

    // Préparer les informations de la séance.
    const nouvelleSeance = {
      id: Date.now(),
      nom: estAskar ? 'Programme Askar' : 'Programme de rappel',
      categorie: categorie?.nom || 'Wird',
      date: new Date().toLocaleString('fr-FR'),
      nombreFormules: programme.length,
      totalRepetitions,
      details: programme.map((formule, index) => ({
        nom: formule.nom,
        objectif: formule.objectif,
        repetitionsEffectuees: comptages[index],
      })),
    }

    // Récupérer les anciennes séances.
    try {
      const ancienHistorique = JSON.parse(
        localStorage.getItem('wirdouna-historique') || '[]'
      )

      // Ajouter la nouvelle séance.
      const nouvelHistorique = [
        nouvelleSeance,
        ...ancienHistorique,
      ]

      // Sauvegarder dans le navigateur.
      localStorage.setItem(
        'wirdouna-historique',
        JSON.stringify(nouvelHistorique)
      )
    } catch (erreur) {
      console.error(
        'Impossible d’enregistrer la séance :',
        erreur
      )
    }
  }, [programmeTermine, programme, comptages, categorie, estAskar])

  // ======================================================
  // FONCTIONS DU COMPTEUR
  // ======================================================

  // Ajouter une répétition.
  function compter() {
    // Éviter de dépasser le nombre de répétitions prévu.
    if (count >= objectif) {
      return
    }

    // Calculer le nouveau nombre de répétitions.
    const nouveauCount = count + 1

    // Mettre à jour le compteur de la formule actuelle.
    setComptages((anciensComptages) =>
      anciensComptages.map((valeur, index) =>
        index === indexSecurise ? nouveauCount : valeur
      )
    )

    // Pour les Askar, passer automatiquement à l'invocation suivante
    // lorsque le nombre de répétitions prévu est atteint.
    if (
      estAskar &&
      nouveauCount >= objectif &&
      indexSecurise < programme.length - 1
    ) {
      setIndexActuel((ancienIndex) => ancienIndex + 1)
    }
  }

  // Annuler la dernière répétition de la formule actuelle.
  function annuler() {
    setComptages((anciensComptages) =>
      anciensComptages.map((valeur, index) =>
        index === indexSecurise ? Math.max(valeur - 1, 0) : valeur
      )
    )
  }

  // Réinitialiser uniquement la formule actuelle.
  function reinitialiser() {
    setComptages((anciensComptages) =>
      anciensComptages.map((valeur, index) =>
        index === indexSecurise ? 0 : valeur
      )
    )
  }

  // Passer manuellement à la formule suivante.
  function formuleSuivante() {
    if (indexSecurise < programme.length - 1) {
      setIndexActuel((ancienIndex) => ancienIndex + 1)
    }
  }

  // ======================================================
  // ÉCRAN DE FIN
  // ======================================================

  if (programmeTermine) {
    return (
      <div className="dashboard">
        <Entete retour="/accueil" />

        <main className="container dashboard-content text-center">
          <div className="goal-card">
            <div style={{ fontSize: '55px', color: '#D6B66D' }}>
              ✧
            </div>

            <p className="card-label">PROGRAMME TERMINÉ</p>

            <h1>Alhamdoulillah !</h1>

            <p>
              Tu as terminé toutes les formules de ton programme.
            </p>

            <h2 style={{ color: '#D6B66D' }}>
              {programme.length} formules accomplies
            </h2>

            <h3 style={{ color: '#D6B66D', marginTop: '15px' }}>
              {comptages.reduce((total, nombre) => total + nombre, 0)} répétitions effectuées
            </h3>

            <p style={{ marginTop: '15px' }}>
              Ta séance a été enregistrée dans ton historique.
            </p>

            <button
              type="button"
              className="choose-button continue-button"
              onClick={() => navigate('/historique')}
            >
              Voir mon historique →
            </button>

            <button
              type="button"
              className="reset-button mt-3"
              onClick={() => navigate('/accueil')}
            >
              Retour à l'accueil
            </button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="dashboard">

      {/* En-tête commun à toutes les pages. */}
      <Entete
        retour="/objectif"
        onBack={() => navigate(-1)}
      />

      <main className="container dashboard-content counter-page">

        {/* Présentation du programme. */}
        <section className="greeting">
          <p>TON MOMENT DE RAPPEL</p>

          <h1>Prends ton temps</h1>

          <span>
            Chaque répétition est un instant de rappel.
          </span>
        </section>

        {/* Indiquer la position dans le programme. */}
        <p className="text-center">
          {estAskar ? 'Invocation' : 'Formule'} {indexSecurise + 1} sur {programme.length}
        </p>

        <section className="tasbih-card">

          {/* Nom de la formule. */}
          <div className="tasbih-heading">
            <div>
              <p className="card-label">
                {estAskar
                  ? 'ASKAR'
                  : estNomAllah
                    ? 'NOM D’ALLAH'
                    : 'TON WIRD'}
              </p>

              <h3>{wird.nom}</h3>
            </div>

            <span className="tasbih-star">✧</span>
          </div>

          {/* Texte arabe et transcription phonétique. */}
          <div className="dhikr-name">

            {wird.lignes && wird.lignes.length > 0 ? (
              wird.lignes.map((ligne, index) => (
                <div key={index} className="mb-3">

                  <h2
                    dir="rtl"
                    style={{
                      textAlign: 'right',
                      lineHeight: '2',
                      marginBottom: '8px'
                    }}
                  >
                    {ligne.arabe}
                  </h2>

                  <p
                    dir="ltr"
                    style={{
                      textAlign: 'right',
                      color: '#D6B66D',
                      fontSize: '16px',
                      lineHeight: '1.8',
                      marginBottom: '0'
                    }}
                  >
                    {ligne.phonetique}
                  </p>

                </div>
              ))
            ) : (
              <>
                {wird.arabe && (
                  <h2 dir="rtl" style={{ textAlign: 'right' }}>
                    {wird.arabe}
                  </h2>
                )}

                {wird.phonetique && (
                  <p
                    dir="ltr"
                    style={{
                      textAlign: 'right',
                      color: '#D6B66D'
                    }}
                  >
                    {wird.phonetique}
                  </p>
                )}
              </>
            )}

            {/* Présentation spéciale pour les 99 noms d'Allah. */}
            {estNomAllah ? (
              <div
                style={{
                  backgroundColor: '#202C27',
                  border: '1px solid rgba(214, 182, 109, 0.45)',
                  borderRadius: '16px',
                  padding: '20px',
                  marginTop: '25px',
                  marginBottom: '25px',
                  textAlign: 'left'
                }}
              >
                <p
                  style={{
                    color: '#D6B66D',
                    fontSize: '12px',
                    fontWeight: '700',
                    letterSpacing: '1.5px',
                    marginBottom: '12px'
                  }}
                >
                  SIGNIFICATION DU NOM
                </p>

                <h4
                  style={{
                    color: '#FFFFFF',
                    fontSize: '22px',
                    fontWeight: '600',
                    lineHeight: '1.5',
                    marginBottom: '12px'
                  }}
                >
                  {wird.traduction}
                </h4>

                {wird.description && (
                  <p
                    style={{
                      color: '#afdcb6',
                      fontSize: '15px',
                      lineHeight: '1.9',
                      marginBottom: '0'
                    }}
                  >
                    {wird.description}
                  </p>
                )}
              </div>
            ) : (
              <>
                {/* Traduction française des autres formules. */}
                {wird.traduction && (
                  <p
                    style={{
                      textAlign: 'left',
                      color: '#101001',
                      lineHeight: '1.8',
                      marginTop: '20px'
                    }}
                  >
                    {wird.traduction}
                  </p>
                )}

                {/* Description des autres formules. */}
                {wird.description && (
                  <p>{wird.description}</p>
                )}
              </>
            )}

          </div>

          {/* Compteur principal. */}
          <div className="counter-circle">
            <div>
              <strong>{count}</strong>
              <span>RÉPÉTITIONS</span>
            </div>
          </div>

          <p className="goal-message">
            Objectif : {objectif} répétitions
          </p>

          {/* Barre de progression. */}
          <div className="progress goal-progress">
            <div
              className="progress-bar"
              style={{ width: `${progression}%` }}
            ></div>
          </div>

          <p className="goal-message">
            {count >= objectif
              ? 'Alhamdoulillah ! Objectif atteint.'
              : `${Math.round(progression)} % accompli`}
          </p>

          {/* Bouton de comptage. */}
          <button
            type="button"
            className="counter-button"
            onClick={compter}
            disabled={count >= objectif}
          >
            + Compter
          </button>

          {/* Annulation et réinitialisation. */}
          <div className="counter-actions">
            <button
              type="button"
              className="reset-button"
              onClick={annuler}
            >
              ↶ Annuler
            </button>

            <button
              type="button"
              className="reset-button"
              onClick={reinitialiser}
            >
              ↺ Réinitialiser
            </button>
          </div>

          {/* Pour les autres catégories, le passage manuel reste disponible. */}
          {!estAskar && count >= objectif && (
            <button
              type="button"
              className="choose-button continue-button mt-4"
              onClick={formuleSuivante}
            >
              Passer à la formule suivante →
            </button>
          )}

          {estAskar && (
            <p className="goal-message mt-3">
              Le passage à l'invocation suivante se fera automatiquement
              lorsque le nombre prévu sera atteint.
            </p>
          )}

        </section>
      </main>
    </div>
  )
}

export default Compteur
