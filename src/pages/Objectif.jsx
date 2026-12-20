
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Entete from '../components/Entete'

function Objectif() {
  const location = useLocation()
  const navigate = useNavigate()

  const formules = location.state?.formules || []
  const categorie = location.state?.categorie
  const estAskar = categorie?.nom === 'Askar'

  const objectifsProposes = [33, 100, 500, 1000]

  const [objectifs, setObjectifs] = useState(
    () =>
      Object.fromEntries(
        formules.map((formule) => [formule.id, '100'])
      )
  )

  const [favoris, setFavoris] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('wirdouna-favoris') || '[]')
    } catch {
      return []
    }
  })

  function changerObjectif(id, valeur) {
    setObjectifs((anciensObjectifs) => ({
      ...anciensObjectifs,
      [id]: valeur,
    }))
  }

  function obtenirRepetitionsFixes(formule) {
    const nombre = Number.parseInt(formule.repetitions, 10)
    return Number.isInteger(nombre) && nombre > 0 ? nombre : 1
  }

  function obtenirObjectif(formule) {
    return estAskar
      ? obtenirRepetitionsFixes(formule)
      : Number(objectifs[formule.id])
  }

  function estDansFavoris(formule) {
    const objectif = obtenirObjectif(formule)

    return favoris.some(
      (favori) =>
        String(favori.id) === String(formule.id) &&
        favori.nom === formule.nom &&
        Number(favori.repetitions) === objectif &&
        favori.categorie === (categorie?.nom || '')
    )
  }

  function basculerFavori(formule) {
    const objectif = obtenirObjectif(formule)

    if (!Number.isInteger(objectif) || objectif <= 0) {
      alert('Choisis d’abord un nombre de répétitions valide.')
      return
    }

    const dejaFavori = estDansFavoris(formule)

    let nouveauxFavoris

    if (dejaFavori) {
      nouveauxFavoris = favoris.filter(
        (favori) =>
          !(
            String(favori.id) === String(formule.id) &&
            favori.nom === formule.nom &&
            Number(favori.repetitions) === objectif &&
            favori.categorie === (categorie?.nom || '')
          )
      )
    } else {
      const nouveauFavori = {
        ...formule,
        repetitions: objectif,
        categorie: categorie?.nom || '',
      }

      nouveauxFavoris = [...favoris, nouveauFavori]
    }

    setFavoris(nouveauxFavoris)
    localStorage.setItem(
      'wirdouna-favoris',
      JSON.stringify(nouveauxFavoris)
    )
  }

  function continuer() {
    const programme = formules.map((formule) => ({
      ...formule,
      objectif: obtenirObjectif(formule),
    }))

    const objectifInvalide = programme.some(
      (formule) =>
        !Number.isInteger(formule.objectif) ||
        formule.objectif <= 0
    )

    if (objectifInvalide) {
      alert('Veuillez vérifier le nombre de répétitions.')
      return
    }

    navigate('/compteur', {
      state: {
        programme,
        indexActuel: 0,
        categorie,
      },
    })
  }

  if (formules.length === 0) {
    return (
      <div className="dashboard">
        <Entete retour="/wirds" />

        <main className="container dashboard-content">
          <h2>Aucune formule sélectionnée</h2>
          <p>
            Retourne à la bibliothèque pour choisir les formules
            que tu souhaites intégrer à ton programme.
          </p>
        </main>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <Entete
        retour="/wirds"
        onBack={() => {
          if (location.key !== 'default') {
            navigate(-1)
          } else {
            navigate('/wirds')
          }
        }}
      />

      <main className="container dashboard-content">
        <section className="greeting">
          <p>
            {estAskar ? 'TES RAPPELS QUOTIDIENS' : 'TON PROGRAMME PERSONNEL'}
          </p>

          <h1>
            {estAskar ? 'Ton programme Askar' : 'Définis tes objectifs'}
          </h1>

          <span>
            {estAskar
              ? 'Toutes les invocations de cette rubrique seront intégrées automatiquement avec leurs répétitions fixes.'
              : 'Choisis le nombre de répétitions pour chaque formule.'}
          </span>
        </section>

        <section className="objective-section">
          {formules.map((formule, index) => {
            const repetitionsFixes = estAskar
              ? obtenirRepetitionsFixes(formule)
              : null

            const objectifActuel = obtenirObjectif(formule)

            const objectifValide =
              Number.isInteger(objectifActuel) && objectifActuel > 0

            const favoriActuel = estDansFavoris(formule)

            return (
              <div className="goal-card mb-4" key={`${formule.id}-${index}`}>
                <p className="card-label">
                  FORMULE {index + 1}
                </p>

                <h3>{formule.nom}</h3>

                {formule.arabe && (
                  <p className="wird-arabic" dir="rtl">
                    {formule.arabe}
                  </p>
                )}

                {formule.phonetique && (
                  <p
                    dir="ltr"
                    style={{
                      textAlign: 'left',
                      color: '#D6B66D',
                      lineHeight: '1.8',
                    }}
                  >
                    {formule.phonetique}
                  </p>
                )}

                <p>{formule.description}</p>

                {estAskar && (
                  <div className="mt-4">
                    <p className="card-label">
                      RÉPÉTITIONS FIXES
                    </p>

                    <h3 style={{ color: '#D6B66D' }}>
                      {repetitionsFixes} fois
                    </h3>

                    <p style={{ fontSize: '13px' }}>
                      Ce nombre est défini pour cette invocation
                      et ne peut pas être modifié.
                    </p>
                  </div>
                )}

                {!estAskar && (
                  <>
                    <p className="card-label mt-4">
                      TON OBJECTIF
                    </p>

                    <div className="objective-options">
                      {objectifsProposes.map((nombre) => (
                        <button
                          type="button"
                          key={nombre}
                          className={`objective-option ${
                            Number(objectifs[formule.id]) === nombre
                              ? 'selected'
                              : ''
                          }`}
                          onClick={() =>
                            changerObjectif(formule.id, String(nombre))
                          }
                        >
                          {nombre}
                          <small>répétitions</small>
                        </button>
                      ))}
                    </div>

                    <div className="custom-objective">
                      <label htmlFor={`objectif-${formule.id}`}>
                        Ou saisis ton propre objectif
                      </label>

                      <input
                        id={`objectif-${formule.id}`}
                        type="number"
                        min="1"
                        value={objectifs[formule.id] ?? ''}
                        onChange={(e) =>
                          changerObjectif(formule.id, e.target.value)
                        }
                        placeholder="Exemple : 250"
                      />
                    </div>
                  </>
                )}

                <div style={{ marginTop: '20px' }}>
                  <button
                    type="button"
                    onClick={() => basculerFavori(formule)}
                    disabled={!objectifValide}
                    style={{
                      background: 'transparent',
                      border: '1px solid #D6B66D',
                      borderRadius: '10px',
                      padding: '10px 16px',
                      color: '#D6B66D',
                      cursor: objectifValide ? 'pointer' : 'not-allowed',
                      opacity: objectifValide ? 1 : 0.5,
                      fontSize: '14px',
                    }}
                  >
                    {favoriActuel ? '♥ Retirer des favoris' : '♡ Ajouter aux favoris'}
                  </button>

                  <p style={{ fontSize: '12px', marginTop: '8px' }}>
                    {favoriActuel
                      ? `Enregistré avec ${objectifActuel} répétitions.`
                      : `Ton objectif sera enregistré : ${objectifActuel} répétitions.`}
                  </p>
                </div>
              </div>
            )
          })}
        </section>

        <button
          type="button"
          className="choose-button continue-button"
          onClick={continuer}
        >
          {estAskar
            ? 'Commencer mes Askar →'
            : 'Valider mon programme →'}
        </button>
      </main>
    </div>
  )
}

export default Objectif
