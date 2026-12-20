
import { Link } from 'react-router-dom'

function Couverture() {
  return (
    <main style={styles.page}>

      {/* Motifs décoratifs en arrière-plan */}
      <div style={styles.pattern}></div>

      {/* Grande arche centrale */}
      <div style={styles.arch}>
        <div style={styles.innerArch}>

          {/* Croissant */}
          <div style={styles.crescent}>☾</div>

          {/* Ornement */}
          <div style={styles.ornament}>
            <span>✦</span>
          </div>

          {/* Nom de l'application */}
          <section style={styles.brand}>
            <h1 style={styles.arabic}>وِرْدُنَا</h1>
            <h2 style={styles.name}>Wirdouna</h2>
          </section>

          <div style={styles.separator}>
            <span>◇</span>
          </div>

          {/* Phrase d'accueil */}
          <p style={styles.slogan}>
            Un instant de rappel,
            <br />
            une paix pour le cœur.
          </p>

        </div>
      </div>

      {/* Silhouette décorative de mosquée */}
      <div style={styles.mosque}>
        <svg
          viewBox="0 0 400 120"
          width="100%"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120 V85 Q35 85 45 45 Q55 85 90 85
            V65 Q110 65 120 25 Q130 65 150 65
            V55 Q200 -20 250 55
            V65 Q270 65 280 25 Q290 65 310 65
            V85 Q345 85 355 45 Q365 85 400 85
            V120 Z"
            fill="#071D15"
          />
        </svg>
      </div>

      {/* Bouton de navigation */}
      <div style={styles.bottom}>
        <Link to="/accueil" style={styles.startButton}>
          Commencer
          <span style={{ marginLeft: 12 }}>→</span>
        </Link>

        <p style={styles.footer}>
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
      </div>

    </main>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background:
      'radial-gradient(ellipse at center, #12452F 0%, #08291C 48%, #03140D 100%)',
    color: '#E8D5A0',
    fontFamily: 'Georgia, serif',
    padding: '35px 20px 25px',
    boxSizing: 'border-box',
  },

  pattern: {
    position: 'absolute',
    inset: 0,
    opacity: 0.13,
    pointerEvents: 'none',
    backgroundImage:
      'repeating-linear-gradient(45deg, transparent 0px, transparent 25px, #C8A45D 26px, transparent 27px), repeating-linear-gradient(-45deg, transparent 0px, transparent 25px, #C8A45D 26px, transparent 27px)',
    maskImage:
      'linear-gradient(to bottom, black, transparent 45%, transparent 65%, black)',
  },

  arch: {
    position: 'relative',
    zIndex: 1,
    width: 'min(100%, 520px)',
    minHeight: '570px',
    border: '2px solid #B99143',
    borderRadius: '230px 230px 12px 12px',
    padding: '75px 20px 100px',
    boxSizing: 'border-box',
    boxShadow:
      '0 0 25px rgba(208, 167, 81, 0.13), inset 0 0 25px rgba(208, 167, 81, 0.08)',
    display: 'flex',
    justifyContent: 'center',
    textAlign: 'center',
  },

  innerArch: {
    width: '100%',
    border: '1px solid rgba(208, 167, 81, 0.35)',
    borderRadius: '210px 210px 8px 8px',
    padding: '30px 10px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },

  crescent: {
    fontSize: '55px',
    color: '#E7C36E',
    marginBottom: '20px',
    textShadow: '0 0 20px rgba(231, 195, 110, 0.5)',
  },

  ornament: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    color: '#D9B45F',
    fontSize: '35px',
    marginBottom: '30px',
  },

  brand: {
    marginBottom: '20px',
  },

  arabic: {
    fontSize: 'clamp(48px, 12vw, 72px)',
    fontWeight: 'normal',
    color: '#E9C36E',
    margin: '0 0 10px',
    textShadow: '0 3px 15px rgba(220, 177, 89, 0.25)',
  },

  name: {
    fontSize: 'clamp(35px, 9vw, 52px)',
    fontWeight: 'normal',
    letterSpacing: '2px',
    color: '#D8B45F',
    margin: 0,
  },

  separator: {
    width: '80%',
    borderTop: '1px solid #B99143',
    margin: '20px 0',
    position: 'relative',
    color: '#E5C16C',
    fontSize: '22px',
  },

  slogan: {
    fontSize: 'clamp(18px, 4vw, 23px)',
    lineHeight: 1.6,
    color: '#F1E5C7',
    margin: '12px 0',
  },

  mosque: {
    position: 'absolute',
    bottom: '100px',
    width: '100%',
    height: '115px',
    opacity: 0.95,
    pointerEvents: 'none',
  },

  bottom: {
    position: 'absolute',
    zIndex: 3,
    bottom: '25px',
    width: 'min(85%, 420px)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },

  startButton: {
    width: '100%',
    padding: '17px 20px',
    boxSizing: 'border-box',
    borderRadius: '50px',
    textAlign: 'center',
    textDecoration: 'none',
    background: 'linear-gradient(135deg, #EBD18C, #C69A43)',
    color: '#123323',
    fontSize: '23px',
    fontWeight: 'bold',
    boxShadow: '0 5px 25px rgba(218, 176, 88, 0.25)',
  },

  footer: {
    fontSize: '14px',
    color: '#D6BD83',
    marginTop: '13px',
  },
}

export default Couverture
