
import { useEffect, useState } from 'react'

// useNavigate permet de changer de page après un clic.
import { useNavigate } from 'react-router-dom'

import Entete from '../components/Entete'


// ======================================================
// 1. COMPOSANT PRINCIPAL DE LA PAGE CORAN
// ======================================================

function Coran() {

  // Fonction permettant de naviguer entre les pages.
  const navigate = useNavigate()

  // Liste des sourates récupérées depuis l'API.
  const [sourates, setSourates] = useState([])

  // Texte saisi dans la barre de recherche.
  const [recherche, setRecherche] = useState('')

  // Indique si les sourates sont en cours de chargement.
  const [chargement, setChargement] = useState(true)

  // Message affiché si une erreur survient.
  const [erreur, setErreur] = useState('')


  // ====================================================
  // 2. CHARGER LES 114 SOURATES
  // ====================================================

  async function chargerSourates() {

    try {

      // On active le chargement.
      setChargement(true)

      // On efface une ancienne erreur.
      setErreur('')

      // Appel de l'API pour récupérer les sourates.
      const reponse = await fetch(
        'https://api.alquran.cloud/v1/surah'
      )

      // Vérification de la réponse.
      if (!reponse.ok) {
        throw new Error('Impossible de récupérer les sourates.')
      }

      // Conversion des données reçues en JSON.
      const resultat = await reponse.json()

      // Vérification des données.
      if (resultat.code !== 200 || !resultat.data) {
        throw new Error('Les données reçues sont incorrectes.')
      }

      // Enregistrement des sourates dans React.
      setSourates(resultat.data)

    } catch (error) {

      console.error(
        'Erreur de chargement du Coran :',
        error
      )

      setErreur(
        'Impossible de charger la liste des sourates. Vérifie ta connexion Internet.'
      )

    } finally {

      // Arrêt du chargement.
      setChargement(false)

    }
  }


  // ====================================================
  // 3. CHARGEMENT AUTOMATIQUE À L'OUVERTURE
  // ====================================================

  useEffect(() => {

    // On charge les sourates dès l'ouverture de la page.
    chargerSourates()

  }, [])


  // ====================================================
  // 4. RECHERCHE DES SOURATES
  // ====================================================

  // On filtre les sourates selon le texte recherché.
  const souratesFiltrees = sourates.filter((sourate) => {

    // On récupère la recherche en minuscules.
    const terme = recherche.toLowerCase().trim()

    // On vérifie le nom anglais, le nom arabe
    // ou le numéro de la sourate.
    return (
      sourate.englishName.toLowerCase().includes(terme) ||
      sourate.name.includes(terme) ||
      String(sourate.number).includes(terme)
    )
  })


  // ====================================================
  // 5. OUVRIR UNE SOURATE
  // ====================================================

  function ouvrirSourate(numero) {

    // On ouvre la page de lecture avec le numéro choisi.
    // Exemple : le numéro 1 ouvre /lecture-sourate/1.
    navigate(`/lecture-sourate/${numero}`)

  }


  // ====================================================
  // 6. AFFICHAGE DE LA PAGE
  // ====================================================

  return (

    <main style={styles.page}>

      {/* En-tête de Wirdouna */}
      <Entete retour="/accueil" />

      <section style={styles.contenu}>

        {/* Présentation de la partie Coran */}
        <div style={styles.introduction}>

          <span style={styles.symbole}>☪</span>

          <p style={styles.sousTitre}>
            UN MOMENT AVEC LA PAROLE D'ALLAH
          </p>

          <h1 style={styles.titre}>
            Le Saint Coran
          </h1>

          <p style={styles.description}>
            Découvre les sourates du Saint Coran et prends le temps
            de les lire et de les méditer.
          </p>

        </div>


        {/* Résumé du nombre de sourates et de versets */}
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


        {/* Titre de la liste des sourates */}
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

          <span>⌕</span>

          <input
            type="search"
            placeholder="Rechercher une sourate..."
            value={recherche}

            // Mise à jour de la recherche à chaque saisie.
            onChange={(e) => setRecherche(e.target.value)}

            style={styles.champRecherche}
          />

        </div>


        {/* Message pendant le chargement */}
        {chargement && (

          <div style={styles.message}>
            <span style={styles.spinner}>☪</span>
            <p>Chargement des 114 sourates...</p>
          </div>

        )}


        {/* Message en cas d'erreur */}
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


        {/* Message si aucune sourate ne correspond */}
        {!chargement && !erreur && souratesFiltrees.length === 0 && (

          <div style={styles.message}>
            Aucune sourate trouvée.
          </div>

        )}


        {/* =================================================
            7. AFFICHAGE DES CARTES CLIQUABLES
        ================================================== */}

        {!chargement && !erreur && (

          <div style={styles.liste}>

            {souratesFiltrees.map((sourate) => (

              // Chaque carte représente une sourate.
              <article

                key={sourate.number}

                style={styles.carte}

                // Au clic, on ouvre la page de lecture.
                onClick={() => ouvrirSourate(sourate.number)}

                // Rend la carte utilisable au clavier.
                role="button"
                tabIndex={0}

                // Permet d'ouvrir la sourate avec la touche Entrée.
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    ouvrirSourate(sourate.number)
                  }
                }}

              >

                {/* Numéro de la sourate */}
                <div style={styles.numero}>
                  {sourate.number}
                </div>


                {/* Informations sur la sourate */}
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


                {/* Nom de la sourate en arabe */}
                <div style={styles.arabe}>
                  {sourate.name}
                </div>


                {/* Flèche indiquant que la carte est cliquable */}
                <span style={styles.fleche}>
                  ›
                </span>

              </article>

            ))}

          </div>

        )}


        {/* Message en bas de page */}
        <p style={styles.note}>
          Que cette lecture soit une source de paix et de bienfaits.
        </p>

      </section>

    </main>
  )
}


