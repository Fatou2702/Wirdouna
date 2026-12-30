
import { NavLink } from 'react-router-dom'

// ======================================================
// LIENS DE LA NAVIGATION PRINCIPALE
// ======================================================

const liens = [
  {
    chemin: '/accueil',
    icone: '⌂',
    nom: 'Accueil',
  },
  {
    chemin: '/wirds',
    icone: '📿',
    nom: 'Wirds',
  },
  {
    chemin: '/coran',
    icone: '☪',
    nom: 'Coran',
  },
  {
    chemin: '/parametres',
    icone: '⚙',
    nom: 'Paramètres',
  },
]

// ======================================================
// BARRE DE NAVIGATION BASSE
// ======================================================

function NavigationBas() {
  return (
    <nav
      aria-label="Navigation principale"
      style={styles.navigation}
    >

      {liens.map((lien) => (
        <NavLink
          key={lien.chemin}
          to={lien.chemin}
          end

          // Le style change automatiquement
          // selon la page actuellement sélectionnée.
          style={({ isActive }) => ({
            ...styles.item,
            color: isActive ? '#F4D47C' : '#A9B9A8',
            background: isActive
              ? 'rgba(214,182,109,0.09)'
              : 'transparent',
          })}

          className="navigation-bas-item"
        >
          {({ isActive }) => (
            <>
              {/* Icône de navigation. */}
              <span
                style={{
                  ...styles.icone,
                  color: isActive ? '#F4D47C' : '#A9B9A8',
                  textShadow: isActive
                    ? '0 0 12px rgba(244,212,124,0.65)'
                    : 'none',
                  transform: isActive
                    ? 'translateY(-2px) scale(1.08)'
                    : 'translateY(0)',
                }}
                aria-hidden="true"
              >
                {lien.icone}
              </span>

              {/* Nom de la page. */}
              <span
                style={{
                  ...styles.nom,
                  color: isActive ? '#F4D47C' : '#A9B9A8',
                  fontWeight: isActive ? '600' : '400',
                }}
              >
                {lien.nom}
              </span>

              {/* Petit indicateur doré de la page active. */}
              {isActive && (
                <span style={styles.indicateur} />
              )}
            </>
          )}
        </NavLink>
      ))}

    </nav>
  )
}

// ======================================================
// STYLES DE LA NAVIGATION
// ======================================================

const styles = {

  navigation: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    width: '100%',
    minHeight: '64px',

    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',

    boxSizing: 'border-box',
    padding: '6px 8px',

    // Même univers vert et doré que l'en-tête.
    background: `
      linear-gradient(
        180deg,
        rgba(9, 39, 25, 0.94),
        rgba(3, 22, 14, 0.98)
      )
    `,

    borderTop: '1px solid rgba(214,182,109,0.30)',

    boxShadow: `
      0 -5px 25px rgba(0,0,0,0.18),
      0 -1px 12px rgba(214,182,109,0.06)
    `,

    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',

    zIndex: 1000,
  },

  item: {
    position: 'relative',
    flex: 1,
    minWidth: 0,
    minHeight: '50px',

    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '3px',

    padding: '5px 2px',
    borderRadius: '12px',

    textDecoration: 'none',
    transition: 'all 0.2s ease',
    WebkitTapHighlightColor: 'transparent',
  },

  icone: {
    fontSize: '21px',
    lineHeight: '1.2',
    transition: 'all 0.2s ease',
  },

  nom: {
    fontSize: '10px',
    lineHeight: '1.2',
    textAlign: 'center',
    whiteSpace: 'nowrap',
    transition: 'color 0.2s ease',
  },

  indicateur: {
    position: 'absolute',
    bottom: '-3px',
    width: '18px',
    height: '2px',
    borderRadius: '5px',
    background: '#D6B66D',
    boxShadow: '0 0 8px rgba(214,182,109,0.7)',
  },
}

export default NavigationBas
