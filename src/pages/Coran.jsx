 
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Entete from '../components/Entete'

// ======================================================
// PAGE PRINCIPALE DU CORAN
// ======================================================

function Coran() {
  const navigate = useNavigate()

  const [sourates, setSourates] = useState([])
  const [recherche, setRecherche] = useState('')
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')

  // ====================================================
  // CHARGEMENT DES 114 SOURATES
  // ====================================================

  async function chargerSourates() {
    try {
      setChargement(true)
      setErreur('')

      const reponse = await fetch(
        'https://api.alquran.cloud/v1/surah'
      )

      if (!reponse.ok) {
        throw new Error('Impossible de récupérer les sourates.')
      }

      const resultat = await reponse.json()

      if (resultat.code !== 200 || !resultat.data) {
        throw new Error('Les données reçues sont incorrectes.')
      }

      setSourates(resultat.data)

    } catch (error) {
      console.error('Erreur de chargement du Coran :', error)

      setErreur(
        'Impossible de charger la liste des sourates. Vérifie ta connexion Internet.'
      )

    } finally {
      setChargement(false)
    }
  }

  // Chargement automatique à l'ouverture.
  useEffect(() => {
    chargerSourates()
  }, [])

  // ====================================================
  // RECHERCHE DES SOURATES
  // ====================================================

  const souratesFiltrees = sourates.filter((sourate) => {
    const terme = recherche.toLowerCase().trim()

    return (
      sourate.englishName.toLowerCase().includes(terme) ||
      sourate.name.includes(terme) ||
      String(sourate.number).includes(terme)
    )
  })

  // ====================================================
  // OUVERTURE D'UNE SOURATE
  // ====================================================

  function ouvrirSourate(numero) {
    navigate(`/lecture-sourate/${numero}`)
  }

  // ====================================================
  // AFFICHAGE
  // ====================================================

  return (
    <main style={styles.page}>

      <Entete retour="/accueil" />

      <section style={styles.contenu}>

        {/* Présentation du Coran */}
        <div style={styles.introduction}>

          <h1 style={styles.titre}>
            Le Saint Coran
          </h1>

          <p style={styles.description}>
            Découvre les sourates du Saint Coran et prends le temps
            de les lire et de les méditer.
          </p>

        </div>

        {/* Nombre de sourates et de versets */}
        <div style={styles.resume}>

          <div>
            <strong style={styles.resumeNombre}>114</strong>
            <span style={styles.resumeTexte}>Sourates</span>
          </div>

          <div style={styles.separateur}></div>

          <div>
            <strong style={styles.resumeNombre}>6236</strong>
            <span style={styles.resumeTexte}>Versets</span>
          </div>

        </div>

        {/* Titre de la liste */}
        <div style={styles.titreListe}>

          <div>
            <h2 style={styles.titreSection}>
              Les sourates
            </h2>

            <p style={styles.nombreResultats}>
              {chargement
                ? 'Chargement...'
                : `${souratesFiltrees.length} sourate(s)`}
            </p>
          </div>

          <span style={styles.livre}>📖</span>

        </div>

        {/* Barre de recherche */}
        <div style={styles.recherche}>

          <span style={styles.iconeRecherche}>⌕</span>

          <input
            type="search"
            placeholder="Rechercher une sourate..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            style={styles.champRecherche}
          />

        </div>

        {/* Chargement */}
        {chargement && (
          <div style={styles.message}>
            <span style={styles.spinner}>✦</span>
            <p>Chargement des 114 sourates...</p>
          </div>
        )}

        {/* Erreur */}
        {!chargement && erreur && (
          <div style={styles.messageErreur}>

            <p>{erreur}</p>

            <button
              onClick={chargerSourates}
              style={styles.boutonReessayer}
            >
              Réessayer
            </button>

          </div>
        )}

        {/* Aucun résultat */}
        {!chargement && !erreur && souratesFiltrees.length === 0 && (
          <div style={styles.message}>
            Aucune sourate trouvée.
          </div>
        )}

        {/* Liste des sourates */}
        {!chargement && !erreur && (
          <div style={styles.liste}>

            {souratesFiltrees.map((sourate) => (

              <article
                key={sourate.number}
                style={styles.carte}
                onClick={() => ouvrirSourate(sourate.number)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    ouvrirSourate(sourate.number)
                  }
                }}
              >

                {/* Numéro */}
                <div style={styles.numero}>
                  {sourate.number}
                </div>

                {/* Informations */}
                <div style={styles.informations}>

                  <h3 style={styles.nomLatin}>
                    {sourate.englishName}
                  </h3>

                  <p style={styles.details}>
                    Sourate {sourate.number} · {sourate.numberOfAyahs} versets
                  </p>

                  <span style={styles.revelation}>
                    {sourate.revelationType === 'Meccan'
                      ? 'Mecquoise'
                      : 'Médinoise'}
                  </span>

                </div>

                {/* Nom arabe */}
                <div style={styles.arabe}>
                  {sourate.name}
                </div>

                {/* Flèche */}
                <span style={styles.fleche}>
                  ›
                </span>

              </article>

            ))}

          </div>
        )}

        {/* Message de fin */}
        <p style={styles.note}>
          Que cette lecture soit une source de paix et de bienfaits.
        </p>

      </section>

    </main>
  )
}

// ======================================================
// DESIGN DE LA PAGE CORAN
// ======================================================

