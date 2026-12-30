import { getToken } from 'firebase/messaging'

import {
  messagingPromise,
  assurerConnexionAnonyme,
  db
} from './firebase'

import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from 'firebase/firestore'

// ======================================================
// ÉVITER QU'UNE OPÉRATION RESTE BLOQUÉE INDÉFINIMENT
// ======================================================

function avecDelai(promesse, duree, nomEtape) {
  return Promise.race([
    promesse,
    new Promise((_, reject) => {
      setTimeout(() => {
        reject(
          new Error(`Délai dépassé pendant cette étape : ${nomEtape}.`)
        )
      }, duree)
    })
  ])
}

// ======================================================
// RÉCUPÉRER LES PARAMÈTRES DE L'APPAREIL
// ======================================================

function lireParametresAppareil() {
  let localisation = null
  let rappels = { matin: true, soir: true }
  let asr = '0'

  try {
    localisation = JSON.parse(
      localStorage.getItem('wirdouna-localisation') || 'null'
    )

    rappels = JSON.parse(
      localStorage.getItem('wirdouna-rappels') ||
      '{"matin":true,"soir":true}'
    )

    asr = localStorage.getItem('wirdouna-asr') || '0'
  } catch (erreur) {
    console.error('Erreur lecture des paramètres :', erreur)
  }

  return { localisation, rappels, asr }
}

// ======================================================
// OBTENIR UNE DATE POUR UN FUSEAU HORAIRE
// ======================================================

