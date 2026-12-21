
import { useEffect, useState } from 'react'
import Entete from '../components/Entete'
import {
  activerNotifications as activerNotificationsFirebase
} from '../notifications'

const CLE_LOCALISATION = 'wirdouna-localisation'
const CLE_RAPPELS = 'wirdouna-rappels'
const CLE_ASR = 'wirdouna-asr'

// ======================================================
// OUTILS POUR LES DATES ET LES FUSEAUX HORAIRES
// ======================================================

// Obtenir la date dans le fuseau horaire d'une localisation.
function obtenirDatePourFuseau(fuseau = 'UTC') {
  const maintenant = new Date()

  const morceaux = new Intl.DateTimeFormat('fr-FR', {
    timeZone: fuseau,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).formatToParts(maintenant)

  const jour = morceaux.find((p) => p.type === 'day').value
  const mois = morceaux.find((p) => p.type === 'month').value
  const annee = morceaux.find((p) => p.type === 'year').value

  return `${jour}-${mois}-${annee}`
}

// ======================================================
// OUTILS POUR L'API ALADHAN
// ======================================================

function obtenirParametres(asr) {
  return new URLSearchParams({
    school: asr,
  })
}

async function recupererResultat(url) {
  const reponse = await fetch(url)

  if (!reponse.ok) {
    throw new Error('Erreur de connexion')
  }

  const resultat = await reponse.json()

  if (resultat.code !== 200) {
    throw new Error('Horaires indisponibles')
  }

  return resultat.data
}

// ======================================================
// COMPOSANT PRINCIPAL
// ======================================================

function Parametres() {
  const [localisation, setLocalisation] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem(CLE_LOCALISATION) || 'null'
      )
    } catch {
      return null
    }
  })

  const [horaires, setHoraires] = useState(null)
  const [informationsCalcul, setInformationsCalcul] = useState(null)

  const [chargement, setChargement] = useState(false)
  const [erreur, setErreur] = useState('')
  const [ville, setVille] = useState('')
  const [pays, setPays] = useState('')

  // Standard = 0 ; Hanafi = 1
  const [asr, setAsr] = useState(() => {
    return localStorage.getItem(CLE_ASR) || '0'
  })

  const [rappels, setRappels] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem(CLE_RAPPELS) ||
        '{"matin":true,"soir":true}'
      )
    } catch {
      return { matin: true, soir: true }
    }
  })

  // État de l'autorisation du navigateur.
  const [permission, setPermission] = useState(() => {
    return 'Notification' in window
      ? Notification.permission
      : 'indisponible'
  })

  // Informations affichées après l'activation Firebase.
  const [messageNotification, setMessageNotification] = useState('')
  const [activationEnCours, setActivationEnCours] = useState(false)

  // ======================================================
  // ENREGISTRER LE CHOIX ASR
  // ======================================================

  function changerAsr(nouveauChoix) {
    setAsr(nouveauChoix)
    localStorage.setItem(CLE_ASR, nouveauChoix)
  }

  // ======================================================
  // ENREGISTRER LES INFORMATIONS DE LOCALISATION
  // ======================================================

  function enregistrerLocalisation(nouvelleLocalisation) {
    setLocalisation(nouvelleLocalisation)

    localStorage.setItem(
      CLE_LOCALISATION,
      JSON.stringify(nouvelleLocalisation)
    )
  }

  // ======================================================
  // CHARGER LES HORAIRES PAR COORDONNÉES GPS
  // ======================================================

  async function chargerHoraires(
    latitude,
    longitude,
    localisationActuelle = localisation
  ) {
    setChargement(true)
    setErreur('')
    setHoraires(null)

    try {
      const fuseauInitial =
        localisationActuelle?.fuseauHoraire ||
        Intl.DateTimeFormat().resolvedOptions().timeZone ||
        'UTC'

      let date = obtenirDatePourFuseau(fuseauInitial)
      const params = obtenirParametres(asr)

      params.set('latitude', latitude)
      params.set('longitude', longitude)

      // L'API détermine la méthode et le fuseau horaire.
      let url =
        `https://api.aladhan.com/v1/timings/${date}?${params.toString()}`

      let resultat = await recupererResultat(url)

      const fuseauAPI =
        resultat.meta?.timezone || fuseauInitial

      // Vérifier si la date correspond au jour de la ville.
      const dateLocale = obtenirDatePourFuseau(fuseauAPI)

      if (dateLocale !== date) {
        date = dateLocale

        url =
          `https://api.aladhan.com/v1/timings/${date}?${params.toString()}`

        resultat = await recupererResultat(url)
      }

      const fuseauFinal =
        resultat.meta?.timezone || fuseauAPI

      setHoraires(resultat.timings)

      setInformationsCalcul({
        fuseauHoraire: fuseauFinal,
        methode: resultat.meta?.method?.name || 'Méthode automatique',
      })

      // Mémoriser le fuseau horaire.
      const localisationMiseAJour = {
        ...(localisationActuelle || {}),
        latitude,
        longitude,
        fuseauHoraire: fuseauFinal,
      }

      enregistrerLocalisation(localisationMiseAJour)
    } catch (error) {
      console.error(error)

      setErreur(
        'Impossible de récupérer les horaires. Vérifie ta connexion.'
      )
    } finally {
      setChargement(false)
    }
  }

  // ======================================================
  // RETROUVER LA VILLE ET LE PAYS AVEC LES COORDONNÉES
  // ======================================================

  async function trouverVille(latitude, longitude) {
    try {
      const url =
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2` +
        `&lat=${latitude}&lon=${longitude}`

      const reponse = await fetch(url)
      const resultat = await reponse.json()

      const adresse = resultat.address || {}

      const nomVille =
        adresse.city ||
        adresse.town ||
        adresse.village ||
        adresse.municipality ||
        adresse.county ||
        'Position actuelle'

      const nomPays = adresse.country || 'Pays inconnu'

      return {
        ville: nomVille,
        pays: nomPays,
      }
    } catch {
      return {
        ville: 'Position actuelle',
        pays: 'Pays inconnu',
      }
    }
  }

  // ======================================================
  // DÉTECTER LA POSITION DE L'UTILISATEUR
  // ======================================================

  function detecterLocalisation() {
    setErreur('')

    if (!navigator.geolocation) {
      setErreur('La géolocalisation n’est pas disponible.')
      return
    }

    setChargement(true)

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude
        const longitude = position.coords.longitude

        const lieu = await trouverVille(latitude, longitude)

        const nouvelleLocalisation = {
          latitude,
          longitude,
          ville: lieu.ville,
          pays: lieu.pays,
        }

        enregistrerLocalisation(nouvelleLocalisation)

        setVille(lieu.ville)
        setPays(lieu.pays)

        await chargerHoraires(
          latitude,
          longitude,
          nouvelleLocalisation
        )
      },
      () => {
        setChargement(false)

        setErreur(
          'Localisation refusée ou indisponible. Tu peux saisir ta ville manuellement.'
        )
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
      }
    )
  }

  // ======================================================
  // RECHERCHER LES HORAIRES PAR VILLE
  // ======================================================

  async function chargerHorairesParVille(nomVille, nomPays) {
    setChargement(true)
    setErreur('')
    setHoraires(null)

    try {
      const fuseauInitial =
        localisation?.fuseauHoraire ||
        Intl.DateTimeFormat().resolvedOptions().timeZone ||
        'UTC'

      let date = obtenirDatePourFuseau(fuseauInitial)
      const params = obtenirParametres(asr)

      params.set('city', nomVille)
      params.set('country', nomPays)

      let url =
        `https://api.aladhan.com/v1/timingsByCity/${date}?${params.toString()}`

      let resultat = await recupererResultat(url)

      const fuseauAPI =
        resultat.meta?.timezone || fuseauInitial

      const dateLocale = obtenirDatePourFuseau(fuseauAPI)

      if (dateLocale !== date) {
        date = dateLocale

        url =
          `https://api.aladhan.com/v1/timingsByCity/${date}?${params.toString()}`

        resultat = await recupererResultat(url)
      }

      const fuseauFinal =
        resultat.meta?.timezone || fuseauAPI

      const nouvelleLocalisation = {
        ville: nomVille,
        pays: nomPays,
        fuseauHoraire: fuseauFinal,
      }

      enregistrerLocalisation(nouvelleLocalisation)

      setHoraires(resultat.timings)

      setInformationsCalcul({
        fuseauHoraire: fuseauFinal,
        methode: resultat.meta?.method?.name || 'Méthode automatique',
      })
    } catch (error) {
      console.error(error)

      setErreur(
        'Ville introuvable. Vérifie le nom de la ville et du pays.'
      )
    } finally {
      setChargement(false)
    }
  }

  async function rechercherParVille(e) {
    e.preventDefault()

    if (!ville.trim() || !pays.trim()) {
      setErreur('Saisis une ville et un pays.')
      return
    }

    await chargerHorairesParVille(
      ville.trim(),
      pays.trim()
    )
  }

  // ======================================================
  // CHARGER LES HORAIRES ENREGISTRÉS À L'OUVERTURE
  // ======================================================

  useEffect(() => {
    if (
      localisation?.latitude != null &&
      localisation?.longitude != null
    ) {
      chargerHoraires(
        localisation.latitude,
        localisation.longitude,
        localisation
      )
    } else if (localisation?.ville && localisation?.pays) {
      chargerHorairesParVille(
        localisation.ville,
        localisation.pays
      )
    }
  }, [])

  // ======================================================
  // RECHARGER LES HORAIRES QUAND LE CHOIX ASR CHANGE
  // ======================================================

  useEffect(() => {
    if (!localisation) return

    if (
      localisation.latitude != null &&
      localisation.longitude != null
    ) {
      chargerHoraires(
        localisation.latitude,
        localisation.longitude,
        localisation
      )
    } else if (localisation.ville && localisation.pays) {
      chargerHorairesParVille(
        localisation.ville,
        localisation.pays
      )
    }
  }, [asr])

  // ======================================================
  // ACTIVER LES NOTIFICATIONS FIREBASE
  // ======================================================

  async function activerNotifications() {
    setErreur('')
    setMessageNotification('')
    setActivationEnCours(true)

    try {
      const resultat = await activerNotificationsFirebase()

      setMessageNotification(resultat.message)

      if (resultat.success) {
        setPermission('granted')
      } else if (
        'Notification' in window &&
        Notification.permission === 'denied'
      ) {
        setPermission('denied')
      }
    } catch (error) {
      console.error(
        'Erreur pendant l’activation des notifications :',
        error
      )

      setMessageNotification(
        'Une erreur est survenue pendant l’activation des notifications.'
      )
    } finally {
      setActivationEnCours(false)
    }
  }

  // ======================================================
  // ACTUALISER L'ÉTAT DE L'AUTORISATION
  // ======================================================

  useEffect(() => {
    function verifierPermission() {
      if ('Notification' in window) {
        setPermission(Notification.permission)
      }
    }

    window.addEventListener('focus', verifierPermission)

    return () => {
      window.removeEventListener('focus', verifierPermission)
    }
  }, [])

  // ======================================================
  // ACTIVER OU DÉSACTIVER UN RAPPEL
  // ======================================================

  function changerRappel(type) {
    const nouveauxRappels = {
      ...rappels,
      [type]: !rappels[type],
    }

    setRappels(nouveauxRappels)

    localStorage.setItem(
      CLE_RAPPELS,
      JSON.stringify(nouveauxRappels)
    )
  }

  function stylesRappel(actif) {
    return {
      background: actif ? '#D6B66D' : 'transparent',
      color: actif ? '#0B1712' : '#D6B66D',
      border: '1px solid #D6B66D',
      borderRadius: '20px',
      padding: '8px 16px',
      cursor: 'pointer',
      fontWeight: 'bold',
    }
  }

  // ======================================================
  // AFFICHAGE
  // ======================================================

  return (
    <main style={styles.page}>
      <Entete retour="/espace-personnel" />

      <section style={styles.content}>
        <span style={styles.icon}>⚙</span>

        <h1 style={styles.title}>Paramètres</h1>

        <p style={styles.description}>
          Personnalise ton expérience sur Wirdouna.
        </p>

        {/* LOCALISATION ET HORAIRES */}

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>
            Localisation et horaires
          </h2>

          <p style={styles.description}>
            Wirdouna adapte les horaires de prière à ta localisation,
            partout dans le monde.
          </p>

          {localisation && (
            <div style={styles.locationBox}>
              <strong>Localisation enregistrée</strong>

              <p style={styles.locationText}>
                {localisation.ville}, {localisation.pays}
              </p>

              {informationsCalcul?.fuseauHoraire && (
                <p style={styles.smallText}>
                  Fuseau horaire : {informationsCalcul.fuseauHoraire}
                </p>
              )}
            </div>
          )}

          <button
            type="button"
            style={styles.mainButton}
            onClick={detecterLocalisation}
            disabled={chargement}
          >
            Utiliser ma position actuelle
          </button>

          <div style={styles.separator}>
            OU SAISIR UNE VILLE
          </div>

          <form onSubmit={rechercherParVille}>
            <label style={styles.label}>Ville</label>

            <input
              style={styles.input}
              type="text"
              placeholder="Exemple : Thiès"
              value={ville}
              onChange={(e) => setVille(e.target.value)}
            />

            <label style={styles.label}>Pays</label>

            <input
              style={styles.input}
              type="text"
              placeholder="Exemple : Sénégal"
              value={pays}
              onChange={(e) => setPays(e.target.value)}
            />

            <button
              type="submit"
              style={styles.mainButton}
              disabled={chargement}
            >
              Rechercher les horaires
            </button>
          </form>

          {chargement && (
            <p style={styles.status}>
              Récupération des horaires...
            </p>
          )}

          {erreur && (
            <p style={styles.error}>{erreur}</p>
          )}

          {horaires && (
            <div style={styles.prayerBox}>
              <h3 style={styles.prayerTitle}>
                Horaires du jour
              </h3>

              <div style={styles.prayerItem}>
                <span>Fajr – Askar du matin</span>
                <strong>{horaires.Fajr}</strong>
              </div>

              <div style={styles.prayerItem}>
                <span>Asr – Askar du soir</span>
                <strong>{horaires.Asr}</strong>
              </div>

              <p style={styles.note}>
                Méthode de calcul :{' '}
                {informationsCalcul?.methode || 'Automatique selon la localisation'}.
              </p>

              <p style={styles.note}>
                Fuseau horaire :{' '}
                {informationsCalcul?.fuseauHoraire || 'Déterminé par la localisation'}.
              </p>

              <p style={styles.note}>
                Les horaires calculés peuvent différer de quelques
                minutes de ceux de ta mosquée ou de l'autorité
                religieuse locale. En cas de différence, vérifie
                le calendrier de référence de ta région.
              </p>
            </div>
          )}
        </div>

        {/* RÉGLAGE ASR */}

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>
            Réglage de la prière d'Asr
          </h2>

          <p style={styles.description}>
            Choisis la méthode de calcul d'Asr que tu souhaites
            utiliser. Ce réglage modifie l'heure d'Asr affichée
            et utilisée pour le rappel du soir.
          </p>

          <div style={styles.choiceContainer}>
            <button
              type="button"
              onClick={() => changerAsr('0')}
              style={styles.choiceButton(asr === '0')}
            >
              <strong>Standard</strong>
              <span>Ombre simple (facteur 1)</span>
            </button>

            <button
              type="button"
              onClick={() => changerAsr('1')}
              style={styles.choiceButton(asr === '1')}
            >
              <strong>Hanafi</strong>
              <span>Double ombre (facteur 2)</span>
            </button>
          </div>

          <p style={styles.note}>
            Ton choix est enregistré automatiquement sur cet appareil.
          </p>

          {horaires && (
            <p style={styles.success}>
              Réglage actuel : {asr === '1' ? 'Hanafi' : 'Standard'}.
              Heure d'Asr : {horaires.Asr}
            </p>
          )}
        </div>

        {/* NOTIFICATIONS FIREBASE */}

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>
            Notifications automatiques
          </h2>

          <p style={styles.description}>
            Active les notifications pour préparer la réception
            de tes rappels spirituels sur cet appareil.
          </p>

          <div style={styles.permissionBox}>
            <strong>État des notifications :</strong>

            <p style={styles.permissionText}>
              {permission === 'granted'
                ? 'Autorisation accordée par le navigateur'
                : permission === 'denied'
                  ? 'Notifications bloquées dans le navigateur'
                  : permission === 'indisponible'
                    ? 'Notifications non prises en charge'
                    : 'Autorisation non encore accordée'}
            </p>

            {permission !== 'indisponible' && (
              <button
                type="button"
                style={{
                  ...styles.mainButton,
                  opacity: activationEnCours ? 0.6 : 1,
                }}
                onClick={activerNotifications}
                disabled={activationEnCours}
              >
                {activationEnCours
                  ? 'Activation en cours...'
                  : permission === 'granted'
                    ? 'Configurer cet appareil'
                    : 'Autoriser les notifications'}
              </button>
            )}

            {messageNotification && (
              <p style={styles.notificationMessage}>
                {messageNotification}
              </p>
            )}

            {permission === 'granted' && (
              <p style={styles.success}>
                ✓ Autorisation des notifications accordée.
              </p>
            )}
          </div>

          <div style={styles.item}>
            <div>
              <strong>Askar du matin</strong>
              <p style={styles.smallText}>
                Préférence : rappel à l'heure de Fajr
              </p>
            </div>

            <button
              type="button"
              style={stylesRappel(rappels.matin)}
              onClick={() => changerRappel('matin')}
            >
              {rappels.matin ? 'Activé' : 'Désactivé'}
            </button>
          </div>

          <div style={styles.item}>
            <div>
              <strong>Askar du soir</strong>
              <p style={styles.smallText}>
                Préférence : rappel à l'heure d'Asr
              </p>
            </div>

            <button
              type="button"
              style={stylesRappel(rappels.soir)}
              onClick={() => changerRappel('soir')}
            >
              {rappels.soir ? 'Activé' : 'Désactivé'}
            </button>
          </div>

          <p style={styles.note}>
            Ces deux choix sont enregistrés sur cet appareil.
            La programmation des rappels par un serveur sera
            configurée dans une prochaine étape. Les rappels
            lorsque l'application est fermée ne sont donc pas
            encore opérationnels.
          </p>

          <p style={styles.note}>
            L'activation des notifications ne crée aucun compte
            utilisateur et ne demande aucun mot de passe.
          </p>
        </div>

        {/* AUTRES PRÉFÉRENCES */}

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Préférences</h2>

          <div style={styles.item}>
            <span>Apparence</span>
            <span style={styles.value}>Thème sombre</span>
          </div>
        </div>

        <p style={styles.footer}>
          Wirdouna — Mon espace de rappel
        </p>
      </section>
    </main>
  )
}

