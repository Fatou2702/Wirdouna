
import { useEffect, useState } from 'react'
import Entete from '../components/Entete'

const CLE_LOCALISATION = 'wirdouna-localisation'
const CLE_RAPPELS = 'wirdouna-rappels'

// ======================================================
// PARAMÈTRES DE CALCUL POUR LE SÉNÉGAL
// ======================================================

// 3 = Ligue islamique mondiale
// 0 = Asr standard (ombre simple)
const METHODE_CALCUL = '3'
const METHODE_ASR = '0'
const FUSEAU_HORAIRE = 'Africa/Dakar'

// La date est calculée selon le fuseau UTC du Sénégal.
function obtenirDateDakar() {
  const date = new Date()

  const jour = String(date.getUTCDate()).padStart(2, '0')
  const mois = String(date.getUTCMonth() + 1).padStart(2, '0')
  const annee = date.getUTCFullYear()

  return `${jour}-${mois}-${annee}`
}

// Construire les paramètres communs de l'API
function obtenirParametres() {
  return new URLSearchParams({
    method: METHODE_CALCUL,
    school: METHODE_ASR,
    timezonestring: FUSEAU_HORAIRE,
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
  const [chargement, setChargement] = useState(false)
  const [erreur, setErreur] = useState('')
  const [ville, setVille] = useState('')
  const [pays, setPays] = useState('Sénégal')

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

  const [permission, setPermission] = useState(() => {
    return 'Notification' in window
      ? Notification.permission
      : 'indisponible'
  })

  // ======================================================
  // CHARGER LES HORAIRES AVEC LES COORDONNÉES GPS
  // ======================================================

  async function chargerHoraires(latitude, longitude) {
    setChargement(true)
    setErreur('')
    setHoraires(null)

    try {
      const date = obtenirDateDakar()
      const params = obtenirParametres()

      params.set('latitude', latitude)
      params.set('longitude', longitude)

      const url =
        `https://api.aladhan.com/v1/timings/${date}?${params.toString()}`

      const resultat = await recupererResultat(url)

      setHoraires(resultat.timings)
    } catch {
      setErreur(
        'Impossible de récupérer les horaires. Vérifie ta connexion.'
      )
    } finally {
      setChargement(false)
    }
  }

  // ======================================================
  // RETROUVER LE NOM DE LA VILLE
  // ======================================================

  async function trouverVille(latitude, longitude) {
    try {
      const url =
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2` +
        `&lat=${latitude}&lon=${longitude}`

      const reponse = await fetch(url)
      const resultat = await reponse.json()

      return (
        resultat.address?.city ||
        resultat.address?.town ||
        resultat.address?.village ||
        resultat.address?.municipality ||
        'Position actuelle'
      )
    } catch {
      return 'Position actuelle'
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

        const nomVille = await trouverVille(latitude, longitude)

        const nouvelleLocalisation = {
          latitude,
          longitude,
          ville: nomVille,
          pays: 'Sénégal',
        }

        setLocalisation(nouvelleLocalisation)

        localStorage.setItem(
          CLE_LOCALISATION,
          JSON.stringify(nouvelleLocalisation)
        )

        await chargerHoraires(latitude, longitude)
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

  async function rechercherParVille(e) {
    e.preventDefault()

    if (!ville.trim() || !pays.trim()) {
      setErreur('Saisis une ville et un pays.')
      return
    }

    setChargement(true)
    setErreur('')
    setHoraires(null)

    try {
      const date = obtenirDateDakar()
      const params = obtenirParametres()

      params.set('city', ville.trim())
      params.set('country', pays.trim())

      const url =
        `https://api.aladhan.com/v1/timingsByCity/${date}?${params.toString()}`

      const resultat = await recupererResultat(url)

      const nouvelleLocalisation = {
        ville: ville.trim(),
        pays: pays.trim(),
      }

      setLocalisation(nouvelleLocalisation)

      localStorage.setItem(
        CLE_LOCALISATION,
        JSON.stringify(nouvelleLocalisation)
      )

      setHoraires(resultat.timings)
    } catch {
      setErreur(
        'Ville introuvable. Vérifie le nom de la ville et du pays.'
      )
    } finally {
      setChargement(false)
    }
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
        localisation.longitude
      )
    } else if (localisation?.ville && localisation?.pays) {
      async function chargerParVille() {
        setChargement(true)
        setErreur('')

        try {
          const date = obtenirDateDakar()
          const params = obtenirParametres()

          params.set('city', localisation.ville)
          params.set('country', localisation.pays)

          const url =
            `https://api.aladhan.com/v1/timingsByCity/${date}?${params.toString()}`

          const resultat = await recupererResultat(url)

          setHoraires(resultat.timings)
        } catch {
          setErreur('Impossible de charger les horaires.')
        } finally {
          setChargement(false)
        }
      }

      chargerParVille()
    }
  }, [])

  // ======================================================
  // ACTIVER LES NOTIFICATIONS DU NAVIGATEUR
  // ======================================================

  async function activerNotifications() {
    if (!('Notification' in window)) {
      setErreur(
        'Ton navigateur ne prend pas en charge les notifications.'
      )
      return
    }

    try {
      const resultat = await Notification.requestPermission()

      setPermission(resultat)

      if (resultat === 'granted') {
        new Notification('Wirdouna 🌙', {
          body: 'Les notifications sont activées. Tu recevras tes rappels des Askar.',
        })
      } else {
        setErreur(
          'Les notifications ne sont pas autorisées. Vérifie les paramètres de ton navigateur.'
        )
      }
    } catch {
      setErreur('Impossible d’activer les notifications.')
    }
  }

  // ======================================================
  // PROGRAMMER LES NOTIFICATIONS DE FAJR ET D'ASR
  // ======================================================

  useEffect(() => {
    if (
      !horaires ||
      permission !== 'granted' ||
      (!rappels.matin && !rappels.soir)
    ) {
      return
    }

    const minuteurs = []

    function programmerNotification(type, heure, titre, message) {
      const correspondance = String(heure).match(/\d{1,2}:\d{2}/)

      if (!correspondance) return

      const [heures, minutes] = correspondance[0]
        .split(':')
        .map(Number)

      // Dakar est en UTC+0.
      // On utilise UTC pour éviter un décalage lié au PC.
      const maintenant = new Date()

      const prochaineHeure = new Date(
        Date.UTC(
          maintenant.getUTCFullYear(),
          maintenant.getUTCMonth(),
          maintenant.getUTCDate(),
          heures,
          minutes,
          0,
          0
        )
      )

      if (prochaineHeure <= maintenant) {
        prochaineHeure.setUTCDate(
          prochaineHeure.getUTCDate() + 1
        )
      }

      const delai =
        prochaineHeure.getTime() - maintenant.getTime()

      const minuteur = window.setTimeout(() => {
        new Notification(titre, {
          body: message,
          tag: `wirdouna-${type}-${prochaineHeure.toISOString().slice(0, 10)}`,
        })
      }, delai)

      minuteurs.push(minuteur)
    }

    if (rappels.matin) {
      programmerNotification(
        'matin',
        horaires.Fajr,
        'Wirdouna – Askar du matin',
        'C’est le moment de commencer tes invocations du matin. Qu’Allah accepte ton rappel.'
      )
    }

    if (rappels.soir) {
      programmerNotification(
        'soir',
        horaires.Asr,
        'Wirdouna – Askar du soir',
        'C’est le moment de tes invocations du soir. Prends un instant pour ton rappel.'
      )
    }

    // Actualiser les horaires à 00 h 01, heure de Dakar.
    const maintenant = new Date()

    const prochaineActualisation = new Date(
      Date.UTC(
        maintenant.getUTCFullYear(),
        maintenant.getUTCMonth(),
        maintenant.getUTCDate() + 1,
        0,
        1,
        0,
        0
      )
    )

    const delaiActualisation =
      prochaineActualisation.getTime() - maintenant.getTime()

    const minuteurActualisation = window.setTimeout(async () => {
      try {
        const date = obtenirDateDakar()
        const params = obtenirParametres()

        let url

        if (
          localisation?.latitude != null &&
          localisation?.longitude != null
        ) {
          params.set('latitude', localisation.latitude)
          params.set('longitude', localisation.longitude)

          url =
            `https://api.aladhan.com/v1/timings/${date}?${params.toString()}`
        } else if (localisation?.ville && localisation?.pays) {
          params.set('city', localisation.ville)
          params.set('country', localisation.pays)

          url =
            `https://api.aladhan.com/v1/timingsByCity/${date}?${params.toString()}`
        }

        if (url) {
          const resultat = await recupererResultat(url)
          setHoraires(resultat.timings)
        }
      } catch {
        console.error('Actualisation des horaires impossible.')
      }
    }, delaiActualisation)

    minuteurs.push(minuteurActualisation)

    return () => {
      minuteurs.forEach((minuteur) => {
        window.clearTimeout(minuteur)
      })
    }
  }, [horaires, rappels, permission, localisation])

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

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>
            Localisation et horaires
          </h2>

          <p style={styles.description}>
            Wirdouna utilise ta localisation pour calculer les heures
            de Fajr et d'Asr.
          </p>

          {localisation && (
            <div style={styles.locationBox}>
              <strong>Localisation enregistrée</strong>

              <p style={styles.locationText}>
                {localisation.ville}, {localisation.pays}
              </p>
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
                Calcul : Ligue islamique mondiale (Fajr 18°,
                Isha 17°). Asr standard, ombre simple.
                Fuseau horaire : Dakar (UTC+0).
              </p>

              <p style={styles.note}>
                Les horaires peuvent présenter quelques minutes
                de différence avec le calendrier du CERFI ou
                celui de ta mosquée locale.
              </p>
            </div>
          )}
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>
            Notifications automatiques
          </h2>

          <p style={styles.description}>
            Autorise les notifications pour recevoir les rappels
            de Wirdouna.
          </p>

          <div style={styles.permissionBox}>
            <strong>État des notifications :</strong>

            <p style={styles.permissionText}>
              {permission === 'granted'
                ? 'Notifications autorisées'
                : permission === 'denied'
                  ? 'Notifications bloquées dans le navigateur'
                  : permission === 'indisponible'
                    ? 'Notifications non prises en charge'
                    : 'Autorisation non encore accordée'}
            </p>

            {permission !== 'granted' && (
              <button
                type="button"
                style={styles.mainButton}
                onClick={activerNotifications}
              >
                Autoriser les notifications
              </button>
            )}

            {permission === 'granted' && (
              <p style={styles.success}>
                ✓ Les notifications sont autorisées.
              </p>
            )}
          </div>

          <div style={styles.item}>
            <div>
              <strong>Askar du matin</strong>
              <p style={styles.smallText}>
                Notification à l'heure de Fajr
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
                Notification à l'heure d'Asr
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
            Pour cette première version, Wirdouna doit rester
            ouvert dans le navigateur pour programmer les rappels.
          </p>
        </div>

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

  success: {
    color: '#9CD6A8',
    fontSize: '13px',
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