// ======================================================
// 8. STYLES DE LA PAGE CORAN
// ======================================================

const styles = {

  page: {
    minHeight: '100vh',
    background: '#0B1712',
    color: '#F5F0E5',
    paddingBottom: '105px',
  },

  contenu: {
    maxWidth: '750px',
    margin: '0 auto',
    padding: '20px 16px',
  },

  introduction: {
    textAlign: 'center',
    padding: '25px 10px',
  },

  symbole: {
    display: 'block',
    fontSize: '38px',
    color: '#D6B66D',
    marginBottom: '12px',
  },

  sousTitre: {
    color: '#D6B66D',
    fontSize: '10px',
    letterSpacing: '2px',
    fontWeight: 'bold',
  },

  titre: {
    color: '#E5C77E',
    fontSize: '30px',
    margin: '12px 0',
    fontFamily: 'serif',
  },

  description: {
    color: '#B8C4BA',
    fontSize: '14px',
    lineHeight: '1.7',
    maxWidth: '420px',
    margin: 'auto',
  },

  resume: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    background: '#12251C',
    border: '1px solid #294534',
    borderRadius: '16px',
    padding: '17px',
    marginBottom: '30px',
  },

  resumeNombre: {
    display: 'block',
    color: '#E5C77E',
    fontSize: '23px',
    textAlign: 'center',
  },

  resumeTexte: {
    display: 'block',
    color: '#B8C4BA',
    fontSize: '12px',
    marginTop: '4px',
  },

  separateur: {
    height: '38px',
    width: '1px',
    background: '#49604D',
  },

  titreListe: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
  },

  titreSection: {
    fontSize: '21px',
    color: '#F5F0E5',
    margin: 0,
  },

  nombreResultats: {
    fontSize: '12px',
    color: '#91A497',
    margin: '5px 0 0',
  },

  livre: {
    fontSize: '25px',
  },

  recherche: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: '#14251C',
    border: '1px solid #35513D',
    borderRadius: '12px',
    padding: '0 14px',
    marginBottom: '18px',
    color: '#D6B66D',
    fontSize: '23px',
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

  liste: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },

  // Carte de sourate : elle réagit au clic.
  carte: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '15px 12px',
    background: '#12251C',
    border: '1px solid #294534',
    borderRadius: '13px',
    cursor: 'pointer',
    transition: 'background 0.2s, border-color 0.2s',
  },

  numero: {
    minWidth: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#203B2B',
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
    color: '#A8B9AC',
    margin: '0 0 5px',
  },

  revelation: {
    color: '#D6B66D',
    fontSize: '10px',
  },

  arabe: {
    color: '#E5C77E',
    fontSize: '23px',
    fontFamily: 'serif',
    direction: 'rtl',
    textAlign: 'right',
  },

  // Petite flèche à droite de la carte.
  fleche: {
    color: '#D6B66D',
    fontSize: '25px',
    marginLeft: '2px',
  },

  message: {
    textAlign: 'center',
    padding: '35px 15px',
    color: '#B8C4BA',
    fontSize: '14px',
  },

  spinner: {
    display: 'block',
    color: '#D6B66D',
    fontSize: '30px',
  },

  messageErreur: {
    textAlign: 'center',
    padding: '25px 15px',
    color: '#E6B5A8',
    background: '#281D19',
    borderRadius: '12px',
  },

  boutonReessayer: {
    padding: '10px 20px',
    border: '1px solid #D6B66D',
    borderRadius: '8px',
    background: 'transparent',
    color: '#E5C77E',
    cursor: 'pointer',
  },

  note: {
    textAlign: 'center',
    color: '#91A497',
    fontSize: '12px',
    fontStyle: 'italic',
    marginTop: '30px',
  },

}


// ======================================================
// 9. EXPORTATION DU COMPOSANT
// ======================================================

export default Coran
