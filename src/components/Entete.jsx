
import { Link } from 'react-router-dom'

function Entete({ retour = '/accueil', onBack }) {
  return (
    <header style={styles.header}>

      {/* Flèche de retour */}
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          style={styles.backButton}
          aria-label="Retour"
        >
          ←
        </button>
      ) : (
        <Link to={retour} style={styles.backButton} aria-label="Retour">
          ←
        </Link>
      )}

      {/* Cadran horizontal du logo */}
      <div style={styles.brandFrame}>
        <span style={styles.ornament}>✧</span>

        <div style={styles.brand}>
          <span style={styles.arabic}>وِرْدُنَا</span>
          <span style={styles.name}>Wirdouna</span>
          <span style={styles.subtitle}>MON ESPACE DE RAPPEL</span>
        </div>

        <span style={styles.ornament}>✧</span>
      </div>

      {/* Bouton de notifications */}
      <button
        type="button"
        style={styles.notification}
        aria-label="Notifications"
        title="Notifications"
      >
        ♧
      </button>

    </header>
  )
}

const styles = {
  header: {
    position: 'relative',
    minHeight: '145px',
    padding: '20px 55px',
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(180deg, #123C2B, #0B1712)',
    borderBottom: '1px solid rgba(211,174,94,0.25)',
  },

  backButton: {
    position: 'absolute',
    left: '16px',
    top: '25px',
    width: '39px',
    height: '39px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    border: '1px solid rgba(221,190,120,0.45)',
    background: 'rgba(255,255,255,0.04)',
    color: '#E3C477',
    fontSize: '25px',
    textDecoration: 'none',
    cursor: 'pointer',
  },

  brandFrame: {
    width: 'min(100%, 310px)',
    minHeight: '105px',
    boxSizing: 'border-box',
    border: '1px solid #B99143',
    outline: '1px solid rgba(185,145,67,0.25)',
    outlineOffset: '4px',
    borderRadius: '12px',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: '12px 8px',
    background: 'rgba(8,34,23,0.65)',
    boxShadow: '0 0 20px rgba(214,182,109,0.08)',
  },

  ornament: {
    color: '#D6B66D',
    fontSize: '22px',
  },

  brand: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },

  arabic: {
    fontSize: '30px',
    color: '#E3C477',
  },

  name: {
    fontSize: '25px',
    fontFamily: 'Georgia, serif',
    letterSpacing: '3px',
    color: '#E3C477',
  },

  subtitle: {
    fontSize: '8px',
    letterSpacing: '2px',
    color: '#BDA879',
    marginTop: '7px',
  },

  notification: {
    position: 'absolute',
    right: '16px',
    top: '25px',
    width: '39px',
    height: '39px',
    borderRadius: '50%',
    border: '1px solid rgba(221,190,120,0.4)',
    background: 'rgba(255,255,255,0.04)',
    color: '#E3C477',
    fontSize: '22px',
    cursor: 'pointer',
  },
}

export default Entete