// ======================================================
// STYLES
// ======================================================

const styles = {
  page: {
    minHeight: '100vh',
    background: '#0B1712',
    color: '#F2E8D0',
  },

  content: {
    width: 'min(90%, 650px)',
    margin: '40px auto',
    padding: '20px',
    boxSizing: 'border-box',
    textAlign: 'center',
  },

  icon: {
    fontSize: '40px',
    color: '#D6B66D',
  },

  title: {
    color: '#E3C477',
    fontFamily: 'Georgia, serif',
    fontSize: '30px',
  },

  description: {
    color: '#C4B99F',
    lineHeight: '1.7',
    fontSize: '14px',
  },

  card: {
    marginTop: '25px',
    padding: '25px',
    background: '#123024',
    border: '1px solid rgba(214,182,109,0.35)',
    borderRadius: '16px',
    textAlign: 'left',
  },

  cardTitle: {
    color: '#E3C477',
    fontSize: '20px',
    marginBottom: '20px',
  },

  locationBox: {
    background: '#0B1712',
    padding: '15px',
    borderRadius: '10px',
    margin: '20px 0',
    color: '#D6B66D',
  },

  locationText: {
    color: '#F2E8D0',
    marginBottom: 0,
    marginTop: '8px',
  },

  mainButton: {
    width: '100%',
    marginTop: '15px',
    padding: '13px',
    background: '#D6B66D',
    color: '#0B1712',
    border: 'none',
    borderRadius: '9px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },

  separator: {
    color: '#BDA879',
    fontSize: '12px',
    margin: '25px 0',
    textAlign: 'center',
  },

  label: {
    display: 'block',
    color: '#E3C477',
    marginTop: '15px',
    marginBottom: '8px',
  },

  input: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '12px',
    background: '#0B1712',
    border: '1px solid rgba(214,182,109,0.4)',
    borderRadius: '8px',
    color: '#F2E8D0',
    outline: 'none',
  },

  status: {
    color: '#D6B66D',
    textAlign: 'center',
    marginTop: '20px',
  },

  error: {
    color: '#FF9999',
    textAlign: 'center',
    marginTop: '20px',
  },

  prayerBox: {
    background: '#0B1712',
    padding: '18px',
    borderRadius: '12px',
    marginTop: '25px',
  },

  prayerTitle: {
    color: '#E3C477',
    fontSize: '18px',
    marginBottom: '18px',
  },

  prayerItem: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '10px',
    padding: '15px 0',
    borderBottom: '1px solid rgba(214,182,109,0.2)',
    color: '#F2E8D0',
  },

  choiceContainer: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
    marginTop: '20px',
  },

  choiceButton: (actif) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '16px 10px',
    background: actif ? '#D6B66D' : '#0B1712',
    color: actif ? '#0B1712' : '#F2E8D0',
    border: '1px solid #D6B66D',
    borderRadius: '10px',
    cursor: 'pointer',
    textAlign: 'center',
  }),

  permissionBox: {
    background: '#0B1712',
    padding: '16px',
    borderRadius: '10px',
    color: '#D6B66D',
    marginBottom: '15px',
  },

  permissionText: {
    color: '#F2E8D0',
    fontSize: '13px',
  },

  notificationMessage: {
    color: '#D6B66D',
    fontSize: '13px',
    lineHeight: '1.6',
    marginTop: '15px',
  },

  success: {
    color: '#9CD6A8',
    fontSize: '13px',
    lineHeight: '1.6',
  },

  note: {
    color: '#BDA879',
    fontSize: '12px',
    lineHeight: '1.6',
    marginTop: '15px',
  },

  item: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '15px',
    padding: '17px 0',
    borderBottom: '1px solid rgba(214,182,109,0.15)',
    color: '#F2E8D0',
  },

  smallText: {
    color: '#BDA879',
    fontSize: '12px',
    margin: '6px 0 0',
  },

  value: {
    color: '#BDA879',
    fontSize: '13px',
    textAlign: 'right',
  },

  footer: {
    marginTop: '35px',
    color: '#9C927C',
    fontSize: '12px',
  },
}

export default Parametres
