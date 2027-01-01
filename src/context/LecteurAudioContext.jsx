
import {
  createContext,
  useContext,
  useRef,
  useState,
  useEffect
} from 'react'

import {
  useNavigate,
  useLocation
} from 'react-router-dom'

// ======================================================
// 1. CRÉATION DU CONTEXTE AUDIO
// ======================================================

const LecteurAudioContext = createContext(null)

export function useLecteurAudio() {
  return useContext(LecteurAudioContext)
}

const API_CORAN = 'https://api.mp3quran.net/v4'

// Noms des 114 sourates dans l'ordre du Coran.
const NOMS_SOURATES = [
  'Al-Fatiha',
  'Al-Baqara',
  'Al-Imran',
  'An-Nisa',
  'Al-Maida',
  'Al-Anam',
  'Al-Araf',
  'Al-Anfal',
  'At-Tawba',
  'Yunus',
  'Hud',
  'Yusuf',
  'Ar-Rad',
  'Ibrahim',
  'Al-Hijr',
  'An-Nahl',
  'Al-Isra',
  'Al-Kahf',
  'Maryam',
  'Ta-Ha',
  'Al-Anbiya',
  'Al-Hajj',
  'Al-Muminun',
  'An-Nur',
  'Al-Furqan',
  'Ash-Shuara',
  'An-Naml',
  'Al-Qasas',
  'Al-Ankabut',
  'Ar-Rum',
  'Luqman',
  'As-Sajda',
  'Al-Ahzab',
  'Saba',
  'Fatir',
  'Ya-Sin',
  'As-Saffat',
  'Sad',
  'Az-Zumar',
  'Ghafir',
  'Fussilat',
  'Ash-Shura',
  'Az-Zukhruf',
  'Ad-Dukhan',
  'Al-Jathiya',
  'Al-Ahqaf',
  'Muhammad',
  'Al-Fath',
  'Al-Hujurat',
  'Qaf',
  'Adh-Dhariyat',
  'At-Tur',
  'An-Najm',
  'Al-Qamar',
  'Ar-Rahman',
  'Al-Waqia',
  'Al-Hadid',
  'Al-Mujadila',
  'Al-Hashr',
  'Al-Mumtahana',
  'As-Saff',
  'Al-Jumua',
  'Al-Munafiqun',
  'At-Taghabun',
  'At-Talaq',
  'At-Tahrim',
  'Al-Mulk',
  'Al-Qalam',
  'Al-Haqqa',
  'Al-Maarij',
  'Nuh',
  'Al-Jinn',
  'Al-Muzzammil',
  'Al-Muddaththir',
  'Al-Qiyama',
  'Al-Insan',
  'Al-Mursalat',
  'An-Naba',
  'An-Naziat',
  'Abasa',
  'At-Takwir',
  'Al-Infitar',
  'Al-Mutaffifin',
  'Al-Inshiqaq',
  'Al-Buruj',
  'At-Tariq',
  'Al-Ala',
  'Al-Ghashiya',
  'Al-Fajr',
  'Al-Balad',
  'Ash-Shams',
  'Al-Layl',
  'Ad-Duha',
  'Ash-Sharh',
  'At-Tin',
  'Al-Alaq',
  'Al-Qadr',
  'Al-Bayyina',
  'Az-Zalzala',
  'Al-Adiyat',
  'Al-Qaria',
  'At-Takathur',
  'Al-Asr',
  'Al-Humaza',
  'Al-Fil',
  'Quraysh',
  'Al-Maun',
  'Al-Kawthar',
  'Al-Kafirun',
  'An-Nasr',
  'Al-Masad',
  'Al-Ikhlas',
  'Al-Falaq',
  'An-Nas'
]

// Récupérer le véritable nom à partir du numéro.
function obtenirNomSourate(numero) {
  const index = Number(numero) - 1

  return NOMS_SOURATES[index] || `Sourate ${numero}`
}

async function appelerAPI(url) {
  const reponse = await fetch(url)

  if (!reponse.ok) {
    throw new Error(
      `Erreur du serveur audio : ${reponse.status}`
    )
  }

  return await reponse.json()
}

// ======================================================
// 2. FOURNISSEUR DU LECTEUR AUDIO
// ======================================================