const styles = {

  // Le fond reste transparent pour laisser apparaître
  // le fond vert lumineux général de Wirdouna.
  page: {
    minHeight: '100vh',
    background: 'transparent',
    color: '#F5F0E5',
    paddingBottom: '105px',
    position: 'relative',
  },

  contenu: {
    width: '100%',
    maxWidth: '750px',
    margin: '0 auto',
    padding: '4px 16px 25px',
    boxSizing: 'border-box',
  },

  // Présentation rapprochée de l'entête.
  introduction: {
    textAlign: 'center',
    padding: '5px 10px 20px',
  },

  titre: {
    color: '#E5C77E',
    fontSize: '30px',
    margin: '0 0 9px',
    fontFamily: 'serif',
    fontWeight: 'bold',
    textShadow: '0 0 18px rgba(214, 182, 109, 0.22)',
  },

  description: {
    color: '#D0DCCF',
    fontSize: '13px',
    lineHeight: '1.6',
    maxWidth: '420px',
    margin: '0 auto',
  },

  // Résumé des sourates et versets.
  resume: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    background: 'linear-gradient(135deg, rgba(19, 65, 43, 0.82), rgba(11, 38, 27, 0.88))',
    border: '1px solid rgba(214, 182, 109, 0.25)',
    borderRadius: '16px',
    padding: '16px',
    marginBottom: '25px',
    boxShadow: '0 5px 20px rgba(0, 0, 0, 0.12), inset 0 0 18px rgba(67, 133, 91, 0.08)',
    backdropFilter: 'blur(8px)',
  },

  resumeNombre: {
    display: 'block',
    color: '#E5C77E',
    fontSize: '23px',
    textAlign: 'center',
  },

  resumeTexte: {
    display: 'block',
    color: '#D0DCCF',
    fontSize: '12px',
    marginTop: '4px',
    textAlign: 'center',
  },

  separateur: {
    height: '38px',
    width: '1px',
    background: 'rgba(214, 182, 109, 0.28)',
  },

  // Titre de la liste.
  titreListe: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '14px',
  },

  titreSection: {
    fontSize: '21px',
    color: '#F5F0E5',
    margin: 0,
  },

  nombreResultats: {
    fontSize: '12px',
    color: '#B4CDB9',
    margin: '5px 0 0',
  },

  livre: {
    fontSize: '25px',
    filter: 'drop-shadow(0 0 5px rgba(214, 182, 109, 0.3))',
  },

  // Recherche.
  recherche: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: 'linear-gradient(135deg, rgba(23, 61, 42, 0.85), rgba(14, 42, 29, 0.88))',
    border: '1px solid rgba(214, 182, 109, 0.22)',
    borderRadius: '12px',
    padding: '0 14px',
    marginBottom: '17px',
    color: '#D6B66D',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.10)',
  },

  iconeRecherche: {
    fontSize: '23px',
    color: '#E5C77E',
  },

  champRecherche: {
    width: '100%',
    padding: '14px 0',
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: '#F5F0E5',
    fontSize: '14px',
  },

  // Liste.
  liste: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },

  // Cartes lumineuses des sourates.
  carte: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '14px 12px',
    background: 'linear-gradient(120deg, rgba(24, 67, 45, 0.91), rgba(13, 43, 29, 0.94))',
    border: '1px solid rgba(126, 164, 126, 0.22)',
    borderRadius: '13px',
    cursor: 'pointer',
    transition: 'background 0.2s, border-color 0.2s, transform 0.2s',
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.12)',
    backdropFilter: 'blur(7px)',
  },

  numero: {
    minWidth: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(145deg, rgba(214, 182, 109, 0.19), rgba(214, 182, 109, 0.07))',
    border: '1px solid rgba(214, 182, 109, 0.19)',
    color: '#E5C77E',
    borderRadius: '10px',
    fontSize: '13px',
    fontWeight: 'bold',
  },

  informations: {
    flex: 1,
    minWidth: 0,
  },

  nomLatin: {
    fontSize: '15px',
    color: '#F5F0E5',
    margin: '0 0 5px',
  },

  details: {
    fontSize: '11px',
    color: '#C0D0C3',
    margin: '0 0 5px',
  },

  revelation: {
    color: '#E5C77E',
    fontSize: '10px',
  },

  arabe: {
    color: '#E5C77E',
    fontSize: '21px',
    fontFamily: '"Amiri Quran", serif',
    direction: 'rtl',
    textAlign: 'right',
    whiteSpace: 'nowrap',
  },

  fleche: {
    color: '#D6B66D',
    fontSize: '25px',
    marginLeft: '2px',
  },

  // Messages.
  message: {
    textAlign: 'center',
    padding: '35px 15px',
    color: '#D0DCCF',
    fontSize: '14px',
  },

  spinner: {
    display: 'block',
    color: '#E5C77E',
    fontSize: '30px',
    animation: 'none',
  },

  messageErreur: {
    textAlign: 'center',
    padding: '25px 15px',
    color: '#E6B5A8',
    background: 'rgba(65, 35, 29, 0.75)',
    border: '1px solid rgba(230, 181, 168, 0.2)',
    borderRadius: '12px',
  },

  boutonReessayer: {
    padding: '10px 20px',
    border: '1px solid #D6B66D',
    borderRadius: '8px',
    background: 'rgba(214, 182, 109, 0.08)',
    color: '#E5C77E',
    cursor: 'pointer',
  },

  note: {
    textAlign: 'center',
    color: '#B4CDB9',
    fontSize: '12px',
    fontStyle: 'italic',
    marginTop: '25px',
  },

}

export default Coran
