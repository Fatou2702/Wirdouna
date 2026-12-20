
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Entete from '../components/Entete'

function ChoixWird() {
  const [selection, setSelection] = useState(null)
  const navigate = useNavigate()

  const categories = [
    {
      id: 1,
      nom: 'Istighfar',
      description: 'Les formules de demande de pardon',
      symbole: '✦',
      nombre: '01',
    },
    {
      id: 2,
      nom: 'Dhikr et invocations',
      description: 'Les rappels et les invocations',
      symbole: '◇',
      nombre: '02',
    },
    {
      id: 3,
      nom: 'Salatoul Nabi',
      description: 'Les prières sur le Prophète ﷺ',
      symbole: '☾',
      nombre: '03',
    },
    {
      id: 4,
      nom: 'Les 99 noms d’Allah',
      description: 'Découvrir et sélectionner les beaux noms',
      symbole: '✧',
      nombre: '04',
    },
    {
      id: 5,
      nom: 'Askar',
      description: 'Les rappels et invocations du quotidien',
      symbole: '❋',
      nombre: '05',
    },
  ]

  function continuer() {
    if (selection) {
      navigate('/categorie', {
        state: { categorie: selection },
      })
    }
  }

  return (
    <div style={styles.page}>

      {/* En-tête commun Wirdouna */}
      <Entete retour="/accueil" />

      <main style={styles.content}>

        {/* Présentation */}
        <section style={styles.greeting}>
          <p style={styles.label}>TA BIBLIOTHÈQUE SPIRITUELLE</p>

          <h1 style={styles.title}>Choisis ton wird</h1>

          <p style={styles.description}>
            Sélectionne le rappel que tu souhaites réciter.
          </p>

          <span style={styles.star}>✦</span>
        </section>

        {/* Liste des catégories */}
        <section style={styles.wirdList}>
          {categories.map((categorie) => (
            <button
              key={categorie.id}
              type="button"
              style={{
                ...styles.wirdCard,
                ...(selection?.id === categorie.id
                  ? styles.selectedCard
                  : {}),
              }}
              onClick={() => setSelection(categorie)}
            >
              <span style={styles.wirdSymbol}>
                {categorie.symbole}
              </span>

              <span style={styles.wirdInformation}>
                <span style={styles.categoryNumber}>
                  RUBRIQUE {categorie.nombre}
                </span>

                <span style={styles.wirdName}>
                  {categorie.nom}
                </span>

                <span style={styles.wirdDescription}>
                  {categorie.description}
                </span>
              </span>

              <span style={styles.wirdCheck}>
                {selection?.id === categorie.id ? '✓' : '○'}
              </span>
            </button>
          ))}
        </section>

        {/* Continuer */}
        <button
          type="button"
          style={{
            ...styles.continueButton,
            ...(selection ? {} : styles.disabledButton),
          }}
          disabled={!selection}
          onClick={continuer}
        >
          Continuer vers l’objectif
          <span>→</span>
        </button>

      </main>
    </div>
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

  greeting: {
    textAlign: 'center',
    padding: '38px 10px 25px',
  },

  label: {
    color: '#D6B66D',
    fontSize: '10px',
    letterSpacing: '2.5px',
    marginBottom: '15px',
  },

  title: {
    color: '#F0E5C9',
    fontSize: 'clamp(27px, 6vw, 35px)',
    fontWeight: 'normal',
    margin: 0,
  },

  description: {
    color: '#B9C6B8',
    fontSize: '14px',
    lineHeight: 1.7,
    marginTop: '13px',
  },

  star: {
    display: 'block',
    color: '#D6B66D',
    fontSize: '23px',
    marginTop: '12px',
  },

  wirdList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '13px',
  },

  wirdCard: {
    width: '100%',
    minHeight: '105px',
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    textAlign: 'left',
    padding: '17px 15px',
    boxSizing: 'border-box',
    borderRadius: '15px',
    border: '1px solid rgba(214,182,109,0.23)',
    background: '#172720',
    color: '#F0E5C9',
    cursor: 'pointer',
    fontFamily: 'Georgia, serif',
    transition: 'background 0.2s',
  },

  selectedCard: {
    background: '#204332',
    border: '1px solid #D6B66D',
    boxShadow: '0 0 15px rgba(214,182,109,0.12)',
  },

  wirdSymbol: {
    width: '43px',
    height: '43px',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '12px',
    background: 'rgba(214,182,109,0.1)',
    color: '#E0C477',
    fontSize: '24px',
  },

  wirdInformation: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    gap: '5px',
  },

  categoryNumber: {
    color: '#D6B66D',
    fontSize: '9px',
    letterSpacing: '1.5px',
  },

  wirdName: {
    color: '#F0E5C9',
    fontSize: '17px',
  },

  wirdDescription: {
    color: '#A8B4A9',
    fontSize: '12px',
    lineHeight: 1.5,
  },

  wirdCheck: {
    color: '#D6B66D',
    fontSize: '23px',
    paddingLeft: '5px',
  },

  continueButton: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    marginTop: '28px',
    padding: '17px',
    border: 'none',
    borderRadius: '50px',
    background: 'linear-gradient(135deg, #EBD18C, #C69A43)',
    color: '#14271C',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },

  disabledButton: {
    opacity: 0.4,
    cursor: 'not-allowed',
  },
}

export default ChoixWird