export function LecteurAudioProvider({ children }) {
  const audioRef = useRef(null)
  const changementEnCours = useRef(false)
  const lectureAutomatique = useRef(true)

  const navigate = useNavigate()
  const location = useLocation()

  const [piste, setPiste] = useState(null)

  const [enLecture, setEnLecture] = useState(false)
  const [chargement, setChargement] = useState(false)
  const [erreurAudio, setErreurAudio] = useState('')

  const [tempsActuel, setTempsActuel] = useState(0)
  const [duree, setDuree] = useState(0)

  const [versetActuel, setVersetActuel] = useState(null)

  const [photoIndisponible, setPhotoIndisponible] = useState(false)

  // ====================================================
  // 3. INFORMATIONS MULTIMÉDIAS DU TÉLÉPHONE
  // ====================================================

  useEffect(() => {
    if (
      typeof navigator === 'undefined' ||
      !('mediaSession' in navigator)
    ) {
      return
    }

    const mediaSession = navigator.mediaSession

    if (!piste) {
      mediaSession.metadata = null
      mediaSession.playbackState = 'none'
      return
    }

    // Nom réel de la sourate.
    const titreSourate =
      piste.nomSourate ||
      (
        piste.numeroSourate
          ? obtenirNomSourate(piste.numeroSourate)
          : null
      ) ||
      piste.titre ||
      'Lecture du Coran'

    const nomRecitant = piste.recitant || 'Récitant'
    const imageCouverture = piste.photo || '/pwa-192.png'

    if ('MediaMetadata' in window) {
      mediaSession.metadata = new window.MediaMetadata({
        title: titreSourate,
        artist: nomRecitant,
        album: 'Wirdouna - Le Saint Coran',

        artwork: [
          {
            src: imageCouverture,
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: imageCouverture,
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      })
    }

    mediaSession.playbackState =
      enLecture ? 'playing' : 'paused'

    // ==================================================
    // COMMANDES DEPUIS L'ÉCRAN VERROUILLÉ
    // ==================================================

    // Lecture.
    try {
      mediaSession.setActionHandler('play', () => {
        audioRef.current?.play().catch((erreur) => {
          console.error('Lecture impossible :', erreur)
        })
      })
    } catch (erreur) {
      console.warn('Commande play indisponible.')
    }

    // Pause.
    try {
      mediaSession.setActionHandler('pause', () => {
        audioRef.current?.pause()
      })
    } catch (erreur) {
      console.warn('Commande pause indisponible.')
    }

    // Sourate précédente.
    try {
      mediaSession.setActionHandler('previoustrack', () => {
        souratePrecedente()
      })
    } catch (erreur) {
      console.warn('Commande précédente indisponible.')
    }

    // Sourate suivante.
    try {
      mediaSession.setActionHandler('nexttrack', () => {
        sourateSuivante()
      })
    } catch (erreur) {
      console.warn('Commande suivante indisponible.')
    }

    // Reculer de 10 secondes.
    try {
      mediaSession.setActionHandler('seekbackward', (details) => {
        const audio = audioRef.current

        if (!audio) return

        const intervalle = details.seekOffset || 10

        audio.currentTime = Math.max(
          0,
          audio.currentTime - intervalle
        )
      })
    } catch (erreur) {
      console.warn('Commande de retour indisponible.')
    }

    // Avancer de 10 secondes.
    try {
      mediaSession.setActionHandler('seekforward', (details) => {
        const audio = audioRef.current

        if (!audio) return

        const intervalle = details.seekOffset || 10

        audio.currentTime = Math.min(
          audio.duration || Infinity,
          audio.currentTime + intervalle
        )
      })
    } catch (erreur) {
      console.warn('Commande d avance indisponible.')
    }

    // Déplacer la barre de progression.
    try {
      mediaSession.setActionHandler('seekto', (details) => {
        const audio = audioRef.current

        if (!audio || !Number.isFinite(details.seekTime)) {
          return
        }

        audio.currentTime = details.seekTime
      })
    } catch (erreur) {
      console.warn('Commande de position indisponible.')
    }

    // Nettoyage des commandes.
    return () => {
      const actions = [
        'play',
        'pause',
        'previoustrack',
        'nexttrack',
        'seekbackward',
        'seekforward',
        'seekto'
      ]

      actions.forEach((action) => {
        try {
          mediaSession.setActionHandler(action, null)
        } catch (erreur) {
          // Certaines commandes ne sont pas disponibles
          // sur tous les téléphones.
        }
      })
    }
  }, [piste, enLecture])

  // ====================================================
  // 4. LANCER UNE NOUVELLE PISTE
  // ====================================================

  function lirePiste(nouvellePiste) {
    if (!nouvellePiste?.url) {
      setErreurAudio('Adresse audio indisponible.')
      return
    }

    if (audioRef.current) {
      audioRef.current.pause()
    }

    lectureAutomatique.current = true

    setErreurAudio('')
    setTempsActuel(0)
    setDuree(0)
    setVersetActuel(null)
    setChargement(true)
    setEnLecture(false)
    setPhotoIndisponible(false)

    // Ajouter automatiquement le vrai nom de la sourate
    // si le numéro est fourni par la page de lecture.
    const pisteAvecNom = {
      ...nouvellePiste,

      nomSourate:
        nouvellePiste.nomSourate ||
        (
          nouvellePiste.numeroSourate
            ? obtenirNomSourate(nouvellePiste.numeroSourate)
            : null
        ) ||
        nouvellePiste.titre
    }

    setPiste(pisteAvecNom)
  }

  // ====================================================
  // 5. RÉCUPÉRER UNE SOURATE POUR LE MÊME RÉCITANT
  // ====================================================

  async function recupererPisteSourate(numeroSourate) {
    if (!piste?.session) {
      throw new Error(
        'Les informations du récitant sont indisponibles.'
      )
    }

    const session = piste.session

    const urlDisponibilite =
      `${API_CORAN}/recitations?reciter=${encodeURIComponent(session.codeRecitantAPI)}&has=ayah_timings&surah=${numeroSourate}&all=true`

    const resultatDisponibilite =
      await appelerAPI(urlDisponibilite)

    const recitations = resultatDisponibilite.data || []

    const recitation = recitations.find((element) => {
      return (
        element.code &&
        element.has_ayah_timings === true &&
        Array.isArray(element.coverage?.surahs) &&
        element.coverage.surahs.includes(numeroSourate)
      )
    })

    if (!recitation) {
      throw new Error(
        'Ce récitant ne possède pas de récitation synchronisée pour cette sourate.'
      )
    }

    const codeRecitation = recitation.code

    const urlAudio =
      `${API_CORAN}/recitations/${codeRecitation}/surahs/${numeroSourate}`

    const resultatAudio = await appelerAPI(urlAudio)

    const lienAudio =
      resultatAudio.data?.files?.original?.url

    if (!lienAudio) {
      throw new Error('Le fichier audio est indisponible.')
    }

    const urlMinutages =
      `${API_CORAN}/recitations/${codeRecitation}/surahs/${numeroSourate}/ayah-timings`

    const resultatMinutages =
      await appelerAPI(urlMinutages)

    const minutages = resultatMinutages.data?.ayahs

    if (!Array.isArray(minutages) || minutages.length === 0) {
      throw new Error(
        'Les minutages de cette sourate sont indisponibles.'
      )
    }

    const minutagesValides = minutages.filter((ligne) => {
      return (
        Array.isArray(ligne) &&
        ligne.length >= 3 &&
        Number.isFinite(Number(ligne[0])) &&
        Number.isFinite(Number(ligne[1])) &&
        Number.isFinite(Number(ligne[2]))
      )
    })

    if (minutagesValides.length === 0) {
      throw new Error('Les minutages reçus sont invalides.')
    }

    // Récupérer le nom réel de la sourate.
    const nomSourate = obtenirNomSourate(numeroSourate)

    return {
      url: lienAudio,

      // Nom utilisé dans le mini-lecteur et sur le téléphone.
      titre: `Sourate ${nomSourate}`,
      nomSourate,

      recitant: session.nomComplet,
      photo: session.photo,
      minutages: minutagesValides,
      numeroSourate,
      codeRecitation,
      session
    }
  }

  // ====================================================
  // 6. PASSER À LA SOURATE PRÉCÉDENTE OU SUIVANTE
  // ====================================================

  async function changerSourate(deplacement) {
    if (
      !piste ||
      !piste.numeroSourate ||
      changementEnCours.current
    ) {
      return
    }

    const nouvelleSourate =
      piste.numeroSourate + deplacement

    if (nouvelleSourate < 1 || nouvelleSourate > 114) {
      return
    }

    changementEnCours.current = true
    lectureAutomatique.current = true

    setChargement(true)
    setErreurAudio('')
    setEnLecture(false)

    try {
      const nouvellePiste =
        await recupererPisteSourate(nouvelleSourate)

      setTempsActuel(0)
      setDuree(0)
      setVersetActuel(null)
      setPhotoIndisponible(false)

      setPiste(nouvellePiste)
    } catch (erreur) {
      console.error(
        'Impossible de changer de sourate :',
        erreur
      )

      lectureAutomatique.current = false
      setChargement(false)
      setEnLecture(false)

      setErreurAudio(
        erreur.message ||
        'Impossible de charger cette sourate.'
      )
    } finally {
      changementEnCours.current = false
    }
  }

  function souratePrecedente() {
    changerSourate(-1)
  }

  function sourateSuivante() {
    changerSourate(1)
  }

  // ====================================================
  // 7. LECTURE ET PAUSE
  // ====================================================

  async function basculerLecture() {
    const audio = audioRef.current

    if (!audio || !piste || chargement) return

    if (audio.paused) {
      try {
        await audio.play()
        setErreurAudio('')
      } catch (erreur) {
        console.error('Erreur audio :', erreur)

        setErreurAudio(
          'Impossible de démarrer cet audio.'
        )
      }
    } else {
      audio.pause()
    }
  }

  // ====================================================
  // 8. FERMER LE LECTEUR
  // ====================================================

  function fermerLecteur() {
    const audio = audioRef.current

    if (audio) {
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
    }

    lectureAutomatique.current = false

    setPiste(null)
    setEnLecture(false)
    setChargement(false)
    setErreurAudio('')
    setTempsActuel(0)
    setDuree(0)
    setVersetActuel(null)
    setPhotoIndisponible(false)
  }

  // ====================================================
  // 9. SYNCHRONISATION DES VERSETS
  // ====================================================

  function actualiserTemps() {
    const audio = audioRef.current

    if (!audio) return

    const temps = audio.currentTime

    setTempsActuel(temps)
    setDuree(audio.duration || 0)

    // Synchroniser la progression avec le téléphone.
    if (
      typeof navigator !== 'undefined' &&
      navigator.mediaSession &&
      Number.isFinite(audio.duration) &&
      audio.duration > 0 &&
      typeof navigator.mediaSession.setPositionState === 'function'
    ) {
      try {
        navigator.mediaSession.setPositionState({
          duration: audio.duration,
          playbackRate: audio.playbackRate || 1,
          position: Math.min(
            audio.currentTime,
            audio.duration
          )
        })
      } catch (erreur) {
        // La progression reste fonctionnelle.
      }
    }

    const minutages = piste?.minutages

    if (!Array.isArray(minutages) || minutages.length === 0) {
      setVersetActuel(null)
      return
    }

    const tempsMs = temps * 1000

    const versetEnCours = minutages.find((element) => {
      const debut = Number(element[1])
      const fin = Number(element[2])

      return tempsMs >= debut && tempsMs < fin
    })

    setVersetActuel(
      versetEnCours ? Number(versetEnCours[0]) : null
    )
  }

  // ====================================================
  // 10. CHANGER LA POSITION DE L'AUDIO
  // ====================================================

  function changerTemps(valeur) {
    const audio = audioRef.current

    if (!audio) return

    audio.currentTime = Number(valeur)

    setTempsActuel(Number(valeur))

    actualiserTemps()
  }

  // ====================================================
  // 11. AUDIO PRÊT : DÉMARRER AUTOMATIQUEMENT
  // ====================================================

  function audioPret() {
    setChargement(false)

    const audio = audioRef.current

    if (!audio || !lectureAutomatique.current) return

    lectureAutomatique.current = false

    audio.play().catch((erreur) => {
      console.error('Lecture audio impossible :', erreur)

      setEnLecture(false)

      setErreurAudio(
        'La lecture a été bloquée ou le fichier est indisponible.'
      )
    })
  }

  // ====================================================
  // 12. DURÉE AUDIO DISPONIBLE
  // ====================================================

  function audioCharge() {
    const audio = audioRef.current

    if (!audio) return

    setDuree(audio.duration || 0)
    setChargement(false)
  }

  // ====================================================
  // 13. FIN D'UNE SOURATE
  // ====================================================

  function audioTermine() {
    setEnLecture(false)
    setVersetActuel(null)

    if (
      piste?.numeroSourate &&
      piste.numeroSourate < 114
    ) {
      sourateSuivante()
    }
  }

  // ====================================================
  // 14. FORMATER LE TEMPS
  // ====================================================

  function formaterTemps(secondes) {
    if (!Number.isFinite(secondes)) return '0:00'

    const heures = Math.floor(secondes / 3600)
    const minutes = Math.floor((secondes % 3600) / 60)
    const reste = Math.floor(secondes % 60)

    if (heures > 0) {
      return `${heures}:${String(minutes).padStart(2, '0')}:${String(reste).padStart(2, '0')}`
    }

    return `${minutes}:${String(reste).padStart(2, '0')}`
  }

  // ====================================================
  // 15. RETOURNER MANUELLEMENT À LA SOURATE
  // ====================================================

  function retournerALaSourate() {
    if (piste?.numeroSourate) {
      navigate(
        `/lecture-sourate/${piste.numeroSourate}`
      )
    }
  }

  // ====================================================
  // 16. AFFICHAGE DU MINI-LECTEUR SELON LA PAGE
  // ====================================================

  const estSurPageLecture =
    location.pathname.startsWith('/lecture-sourate/')

  // ====================================================
  // 17. FOURNIR LES INFORMATIONS AUX AUTRES COMPOSANTS
  // ====================================================

  return (
    <LecteurAudioContext.Provider
      value={{
        piste,
        enLecture,
        chargement,
        erreurAudio,
        tempsActuel,
        duree,
        versetActuel,
        lirePiste,
        basculerLecture,
        changerTemps,
        fermerLecteur,
        souratePrecedente,
        sourateSuivante,
        retournerALaSourate
      }}
    >
      {children}

      {/* Lecteur audio unique et permanent */}
      <audio
        ref={audioRef}
        src={piste?.url || undefined}
        preload="auto"
        onCanPlay={audioPret}
        onLoadedMetadata={audioCharge}
        onTimeUpdate={actualiserTemps}
        onPlay={() => setEnLecture(true)}
        onPause={() => setEnLecture(false)}
        onEnded={audioTermine}
        onWaiting={() => setChargement(true)}
        onError={() => {
          setChargement(false)
          setEnLecture(false)
          setErreurAudio(
            'Ce fichier audio ne peut pas être lu.'
          )
        }}
      />

      {/* MINI-LECTEUR */}
      {piste && !estSurPageLecture && (
        <div style={styles.lecteur}>
          {/* Photo du récitant */}
          <button
            type="button"
            onClick={retournerALaSourate}
            style={styles.boutonRetourSourate}
            aria-label="Retourner à la sourate en cours"
          >
            {piste.photo && !photoIndisponible ? (
              <img
                src={piste.photo}
                alt={piste.recitant || 'Récitant'}
                style={styles.imageRecitant}
                onError={() => setPhotoIndisponible(true)}
              />
            ) : (
              <span style={styles.imageInitiales}>
                {piste.recitant
                  ? piste.recitant
                      .split(' ')
                      .map((mot) => mot[0])
                      .slice(0, 2)
                      .join('')
                      .toUpperCase()
                  : 'W'}
              </span>
            )}
          </button>

          {/* Informations de la sourate et du récitant */}
          <button
            type="button"
            onClick={retournerALaSourate}
            style={styles.informations}
          >
            <span style={styles.titre}>
              {piste.nomSourate ||
                (
                  piste.numeroSourate
                    ? obtenirNomSourate(piste.numeroSourate)
                    : null
                ) ||
                piste.titre ||
                'Lecture du Coran'}
            </span>

            <span style={styles.recitant}>
              {piste.recitant || 'Récitant'}
            </span>

            {erreurAudio && (
              <span style={styles.erreur}>
                {erreurAudio}
              </span>
            )}

            {chargement && !erreurAudio && (
              <span style={styles.chargement}>
                Chargement...
              </span>
            )}
          </button>

          {/* Commandes */}
          <div style={styles.commandes}>
            <button
              type="button"
              onClick={souratePrecedente}
              disabled={
                chargement ||
                piste.numeroSourate <= 1
              }
              style={styles.boutonNavigation}
              aria-label="Sourate précédente"
            >
              |◁
            </button>

            <button
              type="button"
              onClick={basculerLecture}
              disabled={chargement}
              style={styles.boutonLecture}
              aria-label={
                enLecture ? 'Mettre en pause' : 'Reprendre'
              }
            >
              {chargement ? '…' : enLecture ? 'Ⅱ' : '▶'}
            </button>

            <button
              type="button"
              onClick={sourateSuivante}
              disabled={
                chargement ||
                piste.numeroSourate >= 114
              }
              style={styles.boutonNavigation}
              aria-label="Sourate suivante"
            >
              ▷|
            </button>

            <button
              type="button"
              onClick={fermerLecteur}
              style={styles.boutonFermer}
              aria-label="Fermer le lecteur"
            >
              ×
            </button>
          </div>

          {/* Barre de progression */}
          <div style={styles.zoneProgression}>
            <span>
              {formaterTemps(tempsActuel)}
            </span>

            <input
              type="range"
              min="0"
              max={duree || 0}
              step="1"
              value={Math.min(tempsActuel, duree || 0)}
              onChange={(e) => changerTemps(e.target.value)}
              disabled={!duree}
              aria-label="Progression de la lecture"
              style={styles.progression}
            />

            <span>
              {formaterTemps(duree)}
            </span>
          </div>
        </div>
      )}
    </LecteurAudioContext.Provider>
  )
}

// ======================================================
// 18. DESIGN DU MINI-LECTEUR : IDENTITÉ WIRD OUNA
// ======================================================

const styles = {
  lecteur: {
    position: 'fixed',
    left: '12px',
    right: '12px',
    bottom: '85px',
    zIndex: 9999,

    background: `
      linear-gradient(
        135deg,
        rgba(23, 103, 67, 0.97),
        rgba(7, 49, 32, 0.98)
      )
    `,

    border: '1px solid rgba(214,182,109,0.48)',
    borderRadius: '20px',
    padding: '10px 12px 7px',

    display: 'grid',
    gridTemplateColumns: '42px minmax(0, 1fr) auto',
    alignItems: 'center',

    columnGap: '10px',
    rowGap: '5px',

    boxShadow: `
      0 8px 28px rgba(0,0,0,0.38),
      0 0 18px rgba(39, 158, 99, 0.20),
      inset 0 1px 0 rgba(255,255,255,0.08)
    `,

    color: '#F5F0E5',
    boxSizing: 'border-box',

    maxWidth: '620px',
    margin: '0 auto',

    backdropFilter: 'blur(18px)',
    WebkitBackdropFilter: 'blur(18px)'
  },

  boutonRetourSourate: {
    width: '42px',
    height: '42px',
    borderRadius: '13px',
    overflow: 'hidden',

    background: 'rgba(5, 38, 25, 0.8)',
    border: '1px solid rgba(214,182,109,0.7)',

    padding: 0,

    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',

    cursor: 'pointer',
    flexShrink: 0
  },

  imageRecitant: {
    display: 'block',
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },

  imageInitiales: {
    color: '#E5C77E',
    fontSize: '14px',
    fontWeight: 'bold'
  },

  informations: {
    minWidth: 0,

    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '3px',

    background: 'transparent',
    border: 'none',
    padding: 0,

    textAlign: 'left',
    cursor: 'pointer',
    overflow: 'hidden'
  },

  titre: {
    color: '#FFFDF5',
    fontSize: '12px',
    fontWeight: '700',

    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },

  recitant: {
    color: '#E8CA82',
    fontSize: '10px',

    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },

  erreur: {
    color: '#FFD0C5',
    fontSize: '9px',
    lineHeight: '1.3'
  },

  chargement: {
    color: '#D9EBCF',
    fontSize: '9px'
  },

  commandes: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '4px',
    flexShrink: 0
  },

  boutonNavigation: {
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(214,182,109,0.18)',
    borderRadius: '8px',

    color: '#EBD18F',
    fontSize: '14px',

    padding: '5px',
    cursor: 'pointer'
  },

  boutonLecture: {
    width: '37px',
    height: '37px',

    borderRadius: '50%',
    border: '1px solid rgba(255,255,255,0.7)',

    background: `
      linear-gradient(
        145deg,
        #F8E7B6,
        #D6B66D
      )
    `,

    color: '#07583A',
    fontSize: '16px',
    fontWeight: 'bold',

    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',

    cursor: 'pointer',
    flexShrink: 0,

    boxShadow: '0 0 12px rgba(214,182,109,0.24)'
  },

  boutonFermer: {
    background: 'rgba(255,255,255,0.05)',
    border: 'none',
    borderRadius: '8px',

    color: '#F5E9D0',
    fontSize: '23px',
    fontWeight: '300',
    lineHeight: 1,

    padding: '3px 6px',
    cursor: 'pointer'
  },

  zoneProgression: {
    gridColumn: '1 / -1',

    display: 'flex',
    alignItems: 'center',
    gap: '8px',

    color: '#E8CA82',
    fontSize: '9px',

    padding: '2px 2px 0'
  },

  progression: {
    flex: 1,
    minWidth: 0,
    height: '4px',

    accentColor: '#D6B66D',
    cursor: 'pointer'
  }
}

export default LecteurAudioProvider