function obtenirDate(fuseau = 'UTC') {
  const morceaux = new Intl.DateTimeFormat('fr-FR', {
    timeZone: fuseau,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).formatToParts(new Date())

  const jour = morceaux.find(p => p.type === 'day').value
  const mois = morceaux.find(p => p.type === 'month').value
  const annee = morceaux.find(p => p.type === 'year').value

  return {
    api: `${jour}-${mois}-${annee}`,
    firestore: `${annee}-${mois}-${jour}`
  }
}

// ======================================================
// RÉCUPÉRER LES HORAIRES DE PRIÈRE AVEC ALADHAN
// ======================================================

async function recupererHoraires(url) {
  const reponse = await fetch(url)

  if (!reponse.ok) {
    throw new Error('Impossible de contacter le service des horaires.')
  }

  const resultat = await reponse.json()

  if (resultat.code !== 200 || !resultat.data?.timings) {
    throw new Error('Les horaires de prière sont indisponibles.')
  }

  return resultat.data
}

// ======================================================
// ENREGISTRER LOCALISATION ET HORAIRES
// ======================================================

async function enregistrerConfiguration(
  nouvelleLocalisation,
  horaires,
  fuseauHoraire
) {
  const utilisateur = await avecDelai(
    assurerConnexionAnonyme(),
    15000,
    'connexion Firebase'
  )

  const parametres = lireParametresAppareil()

  const localisationComplete = {
    ...nouvelleLocalisation,
    fuseauHoraire
  }

  const date = obtenirDate(fuseauHoraire)

  const horairesJour = {
    fajr: String(horaires.Fajr).split(' ')[0],
    asr: String(horaires.Asr).split(' ')[0],
    date: date.firestore
  }

  // Sauvegarde sur cet appareil.
  localStorage.setItem(
    'wirdouna-localisation',
    JSON.stringify(localisationComplete)
  )

  // Enregistrement dans Firestore.
  await avecDelai(
    setDoc(
      doc(db, 'devices', utilisateur.uid),
      {
        localisation: localisationComplete,
        horairesJour,
        rappels: parametres.rappels,
        asr: parametres.asr,
        derniereMiseAJour: serverTimestamp()
      },
      { merge: true }
    ),
    15000,
    'enregistrement des horaires dans Firestore'
  )

  console.log('Localisation et horaires synchronisés.')

  return {
    success: true,
    localisation: localisationComplete,
    horaires: horairesJour
  }
}

// ======================================================
// VÉRIFIER SI L'APPAREIL EST DÉJÀ ENREGISTRÉ
// ======================================================

export async function verifierAppareilEnregistre() {
  try {
    const utilisateur = await avecDelai(
      assurerConnexionAnonyme(),
      15000,
      'connexion Firebase pour la vérification'
    )

    const resultat = await avecDelai(
      getDoc(doc(db, 'devices', utilisateur.uid)),
      15000,
      'lecture de l’appareil dans Firestore'
    )

    if (!resultat.exists()) {
      return false
    }

    const appareil = resultat.data()

    return (
      appareil.notificationsAutorisees === true &&
      typeof appareil.token === 'string' &&
      appareil.token.length > 0
    )
  } catch (erreur) {
    console.error('Erreur vérification de l’appareil :', erreur)
    return false
  }
}

// ======================================================
// SYNCHRONISER LES PARAMÈTRES AVEC FIREBASE
// ======================================================

export async function synchroniserParametresNotifications() {
  try {
    console.log('Synchronisation des paramètres...')

    const utilisateur = await avecDelai(
      assurerConnexionAnonyme(),
      15000,
      'connexion Firebase'
    )

    const parametres = lireParametresAppareil()

    await avecDelai(
      setDoc(
        doc(db, 'devices', utilisateur.uid),
        {
          localisation: parametres.localisation,
          rappels: parametres.rappels,
          asr: parametres.asr,
          derniereMiseAJour: serverTimestamp()
        },
        { merge: true }
      ),
      15000,
      'enregistrement des paramètres'
    )

    console.log('Paramètres synchronisés.')

    return {
      success: true,
      message: 'Les paramètres ont été synchronisés.'
    }
  } catch (erreur) {
    console.error('Erreur de synchronisation :', erreur)

    return {
      success: false,
      message: erreur.message ||
        'Impossible de synchroniser les paramètres.'
    }
  }
}

// ======================================================
// ACTIVER LES NOTIFICATIONS WIRDOUNA
// ======================================================

export async function activerNotifications() {
  try {
    console.log('Étape 1 : vérification du navigateur.')

    if (!('Notification' in window)) {
      return {
        success: false,
        message: 'Ton navigateur ne prend pas en charge les notifications.'
      }
    }

    if (!('serviceWorker' in navigator)) {
      return {
        success: false,
        message: 'Les notifications ne sont pas disponibles sur cet appareil.'
      }
    }

    const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY

    if (!vapidKey) {
      return {
        success: false,
        message: 'La configuration des notifications est incomplète.'
      }
    }

    console.log('Étape 2 : demande d’autorisation.')

    let permission = Notification.permission

    if (permission !== 'granted') {
      permission = await Notification.requestPermission()
    }

    if (permission !== 'granted') {
      return {
        success: false,
        message: 'Tu n’as pas autorisé les notifications.'
      }
    }

    console.log('Autorisation accordée.')

    console.log('Étape 3 : connexion Firebase.')

    const utilisateur = await avecDelai(
      assurerConnexionAnonyme(),
      15000,
      'connexion Firebase'
    )

    console.log('Étape 4 : préparation de Firebase Messaging.')

    const messaging = await avecDelai(
      messagingPromise,
      15000,
      'préparation de Firebase Messaging'
    )

    if (!messaging) {
      return {
        success: false,
        message: 'Les notifications Firebase ne sont pas compatibles avec cet appareil.'
      }
    }

    console.log('Étape 5 : vérification du service worker.')

    const inscription = await avecDelai(
      navigator.serviceWorker.ready,
      15000,
      'chargement du service worker'
    )

    console.log('Étape 6 : récupération du jeton.')

    const token = await avecDelai(
      getToken(messaging, {
        vapidKey,
        serviceWorkerRegistration: inscription
      }),
      20000,
      'récupération du jeton de notification'
    )

    if (!token) {
      return {
        success: false,
        message: 'Impossible de récupérer le jeton de notification.'
      }
    }

    console.log('Jeton récupéré.')

    console.log('Étape 7 : enregistrement de cet appareil.')

    const parametres = lireParametresAppareil()

    await avecDelai(
      setDoc(
        doc(db, 'devices', utilisateur.uid),
        {
          token,
          plateforme: 'web',
          notificationsAutorisees: true,
          localisation: parametres.localisation,
          rappels: parametres.rappels,
          asr: parametres.asr,
          derniereMiseAJour: serverTimestamp()
        },
        { merge: true }
      ),
      15000,
      'enregistrement de l’appareil dans Firestore'
    )

    console.log('Activation des notifications terminée.')

    return {
      success: true,
      message: 'Les notifications sont activées et cet appareil est enregistré.'
    }

  } catch (erreur) {
    console.error('Erreur notifications Wirdouna :', erreur)

    return {
      success: false,
      message: erreur.message ||
        'Une erreur est survenue pendant l’activation des notifications.'
    }
  }
}

// ======================================================
// DÉTECTER AUTOMATIQUEMENT LA LOCALISATION
// ======================================================

function obtenirPositionGPS() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('La géolocalisation n’est pas disponible.'))
      return
    }

    navigator.geolocation.getCurrentPosition(
      position => resolve(position),
      () => reject(
        new Error('Localisation refusée ou indisponible.')
      ),
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 300000
      }
    )
  })
}

