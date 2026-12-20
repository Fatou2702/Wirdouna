
import { Link, useNavigate } from 'react-router-dom'

function Accueil() {
  const navigate = useNavigate()

  const fonctionnalites = [
    {
      icon: '📿',
      titre: 'Mes wirds',
      description: 'Mes invocations',
      lien: '/wirds',
    },
    {
      icon: '📅',
      titre: 'Mon planning',
      description: 'Mon programme',
      lien: '/objectif',
    },
    {
      icon: '♡',
      titre: 'Mes favoris',
      description: 'Mes rappels préférés',
      lien: '/favoris',
    },
    {
      icon: '◷',
      titre: 'Historique',
      description: 'Mes séances accomplies',
      lien: '/historique',
    },
  ]

  return (
    <main style={styles.page}>

      {/* EN-TÊTE */}
      <header style={styles.header}>

        <button
          style={styles.backButton}
          onClick={() => navigate('/')}
          aria-label="Retour à la couverture"
        >
          ←
        </button>

        {/* Logo Wirdouna */}
        <div style={styles.brandFrame}>
          <span style={styles.frameOrnament}>✧</span>

          <div style={styles.brand}>
            <span style={styles.brandSymbol}>وِرْدُنَا</span>
            <h1 style={styles.brandName}>Wirdouna</h1>
            <p style={styles.brandSubtitle}>MON ESPACE DE RAPPEL</p>
          </div>

          <span style={styles.frameOrnament}>✧</span>
        </div>

        {/* Accès à l'espace personnel */}
        <button
          style={styles.profileButton}
          onClick={() => navigate('/espace-personnel')}
          aria-label="Mon espace personnel"
          title="Mon espace personnel"
        >
          ♙
        </button>
      </header>

      <div style={styles.content}>

        {/* CARTE DE PRÉSENTATION */}
        <section style={styles.goalCard}>
          <span style={styles.cardDecoration}>✧</span>

          <p style={styles.cardLabel}>
            TON RENDEZ-VOUS SPIRITUEL
          </p>

          <h3 style={styles.cardTitle}>
            Accorde-toi un instant de rappel.
          </h3>

          <p style={styles.cardText}>
            Prends quelques instants pour te rapprocher d Allah,
            à ton rythme et selon ton programme.
          </p>

          <div style={styles.cardFooter}>
            <span>بِسْمِ اللَّهِ</span>
            <span>✦</span>
          </div>
        </section>

        {/* FONCTIONNALITÉS */}
        <section style={styles.shortcutsSection}>
          <div style={styles.sectionHeading}>
            <div>
              <p style={styles.sectionLabel}>DÉCOUVRIR</p>
              <h3 style={styles.sectionTitle}>
                Ton espace personnel
              </h3>
            </div>

            <span style={styles.headingStar}>✧</span>
          </div>

          <div style={styles.cardsGrid}>
            {fonctionnalites.map((item, index) => {
              const contenu = (
                <>
                  <span style={styles.shortcutIcon}>
                    {item.icon}
                  </span>

                  <h4 style={styles.shortcutTitle}>
                    {item.titre}
                  </h4>

                  <p style={styles.shortcutDescription}>
                    {item.description}
                  </p>
                </>
              )

              return (
                <Link
                  to={item.lien}
                  style={styles.shortcutCard}
                  key={index}
                >
                  {contenu}
                </Link>
              )
            })}
          </div>
        </section>

        {/* CHOISIR UN WIRD */}
        <section style={styles.chooseSection}>
          <p style={styles.chooseLabel}>
            PRÊT POUR TON MOMENT DE RAPPEL ?
          </p>

          <Link to="/wirds" style={styles.chooseButton}>
            Choisir un wird
            <span style={styles.buttonArrow}>→</span>
          </Link>

          <p style={styles.bottomText}>
            Que ton rappel soit une source de paix pour ton cœur.
          </p>
        </section>

      </div>
    </main>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#0B1712',
    color: '#F0E7D2',
    paddingBottom: '35px',
    fontFamily: 'Georgia, serif',
  },

  header: {
    position: 'relative',
    padding: '20px 55px',
    minHeight: '145px',
    boxSizing: 'border-box',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(180deg, #123C2B, #0B1712)',
    borderBottom: '1px solid rgba(211,174,94,0.25)',
  },

  backButton: {
    position: 'absolute',
    left: '16px',
    top: '25px',
    width: '39px',
    height: '39px',
    borderRadius: '50%',
    border: '1px solid rgba(221,190,120,0.45)',
    background: 'rgba(255,255,255,0.04)',
    color: '#E3C477',
    fontSize: '25px',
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

  frameOrnament: {
    color: '#D6B66D',
    fontSize: '22px',
  },

  brand: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },

  brandSymbol: {
    fontSize: '30px',
    color: '#E3C477',
    marginBottom: '2px',
  },

  brandName: {
    fontSize: '25px',
    fontWeight: 'normal',
    letterSpacing: '3px',
    color: '#E3C477',
    margin: 0,
  },

  brandSubtitle: {
    fontSize: '8px',
    letterSpacing: '2px',
    color: '#BDA879',
    margin: '7px 0 0',
  },

  profileButton: {
    position: 'absolute',
    right: '16px',
    top: '25px',
    width: '39px',
    height: '39px',
    borderRadius: '50%',
    border: '1px solid rgba(221,190,120,0.4)',
    background: 'rgba(255,255,255,0.04)',
    color: '#E3C477',
    fontSize: '23px',
    cursor: 'pointer',
  },

  content: {
    width: 'min(100% - 36px, 650px)',
    margin: '0 auto',
  },

  goalCard: {
    position: 'relative',
    overflow: 'hidden',
    padding: '27px 24px',
    borderRadius: '18px',
    border: '1px solid rgba(214,182,109,0.45)',
    background: 'linear-gradient(135deg, #164A34, #10291F)',
    boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
  },

  cardDecoration: {
    position: 'absolute',
    right: '15px',
    top: '5px',
    fontSize: '75px',
    color: 'rgba(214,182,109,0.12)',
  },

  cardLabel: {
    fontSize: '10px',
    letterSpacing: '2px',
    color: '#D6B66D',
    margin: '0 0 15px',
  },

  cardTitle: {
    fontSize: '23px',
    lineHeight: 1.4,
    fontWeight: 'normal',
    color: '#F1E5C7',
    margin: '0 0 12px',
  },

  cardText: {
    fontSize: '14px',
    lineHeight: 1.8,
    color: '#D0D9CE',
    margin: 0,
    maxWidth: '450px',
  },

  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid rgba(214,182,109,0.25)',
    paddingTop: '13px',
    marginTop: '20px',
    color: '#D6B66D',
    fontSize: '15px',
  },

  shortcutsSection: {
    marginTop: '38px',
  },

  sectionHeading: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '18px',
  },

  sectionLabel: {
    fontSize: '10px',
    letterSpacing: '2px',
    color: '#D6B66D',
    margin: '0 0 7px',
  },

  sectionTitle: {
    fontSize: '23px',
    fontWeight: 'normal',
    color: '#F0E5C9',
    margin: 0,
  },

  headingStar: {
    color: '#D6B66D',
    fontSize: '30px',
  },

  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '13px',
  },

  shortcutCard: {
    minHeight: '135px',
    padding: '18px 15px',
    boxSizing: 'border-box',
    borderRadius: '15px',
    background: '#172720',
    border: '1px solid rgba(214,182,109,0.2)',
    textDecoration: 'none',
    color: 'inherit',
    display: 'block',
    cursor: 'pointer',
    transition: '0.2s',
  },

  shortcutIcon: {
    display: 'inline-flex',
    width: '39px',
    height: '39px',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '12px',
    background: 'rgba(214,182,109,0.1)',
    color: '#E0C477',
    fontSize: '22px',
  },

  shortcutTitle: {
    fontSize: '16px',
    color: '#E8D9B7',
    fontWeight: 'normal',
    margin: '13px 0 5px',
  },

  shortcutDescription: {
    fontSize: '12px',
    color: '#9EADA1',
    margin: 0,
  },

  chooseSection: {
    textAlign: 'center',
    marginTop: '38px',
  },

  chooseLabel: {
    fontSize: '10px',
    letterSpacing: '2px',
    color: '#D6B66D',
    marginBottom: '17px',
  },

  chooseButton: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
    boxSizing: 'border-box',
    padding: '17px 20px',
    borderRadius: '50px',
    textDecoration: 'none',
    color: '#14271C',
    fontSize: '18px',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #EBD18C, #C69A43)',
    boxShadow: '0 5px 20px rgba(198,154,67,0.15)',
  },

  buttonArrow: {
    fontSize: '23px',
  },

  bottomText: {
    fontSize: '12px',
    lineHeight: 1.6,
    color: '#A8B4A9',
    marginTop: '18px',
  },
}

export default Accueil
