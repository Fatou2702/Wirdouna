
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
  activerNotifications as activerNotificationsFirebase,
  configurerLocalisationAutomatique,
  configurerLocalisationParVille
} from '../notifications'

// Clé utilisée pour savoir si l'invitation aux notifications a déjà été vue.
const CLE_INVITATION_NOTIFICATIONS = 'wirdouna-invitation-notifications-v2'

function Accueil() {
  const navigate = useNavigate()

  // États de la fenêtre de configuration des notifications.
  const [afficherInvitation, setAfficherInvitation] = useState(false)
  const [activationEnCours, setActivationEnCours] = useState(false)
  const [messageNotification, setMessageNotification] = useState('')
  const [demanderVille, setDemanderVille] = useState(false)
  const [ville, setVille] = useState('')
  const [pays, setPays] = useState('Sénégal')

  // Vérifier si l'invitation a déjà été affichée.
  useEffect(() => {
    const invitationDejaVue =
      localStorage.getItem(CLE_INVITATION_NOTIFICATIONS) === 'oui'

    if (!invitationDejaVue) {
      setAfficherInvitation(true)
    }
  }, [])

  // Fermer l'invitation.
  function fermerInvitation() {
    localStorage.setItem(CLE_INVITATION_NOTIFICATIONS, 'oui')
    setAfficherInvitation(false)
  }

  // ======================================================
  // ACTIVER LES NOTIFICATIONS ET CONFIGURER LA LOCALISATION
  // ======================================================

  async function activerMesRappels() {
    setActivationEnCours(true)
    setMessageNotification('')
    setDemanderVille(false)

    try {
      // Étape 1 : activer les notifications Firebase.
      const resultatNotifications =
        await activerNotificationsFirebase()

      if (!resultatNotifications.success) {
        setMessageNotification(resultatNotifications.message)
        return
      }

      // Étape 2 : récupérer automatiquement la localisation.
      setMessageNotification(
        'Notifications activées. Recherche de ta localisation...'
      )

      const resultatLocalisation =
        await configurerLocalisationAutomatique()

      if (resultatLocalisation.success) {
        localStorage.setItem(
          CLE_INVITATION_NOTIFICATIONS,
          'oui'
        )

        setMessageNotification(
          'Tout est prêt ! Tes notifications et tes horaires de prière sont configurés.'
        )

        setAfficherInvitation(false)
      } else {
        // Si le GPS ne fonctionne pas, proposer la saisie de la ville.
        setMessageNotification(
          'Les notifications sont activées, mais la localisation automatique n’a pas abouti. Tu peux saisir ta ville.'
        )

        setDemanderVille(true)
      }
    } catch (error) {
      console.error('Erreur pendant la configuration :', error)

      setMessageNotification(
        'Une erreur est survenue pendant la configuration. Tu peux réessayer.'
      )
    } finally {
      setActivationEnCours(false)
    }
  }

  // ======================================================
  // CONFIGURER MANUELLEMENT LA VILLE
  // ======================================================

  async function enregistrerVille(e) {
    e.preventDefault()

    setActivationEnCours(true)
    setMessageNotification('Recherche des horaires de prière...')

    try {
      const resultat = await configurerLocalisationParVille(
        ville,
        pays
      )

      if (resultat.success) {
        localStorage.setItem(
          CLE_INVITATION_NOTIFICATIONS,
          'oui'
        )

        setMessageNotification(
          'Configuration terminée ! Tes notifications et tes horaires sont prêts.'
        )

        setDemanderVille(false)
        setAfficherInvitation(false)
      } else {
        setMessageNotification(resultat.message)
      }
    } catch (error) {
      console.error('Erreur de configuration de la ville :', error)

      setMessageNotification(
        'Impossible de configurer cette ville. Vérifie les informations saisies.'
      )
    } finally {
      setActivationEnCours(false)
    }
  }

  // ======================================================
  // LES RACCOURCIS DE LA PAGE D'ACCUEIL
  // ======================================================

  const fonctionnalites = [
    {
      icon: '📿',
      titre: 'Mes wirds',
      description: 'Mes invocations',
      lien: '/wirds',
    },
    {
      icon: '📅',
      titre: 'Calendrier islamique',
      description: 'Dates importantes et rappels islamiques',
      lien: '/calendrier',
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

      {/* ==================================================
          EN-TÊTE DE WIRD OUNA
      ================================================== */}

      <header style={styles.header}>

        {/* Retour à la couverture */}
        <button
          type="button"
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

            <h1 style={styles.brandName}>
              Wirdouna
            </h1>

            <p style={styles.brandSubtitle}>
              MON ESPACE DE RAPPEL
            </p>
          </div>

          <span style={styles.frameOrnament}>✧</span>
        </div>

        {/* Accès à l'espace personnel */}
        <button
          type="button"
          style={styles.profileButton}
          onClick={() => navigate('/espace-personnel')}
          aria-label="Mon espace personnel"
          title="Mon espace personnel"
        >
          ♙
        </button>
      </header>

      {/* ==================================================
          CONTENU PRINCIPAL
      ================================================== */}

      <div style={styles.content}>

        {/* CARTE DE PRÉSENTATION */}
        <section style={styles.goalCard}>

          <span style={styles.cardDecoration}>✧</span>

          <p style={styles.cardLabel}>
            TON RENDEZ-VOUS SPIRITUEL
          </p>

          <h2 style={styles.cardTitle}>
            Accorde-toi un instant de rappel.
          </h2>

          <p style={styles.cardText}>
            Prends quelques instants pour te rapprocher d’Allah,
            à ton rythme et selon ton programme.
          </p>

          <div style={styles.cardFooter}>
            <span>بِسْمِ اللَّهِ</span>
            <span>✦</span>
          </div>
        </section>

        {/* ==================================================
            LES QUATRE RACCOURCIS
        ================================================== */}

        <section style={styles.shortcutsSection}>

          <div style={styles.sectionHeading}>
            <div>
              <p style={styles.sectionLabel}>
                DÉCOUVRIR
              </p>

              <h3 style={styles.sectionTitle}>
                Ton espace personnel
              </h3>
            </div>

            <span style={styles.headingStar}>✧</span>
          </div>

          <div style={styles.cardsGrid}>

            {fonctionnalites.map((item) => (
              <Link
                to={item.lien}
                style={styles.shortcutCard}
                key={item.lien}
              >
                <span style={styles.shortcutIcon}>
                  {item.icon}
                </span>

                <h4 style={styles.shortcutTitle}>
                  {item.titre}
                </h4>

                <p style={styles.shortcutDescription}>
                  {item.description}
                </p>

                <span style={styles.shortcutArrow}>
                  ↗
                </span>
              </Link>
            ))}

          </div>
        </section>

        {/* Petite phrase décorative en bas de page */}
        <div style={styles.bottomText}>
          <span style={styles.bottomStar}>✧</span>

          <p>
            Un instant de rappel, une pause pour le cœur.
          </p>

          <span style={styles.bottomStar}>✧</span>
        </div>

      </div>

      {/* ==================================================
          INVITATION AUX NOTIFICATIONS
          Cette partie conserve son fonctionnement initial.
      ================================================== */}

      {afficherInvitation && (
        <div style={styles.modalOverlay}>

          <section
            style={styles.invitationCard}
            role="dialog"
            aria-modal="true"
            aria-labelledby="notification-title"
          >

            <button
              type="button"
              style={styles.closeButton}
              onClick={fermerInvitation}
              aria-label="Fermer"
            >
              ×
            </button>

            <span style={styles.invitationIcon}>
              🌙
            </span>

            <p style={styles.invitationLabel}>
              UN RAPPEL POUR TON QUOTIDIEN
            </p>

            <h2
              id="notification-title"
              style={styles.invitationTitle}
            >
              Ne manque plus tes Wird
            </h2>

            <p style={styles.invitationText}>
              Wirdouna peut t'envoyer des rappels pour l'Askar du matin,
              l'Askar du soir et ton Wird du jour.
              {' '}
              Pour préparer tes rappels, l'application doit aussi connaître
              ta localisation afin de calculer les horaires de prière.
            </p>

            <button
              type="button"
              style={{
                ...styles.invitationButton,
                opacity: activationEnCours ? 0.65 : 1,
              }}
              onClick={activerMesRappels}
              disabled={activationEnCours}
            >
              {activationEnCours
                ? 'Configuration en cours...'
                : 'Activer mes rappels'}
            </button>

            {messageNotification && (
              <p
                style={
                  demanderVille
                    ? styles.invitationError
                    : styles.invitationSuccess
                }
              >
                {messageNotification}
              </p>
            )}

            {/* Saisie manuelle si le GPS ne fonctionne pas */}
            {demanderVille && (
              <form
                onSubmit={enregistrerVille}
                style={styles.manualForm}
              >

                <p style={styles.manualTitle}>
                  Configurer ma ville manuellement
                </p>

                <input
                  type="text"
                  placeholder="Exemple : Thiès"
                  value={ville}
                  onChange={(e) => setVille(e.target.value)}
                  required
                  style={styles.cityInput}
                />

                <input
                  type="text"
                  placeholder="Pays"
                  value={pays}
                  onChange={(e) => setPays(e.target.value)}
                  required
                  style={styles.cityInput}
                />

                <button
                  type="submit"
                  style={styles.invitationButton}
                  disabled={activationEnCours}
                >
                  {activationEnCours
                    ? 'Recherche en cours...'
                    : 'Enregistrer ma ville'}
                </button>

              </form>
            )}

            {!demanderVille && (
              <button
                type="button"
                style={styles.laterButton}
                onClick={fermerInvitation}
                disabled={activationEnCours}
              >
                Plus tard
              </button>
            )}

            <p style={styles.invitationFootnote}>
              Tu peux continuer à utiliser Wirdouna sans activer les notifications.
            </p>

          </section>
        </div>
      )}

    </main>
  )
}

// ======================================================
// STYLES DE LA PAGE D'ACCUEIL
// ======================================================

const styles = {

  // Fond transparent : laisse apparaître le décor général.
  page: {
    minHeight: '100vh',
    background: 'transparent',
    color: '#F0E7D2',
    paddingBottom: '115px',
    fontFamily: 'Georgia, serif',
    boxSizing: 'border-box',
  },

  // En-tête transparent et léger.
  header: {
    position: 'relative',
    padding: '17px 54px 19px',
    minHeight: '132px',
    boxSizing: 'border-box',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(180deg, rgba(18,60,43,0.30), rgba(11,23,18,0.04))',
    borderBottom: '1px solid rgba(211,174,94,0.18)',
    backdropFilter: 'blur(5px)',
    WebkitBackdropFilter: 'blur(5px)',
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

  // Cadre doré du logo.
  brandFrame: {
    width: 'min(100%, 285px)',
    minHeight: '98px',
    boxSizing: 'border-box',
    border: '1px solid rgba(214,182,109,0.85)',
    outline: '1px solid rgba(185,145,67,0.24)',
    outlineOffset: '4px',
    borderRadius: '15px',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: '10px 8px',
    background: 'linear-gradient(145deg, rgba(8,39,26,0.78), rgba(8,27,20,0.58))',
    boxShadow: '0 10px 30px rgba(0,0,0,0.18), inset 0 0 22px rgba(214,182,109,0.035)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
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

  // Conteneur central.
  content: {
    width: 'min(calc(100% - 32px), 650px)',
    margin: '0 auto',
    paddingTop: '13px',
  },

  // Carte principale de présentation.
  goalCard: {
    position: 'relative',
    overflow: 'hidden',
    padding: '25px 22px 21px',
    borderRadius: '21px',
    border: '1px solid rgba(214,182,109,0.38)',
    background: 'linear-gradient(135deg, rgba(22,74,52,0.88), rgba(10,36,26,0.78))',
    boxShadow: '0 14px 35px rgba(0,0,0,0.19), inset 0 1px 0 rgba(255,255,255,0.045)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
  },

  cardDecoration: {
    position: 'absolute',
    right: '15px',
    top: '5px',
    fontSize: '75px',
    color: 'rgba(214,182,109,0.12)',
    pointerEvents: 'none',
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
    position: 'relative',
  },

  cardText: {
    fontSize: '14px',
    lineHeight: 1.8,
    color: '#D0D9CE',
    margin: 0,
    maxWidth: '450px',
    position: 'relative',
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

  // Section des quatre cartes.
  shortcutsSection: {
    marginTop: '29px',
  },

  sectionHeading: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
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

  // Deux cartes par ligne.
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '12px',
  },

  // Style individuel des raccourcis.
  shortcutCard: {
    position: 'relative',
    minHeight: '132px',
    padding: '16px 15px',
    boxSizing: 'border-box',
    borderRadius: '15px',
    background: 'linear-gradient(145deg, rgba(24,48,37,0.91), rgba(13,31,23,0.88))',
    border: '1px solid rgba(214,182,109,0.24)',
    boxShadow: '0 8px 20px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.035)',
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
    borderRadius: '13px',
    border: '1px solid rgba(214,182,109,0.12)',
    background: 'linear-gradient(145deg, rgba(214,182,109,0.16), rgba(214,182,109,0.055))',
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
    paddingRight: '12px',
  },

  shortcutArrow: {
    position: 'absolute',
    right: '13px',
    bottom: '12px',
    color: 'rgba(214,182,109,0.65)',
    fontSize: '14px',
  },

  // Petite phrase décorative après les cartes.
  bottomText: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '12px',
    textAlign: 'center',
    marginTop: '25px',
    paddingBottom: '15px',
    color: '#A8B4A9',
    fontSize: '11px',
    lineHeight: 1.6,
  },

  bottomStar: {
    color: '#D6B66D',
    fontSize: '14px',
  },

  // ======================================================
  // FENÊTRE DES NOTIFICATIONS
  // ======================================================

  modalOverlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    boxSizing: 'border-box',
    background: 'rgba(0,0,0,0.78)',
    overflowY: 'auto',
  },

  invitationCard: {
    position: 'relative',
    width: 'min(100%, 420px)',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxSizing: 'border-box',
    padding: '32px 24px 25px',
    borderRadius: '20px',
    border: '1px solid rgba(214,182,109,0.6)',
    background: 'linear-gradient(145deg, #16432F, #0B1712)',
    boxShadow: '0 15px 50px rgba(0,0,0,0.45)',
    textAlign: 'center',
  },

  closeButton: {
    position: 'absolute',
    top: '10px',
    right: '14px',
    border: 'none',
    background: 'transparent',
    color: '#D6B66D',
    fontSize: '28px',
    cursor: 'pointer',
  },

  invitationIcon: {
    display: 'block',
    fontSize: '38px',
    marginBottom: '12px',
  },

  invitationLabel: {
    color: '#D6B66D',
    fontSize: '10px',
    letterSpacing: '2px',
    margin: '0 0 12px',
  },

  invitationTitle: {
    color: '#F1E5C7',
    fontSize: '25px',
    fontWeight: 'normal',
    margin: '0 0 13px',
  },

  invitationText: {
    color: '#D0D9CE',
    fontSize: '14px',
    lineHeight: 1.8,
    margin: '0 0 22px',
  },

  invitationButton: {
    width: '100%',
    padding: '14px 18px',
    border: 'none',
    borderRadius: '30px',
    background: 'linear-gradient(135deg, #EBD18C, #C69A43)',
    color: '#14271C',
    fontSize: '15px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },

  laterButton: {
    display: 'block',
    margin: '13px auto 0',
    padding: '8px 18px',
    border: '1px solid rgba(214,182,109,0.45)',
    borderRadius: '25px',
    background: 'transparent',
    color: '#E3C477',
    fontSize: '14px',
    cursor: 'pointer',
  },

  invitationError: {
    color: '#FFD0C8',
    fontSize: '12px',
    lineHeight: 1.6,
    margin: '13px 0 0',
  },

  invitationSuccess: {
    color: '#C5E8C9',
    fontSize: '12px',
    lineHeight: 1.6,
    margin: '13px 0 0',
  },

  manualForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginTop: '18px',
  },

  manualTitle: {
    color: '#E3C477',
    fontSize: '14px',
    margin: '0 0 5px',
  },

  cityInput: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '13px',
    borderRadius: '10px',
    border: '1px solid rgba(214,182,109,0.4)',
    background: '#10251B',
    color: '#F0E7D2',
    fontSize: '14px',
    outline: 'none',
  },

  invitationFootnote: {
    color: '#A8B4A9',
    fontSize: '11px',
    lineHeight: 1.6,
    margin: '17px 0 0',
  },
}

export default Accueil
