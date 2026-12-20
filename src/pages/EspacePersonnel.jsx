
import { Link, useNavigate } from 'react-router-dom'
import Entete from '../components/Entete'

function EspacePersonnel() {
  const navigate = useNavigate()

  const rubriques = [
    {
      icone: '♡',
      titre: 'Mes favoris',
      description: 'Retrouver mes invocations préférées',
      lien: '/favoris',
    },
    {
      icone: '◷',
      titre: 'Mon historique',
      description: 'Consulter mes activités et ma progression',
      lien: null,
    },
    {
      icone: '⚙',
      titre: 'Paramètres',
      description: 'Personnaliser mon application',
      lien: '/parametres',
    },
  ]

  return (
    <main style={styles.page}>

      {/* En-tête commun de Wirdouna */}
      <Entete retour="/accueil" />

      <div style={styles.content}>

        {/* Présentation */}
        <section style={styles.introduction}>
          <span style={styles.ornement}>✧</span>

          <p style={styles.label}>BIENVENUE DANS TON ESPACE</p>

          <h1 style={styles.title}>Mon espace personnel</h1>

          <p style={styles.description}>
            Un espace qui rassemble tes préférences et accompagne
            tes moments de rappel.
          </p>
        </section>

        {/* Profil */}
        <section style={styles.profileCard}>
          <div style={styles.avatar}>♙</div>

          <div style={styles.profileInfo}>
            <p style={styles.profileLabel}>MON PROFIL</p>
            <h2 style={styles.profileName}>Mon compte</h2>
            <p style={styles.profileDescription}>
              Personnalise ton espace personnel.
            </p>
          </div>

          <span style={styles.profileStar}>✧</span>
        </section>

        {/* Rubriques */}
        <section style={styles.section}>
          <p style={styles.sectionLabel}>MON ESPACE</p>
          <h2 style={styles.sectionTitle}>Mes rubriques</h2>

          <div style={styles.rubriques}>
            {rubriques.map((rubrique, index) => {
              const contenu = (
                <>
                  <div style={styles.rubriqueIcon}>
                    {rubrique.icone}
                  </div>

                  <div style={styles.rubriqueInfo}>
                    <h3 style={styles.rubriqueTitle}>
                      {rubrique.titre}
                    </h3>

                    <p style={styles.rubriqueDescription}>
                      {rubrique.description}
                    </p>
                  </div>

                  <span style={styles.arrow}>›</span>
                </>
              )

              return rubrique.lien ? (
                <Link
                  to={rubrique.lien}
                  key={index}
                  style={styles.rubriqueCard}
                >
                  {contenu}
                </Link>
              ) : (
                <div
                  key={index}
                  style={{
                    ...styles.rubriqueCard,
                    opacity: 0.55,
                    cursor: 'default',
                  }}
                >
                  {contenu}
                </div>
              )
            })}
          </div>
        </section>

        {/* Retour */}
        <button
          type="button"
          style={styles.returnButton}
          onClick={() => navigate('/accueil')}
        >
          ← Retour à l accueil
        </button>

      </div>
    </main>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#0B1712',
    color: '#F0E7D2',
    fontFamily: 'Georgia, serif',
    paddingBottom: '40px',
  },

  content: {
    width: 'min(100% - 36px, 650px)',
    margin: '0 auto',
  },

  introduction: {
    textAlign: 'center',
    padding: '35px 10px 28px',
  },

  ornement: {
    color: '#D6B66D',
    fontSize: '28px',
  },

  label: {
    color: '#D6B66D',
    fontSize: '10px',
    letterSpacing: '2px',
    marginTop: '12px',
  },

  title: {
    color: '#F0E5C9',
    fontSize: '30px',
    fontWeight: 'normal',
    margin: '12px 0',
  },

  description: {
    color: '#AEBBAF',
    fontSize: '14px',
    lineHeight: 1.8,
  },

  profileCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    padding: '22px 18px',
    borderRadius: '17px',
    border: '1px solid rgba(214,182,109,0.4)',
    background: 'linear-gradient(135deg, #164A34, #10291F)',
  },

  avatar: {
    width: '58px',
    height: '58px',
    flexShrink: 0,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(214,182,109,0.13)',
    border: '1px solid #B99143',
    color: '#E3C477',
    fontSize: '30px',
  },

  profileInfo: {
    flex: 1,
  },

  profileLabel: {
    color: '#D6B66D',
    fontSize: '9px',
    letterSpacing: '2px',
    margin: '0 0 7px',
  },

  profileName: {
    color: '#F0E5C9',
    fontSize: '20px',
    fontWeight: 'normal',
    margin: 0,
  },

  profileDescription: {
    color: '#B9C6B8',
    fontSize: '12px',
    margin: '7px 0 0',
  },

  profileStar: {
    color: '#D6B66D',
    fontSize: '23px',
  },

  section: {
    marginTop: '35px',
  },

  sectionLabel: {
    color: '#D6B66D',
    fontSize: '10px',
    letterSpacing: '2px',
    margin: '0 0 7px',
  },

  sectionTitle: {
    color: '#F0E5C9',
    fontSize: '23px',
    fontWeight: 'normal',
    margin: '0 0 18px',
  },

  rubriques: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },

  rubriqueCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    padding: '17px 15px',
    background: '#172720',
    border: '1px solid rgba(214,182,109,0.2)',
    borderRadius: '14px',
    textDecoration: 'none',
    color: 'inherit',
    boxSizing: 'border-box',
  },

  rubriqueIcon: {
    width: '43px',
    height: '43px',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '12px',
    background: 'rgba(214,182,109,0.1)',
    color: '#E3C477',
    fontSize: '25px',
  },

  rubriqueInfo: {
    flex: 1,
  },

  rubriqueTitle: {
    color: '#E8D9B7',
    fontSize: '16px',
    fontWeight: 'normal',
    margin: '0 0 6px',
  },

  rubriqueDescription: {
    color: '#9EADA1',
    fontSize: '12px',
    lineHeight: 1.5,
    margin: 0,
  },

  arrow: {
    color: '#D6B66D',
    fontSize: '27px',
  },

  returnButton: {
    display: 'block',
    margin: '30px auto 0',
    padding: '12px 22px',
    borderRadius: '30px',
    border: '1px solid rgba(214,182,109,0.4)',
    background: 'transparent',
    color: '#D6B66D',
    fontSize: '14px',
    cursor: 'pointer',
  },
}

export default EspacePersonnel
