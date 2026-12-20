
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Entete from '../components/Entete'

function Favoris() {
  const navigate = useNavigate()

  const [favoris, setFavoris] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('wirdouna-favoris') || '[]')
    } catch {
      return []
    }
  })

  function retirerFavori(cle) {
    const nouveauxFavoris = favoris.filter(
      (favori) => favori.cle !== cle
    )

    localStorage.setItem(
      'wirdouna-favoris',
      JSON.stringify(nouveauxFavoris)
    )

    setFavoris(nouveauxFavoris)
  }

  // Récupérer le nombre exact de répétitions enregistré.
  function obtenirObjectif(repetitions) {
    if (repetitions === null || repetitions === undefined) {
      return null
    }

    // Si le nombre est déjà enregistré sous forme numérique.
    if (typeof repetitions === 'number') {
      return Number.isInteger(repetitions) && repetitions > 0
        ? repetitions
        : null
    }

    // Si le nombre est enregistré sous forme de texte.
    const resultat = String(repetitions).match(/\d+/)

    if (!resultat) {
      return null
    }

    const nombre = Number.parseInt(resultat[0], 10)

    return nombre > 0 ? nombre : null
  }

  // Lancer directement le compteur avec le favori choisi.
  function faireCeWird(favori) {
    const objectif = obtenirObjectif(favori.repetitions)

    // Ne pas lancer le compteur si le nombre est absent.
    if (!objectif) {
      return
    }

    const estNomAllah =
      favori.categorie === 'Les 99 noms d’Allah' ||
      favori.categorie === "Les 99 noms d'Allah"

    const formule = {
      nom: favori.nom || 'Wird enregistré',
      arabe: favori.arabe || '',
      phonetique: favori.phonetique || '',
      traduction: favori.traduction || '',
      description: favori.description || '',
      objectif: objectif,
      type: estNomAllah ? 'nom-divin' : undefined,
    }

    navigate('/compteur', {
      state: {
        programme: [formule],
        categorie: {
          nom: favori.categorie || 'Favoris',
        },
        depuisFavoris: true,
      },
    })
  }

  return (
    <main style={styles.page}>
      <Entete retour="/espace-personnel" />

      <section style={styles.content}>
        <span style={styles.icon}>♡</span>

        <h1 style={styles.title}>Mes favoris</h1>

        <p style={styles.description}>
          Retrouve ici les invocations et formules que tu as enregistrées.
        </p>

        {favoris.length === 0 ? (
          <div style={styles.emptyCard}>
            <span style={styles.heart}>♡</span>

            <h2 style={styles.emptyCardTitle}>
              Aucun favori pour le moment
            </h2>

            <p style={styles.emptyCardText}>
              Dans une rubrique, appuie sur le cœur d'une formule pour
              l'ajouter ici.
            </p>
          </div>
        ) : (
          <div style={styles.list}>
            {favoris.map((favori) => {
              const objectif = obtenirObjectif(favori.repetitions)

              return (
                <article key={favori.cle} style={styles.card}>
                  <div style={styles.cardHeader}>
                    <div>
                      <p style={styles.category}>
                        {favori.sousCategorie
                          ? `${favori.categorie} · ${favori.sousCategorie}`
                          : favori.categorie}
                      </p>

                      <h2 style={styles.name}>
                        {favori.nom || 'Formule enregistrée'}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => retirerFavori(favori.cle)}
                      aria-label={`Retirer ${favori.nom} des favoris`}
                      title="Retirer des favoris"
                      style={styles.removeButton}
                    >
                      ♥
                    </button>
                  </div>

                  {favori.arabe && (
                    <p dir="rtl" style={styles.arabic}>
                      {favori.arabe}
                    </p>
                  )}

                  {favori.phonetique && (
                    <p dir="ltr" style={styles.phonetic}>
                      {favori.phonetique}
                    </p>
                  )}

                  {favori.traduction && (
                    <p style={styles.translation}>
                      {favori.traduction}
                    </p>
                  )}

                  {objectif ? (
                    <p style={styles.repetitions}>
                      À réciter : {objectif} fois
                    </p>
                  ) : (
                    <p style={styles.warning}>
                      Nombre de répétitions non défini
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => faireCeWird(favori)}
                    disabled={!objectif}
                    style={{
                      ...styles.startButton,
                      ...(objectif ? {} : styles.disabledButton),
                    }}
                  >
                    ▶ Faire ce wird
                  </button>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#0B1712',
    color: '#F2E8D0',
  },
  content: {
    width: 'min(92%, 760px)',
    margin: '35px auto',
    padding: '20px 0 45px',
    boxSizing: 'border-box',
    textAlign: 'center',
  },
  icon: {
    fontSize: '42px',
    color: '#D6B66D',
  },
  title: {
    color: '#E3C477',
    fontFamily: 'Georgia, serif',
    fontSize: '30px',
    margin: '10px 0',
  },
  description: {
    color: '#C4B99F',
    fontSize: '15px',
    lineHeight: '1.7',
  },
  emptyCard: {
    marginTop: '35px',
    padding: '35px 20px',
    border: '1px solid rgba(214,182,109,0.35)',
    borderRadius: '16px',
    background: '#123024',
  },
  heart: {
    fontSize: '42px',
    color: '#D6B66D',
  },
  emptyCardTitle: {
    color: '#E3C477',
    fontSize: '19px',
    marginTop: '15px',
  },
  emptyCardText: {
    color: '#C4B99F',
    fontSize: '14px',
    lineHeight: '1.7',
  },
  list: {
    display: 'grid',
    gap: '18px',
    marginTop: '30px',
    textAlign: 'left',
  },
  card: {
    padding: '22px',
    border: '1px solid rgba(214,182,109,0.35)',
    borderRadius: '16px',
    background: '#123024',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '12px',
  },
  category: {
    color: '#BDA879',
    fontSize: '11px',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    margin: '0 0 7px',
  },
  name: {
    color: '#E3C477',
    fontSize: '18px',
    margin: 0,
  },
  removeButton: {
    border: 'none',
    background: 'transparent',
    color: '#D6B66D',
    fontSize: '25px',
    cursor: 'pointer',
  },
  arabic: {
    color: '#F2E8D0',
    fontSize: '25px',
    lineHeight: '2',
    margin: '20px 0 10px',
    textAlign: 'right',
  },
  phonetic: {
    color: '#D6B66D',
    fontSize: '15px',
    lineHeight: '1.9',
    whiteSpace: 'pre-line',
    margin: '12px 0',
  },
  translation: {
    color: '#C4B99F',
    fontSize: '14px',
    lineHeight: '1.7',
    margin: '12px 0 0',
  },
  repetitions: {
    color: '#D6B66D',
    fontSize: '13px',
    margin: '12px 0 0',
  },
  warning: {
    color: '#E3A66D',
    fontSize: '13px',
    margin: '12px 0 0',
  },
  startButton: {
    display: 'block',
    width: '100%',
    marginTop: '20px',
    padding: '13px 18px',
    border: '1px solid #D6B66D',
    borderRadius: '10px',
    background: '#D6B66D',
    color: '#0B1712',
    fontSize: '14px',
    fontWeight: '700',
    cursor: 'pointer',
  },
  disabledButton: {
    opacity: 0.45,
    cursor: 'not-allowed',
  },
}

export default Favoris