// ======================================================
// RETROUVER LA VILLE À PARTIR DES COORDONNÉES
// ======================================================

async function trouverVille(latitude, longitude) {
  try {
    const url =
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2` +
      `&lat=${latitude}&lon=${longitude}`

    const reponse = await fetch(url)

    if (!reponse.ok) {
      throw new Error('Géolocalisation de la ville indisponible.')
    }

    const resultat = await reponse.json()
    const adresse = resultat.address || {}

    return {
      ville:
        adresse.city ||
        adresse.town ||
        adresse.village ||
        adresse.municipality ||
        adresse.county ||
        'Position actuelle',

      pays: adresse.country || 'Pays inconnu'
    }
  } catch (erreur) {
    console.warn('Impossible de retrouver le nom de la ville :', erreur)

    return {
      ville: 'Position actuelle',
      pays: 'Pays inconnu'
    }
  }
}

// ======================================================
// CALCULER LES HORAIRES PAR COORDONNÉES GPS
// ======================================================

export async function configurerLocalisationAutomatique() {
  try {
    console.log('Étape 8 : demande de localisation.')

    const position = await obtenirPositionGPS()

    const latitude = position.coords.latitude
    const longitude = position.coords.longitude

    console.log('Position GPS récupérée.')

    const lieu = await trouverVille(latitude, longitude)

    const parametres = lireParametresAppareil()

    const fuseauInitial =
      Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'

    let date = obtenirDate(fuseauInitial)

    const options = new URLSearchParams({
      latitude: String(latitude),
      longitude: String(longitude),
      school: parametres.asr
    })

    let url =
      `https://api.aladhan.com/v1/timings/${date.api}?${options.toString()}`

    let resultat = await recupererHoraires(url)

    const fuseauAPI = resultat.meta?.timezone || fuseauInitial

    const dateLocale = obtenirDate(fuseauAPI)

    if (dateLocale.api !== date.api) {
      date = dateLocale

      url =
        `https://api.aladhan.com/v1/timings/${date.api}?${options.toString()}`

      resultat = await recupererHoraires(url)
    }

    const fuseauFinal = resultat.meta?.timezone || fuseauAPI

    await enregistrerConfiguration(
      {
        latitude,
        longitude,
        ville: lieu.ville,
        pays: lieu.pays
      },
      resultat.timings,
      fuseauFinal
    )

    return {
      success: true,
      message: `Localisation configurée : ${lieu.ville}, ${lieu.pays}.`,
      localisation: lieu
    }

  } catch (erreur) {
    console.error('Erreur de configuration de la localisation :', erreur)

    return {
      success: false,
      message: erreur.message ||
        'Impossible de configurer automatiquement la localisation.'
    }
  }
}

// ======================================================
// CONFIGURER MANUELLEMENT UNE VILLE
// ======================================================

export async function configurerLocalisationParVille(ville, pays) {
  try {
    if (!ville?.trim() || !pays?.trim()) {
      return {
        success: false,
        message: 'Saisis une ville et un pays.'
      }
    }

    const parametres = lireParametresAppareil()

    const fuseauInitial =
      Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'

    let date = obtenirDate(fuseauInitial)

    const options = new URLSearchParams({
      city: ville.trim(),
      country: pays.trim(),
      school: parametres.asr
    })

    let url =
      `https://api.aladhan.com/v1/timingsByCity/${date.api}?${options.toString()}`

    let resultat = await recupererHoraires(url)

    const fuseauAPI = resultat.meta?.timezone || fuseauInitial

    const dateLocale = obtenirDate(fuseauAPI)

    if (dateLocale.api !== date.api) {
      date = dateLocale

      url =
        `https://api.aladhan.com/v1/timingsByCity/${date.api}?${options.toString()}`

      resultat = await recupererHoraires(url)
    }

    const fuseauFinal = resultat.meta?.timezone || fuseauAPI

    await enregistrerConfiguration(
      {
        ville: ville.trim(),
        pays: pays.trim()
      },
      resultat.timings,
      fuseauFinal
    )

    return {
      success: true,
      message: `Horaires configurés pour ${ville}, ${pays}.`
    }

  } catch (erreur) {
    console.error('Erreur de configuration manuelle :', erreur)

    return {
      success: false,
      message: erreur.message ||
        'Impossible de trouver les horaires pour cette ville.'
    }
  }
}