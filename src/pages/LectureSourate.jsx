
import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useLecteurAudio } from '../context/LecteurAudioContext'

// ======================================================
// 1. CONFIGURATION DE L'API AUDIO
// ======================================================

const API_CORAN = 'https://api.mp3quran.net/v4'

const recitants = [
  {
    id: 'ar.alafasy',
    recherche: ['Mishary Alafasy', 'Mishary Rashid Alafasy'],
    nom: 'Mishary Alafasy',
    nomComplet: 'Mishary Rashid Alafasy',
    initiales: 'MA',
    photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mishary_Rashid_Alafasy_portrait_blue_background.jpg',
  },
  {
    id: 'ar.abdulbasitmurattal',
    recherche: ['Abdulbasit Abdulsamad', 'Abdul Basit'],
    nom: 'Abdul Basit',
    nomComplet: 'Abdul Basit Abdus Samad',
    initiales: 'AB',
    photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Abdul_Basit_Abd_us-Samad.jpg',
  },
  {
    id: 'ar.muhammadsiddiqalminshawimujawwad',
    recherche: ['Mohamed Siddiq Al Minshawi', 'Muhammad Siddiq Al Minshawi'],
    nom: 'Mohamed Al-Minshawi',
    nomComplet: 'Mohamed Siddiq Al-Minshawi - Mujawwad',
    initiales: 'MM',
    photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Al-Minshawi_1954.jpg',
  },
  {
    id: 'husary',
    recherche: [
      'Mahmoud Khalil Al-Hussary',
      'Mahmoud Khalil Al-Husary',
      'Hussary',
    ],
    nom: 'Mahmoud Al-Husary',
    nomComplet: 'Mahmoud Khalil Al-Husary',
    initiales: 'MH',
    photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hussary.jpg',
  },
  {
    id: 'feysal',
    recherche: [
      'Imam Feysal Mohammed',
      'Feysal Mohammed',
      'Faysal Mohammed',
      'Faisal Mohammed',
    ],
    nom: 'Imam Feysal',
    nomComplet: 'Imam Feysal Mohammed',
    initiales: 'IF',
    photo: 'https://recitid.ai/reciters/imam_feysal.jpg',
  },
]

// ======================================================
// 2. FONCTIONS UTILITAIRES
// ======================================================

function normaliserNom(nom = '') {
  return nom
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '')
}

async function appelerAPI(url) {
  const reponse = await fetch(url)

  if (!reponse.ok) {
    const detail = await reponse.text()
    console.error('Réponse du serveur :', detail)
    throw new Error(`Le serveur a répondu avec le code ${reponse.status}.`)
  }

  return await reponse.json()
}

// ======================================================
// 3. RECHERCHER UN RÉCITANT
// ======================================================

async function trouverRecitant(recitant) {
  for (const recherche of recitant.recherche) {
    const url =
      `${API_CORAN}/reciters?q=${encodeURIComponent(recherche)}&all=true`

    const resultat = await appelerAPI(url)
    const liste = resultat.data || []

    if (liste.length === 0) continue

    const nomsRecherches = recitant.recherche.map(normaliserNom)

    const correspondance = liste.find((element) => {
      const nomAPI = normaliserNom(element.name_latin || '')
      const codeAPI = normaliserNom(element.code || '')

      return nomsRecherches.some((nom) => (
        nomAPI === nom ||
        nomAPI.includes(nom) ||
        nom.includes(nomAPI) ||
        codeAPI.includes(nom)
      ))
    })

    if (correspondance?.code) return correspondance
  }

  return null
}

// ======================================================
// 4. VÉRIFIER LES RÉCITATIONS DISPONIBLES
// ======================================================

async function trouverRecitationDisponible(recitantAPI, numeroSourate) {
  const url =
    `${API_CORAN}/recitations?reciter=${encodeURIComponent(recitantAPI.code)}&has=ayah_timings&surah=${numeroSourate}&all=true`

  const resultat = await appelerAPI(url)
  const liste = resultat.data || []

  return liste.find((element) => (
    element.code &&
    element.has_ayah_timings === true &&
    Array.isArray(element.coverage?.surahs) &&
    element.coverage.surahs.includes(numeroSourate)
  )) || null
}

// ======================================================
// 5. COMPOSANT PRINCIPAL
// ======================================================

function LectureSourate() {
  const { numero } = useParams()
  const navigate = useNavigate()

  const { lirePiste, versetActuel, piste } = useLecteurAudio()

  const [sourate, setSourate] = useState(null)
  const [versets, setVersets] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')

  const [recitantSelectionne, setRecitantSelectionne] = useState('')
  const [recitantsDisponibles, setRecitantsDisponibles] = useState([])
  const [chargementRecitants, setChargementRecitants] = useState(false)
  const [erreurDisponibilite, setErreurDisponibilite] = useState('')

  const [photosIndisponibles, setPhotosIndisponibles] = useState([])
  const [chargementAudio, setChargementAudio] = useState(false)
  const [erreurAudio, setErreurAudio] = useState('')

  const numeroRequete = useRef(0)
  const versetsRefs = useRef({})

  // ====================================================
  // 6. CHARGER LES VERSETS
  // ====================================================

  async function chargerVersets() {
    const identifiantRequete = ++numeroRequete.current

    try {
      setChargement(true)
      setErreur('')
      setSourate(null)
      setVersets([])

      const numeroSourate = Number(numero)

      if (
        !Number.isInteger(numeroSourate) ||
        numeroSourate < 1 ||
        numeroSourate > 114
      ) {
        throw new Error('Le numéro de cette sourate est invalide.')
      }

      const url =
        `https://api.alquran.cloud/v1/surah/${numeroSourate}/editions/quran-uthmani,en.transliteration,fr.hamidullah`

      const reponse = await fetch(url)

      if (!reponse.ok) {
        throw new Error('Impossible de contacter le serveur du Coran.')
      }

      const resultat = await reponse.json()

      if (
        resultat.code !== 200 ||
        !Array.isArray(resultat.data) ||
        resultat.data.length < 3
      ) {
        throw new Error('Les textes de cette sourate sont indisponibles.')
      }

      if (identifiantRequete !== numeroRequete.current) return

      const editionArabe = resultat.data[0]
      const editionTranscription = resultat.data[1]
      const editionFrancaise = resultat.data[2]

      setSourate({
        numero: editionArabe.number,
        nomArabe: editionArabe.name,
        nomLatin: editionArabe.englishName,
        traductionNom: editionArabe.englishNameTranslation,
        nombreVersets: editionArabe.numberOfAyahs,
        revelation: editionArabe.revelationType,
      })

      const listeVersets = editionArabe.ayahs.map((versetArabe, index) => {
        const versetTranscription = editionTranscription.ayahs[index]
        const versetFrancais = editionFrancaise.ayahs[index]

        return {
          numero: versetArabe.numberInSurah,
          arabe: versetArabe.text,
          transcription: versetTranscription
            ? versetTranscription.text
            : 'Transcription indisponible.',
          traduction: versetFrancais
            ? versetFrancais.text
            : 'Traduction indisponible.',
        }
      })

      setVersets(listeVersets)
      versetsRefs.current = {}
    } catch (error) {
      if (identifiantRequete !== numeroRequete.current) return

      console.error('Erreur de lecture du Coran :', error)
      setErreur(error.message || 'Une erreur est survenue.')
    } finally {
      if (identifiantRequete === numeroRequete.current) {
        setChargement(false)
      }
    }
  }

  useEffect(() => {
    chargerVersets()

    return () => {
      numeroRequete.current++
    }
  }, [numero])

  // ====================================================
  // 7. RECHERCHER LES RÉCITANTS DISPONIBLES
  // ====================================================

  async function verifierDisponibiliteRecitants() {
    const numeroSourate = Number(numero)

    try {
      setChargementRecitants(true)
      setErreurDisponibilite('')
      setRecitantsDisponibles([])

      const disponibles = []

      for (const recitant of recitants) {
        try {
          const recitantAPI = await trouverRecitant(recitant)

          if (!recitantAPI) {
            console.info(`${recitant.nom} n'est pas référencé dans le catalogue.`)
            continue
          }

          const recitation = await trouverRecitationDisponible(
            recitantAPI,
            numeroSourate
          )

          if (!recitation) {
            console.info(`${recitant.nom} ne possède pas de minutages pour cette sourate.`)
            continue
          }

          disponibles.push({
            ...recitant,
            codeRecitation: recitation.code,
            codeRecitantAPI: recitantAPI.code,
          })
        } catch (error) {
          console.warn(`Vérification impossible pour ${recitant.nom} :`, error)
        }
      }

      if (Number(numero) !== numeroSourate) return

      setRecitantsDisponibles(disponibles)

      if (piste?.session?.recitantId) {
        const recitantToujoursDisponible = disponibles.find(
          (element) => element.id === piste.session.recitantId
        )

        if (recitantToujoursDisponible) {
          setRecitantSelectionne(recitantToujoursDisponible.id)
        }
      }
    } catch (error) {
      console.error('Erreur de recherche des récitants :', error)

      setErreurDisponibilite(
        'Impossible de vérifier les lecteurs disponibles. Réessaie dans quelques instants.'
      )
    } finally {
      setChargementRecitants(false)
    }
  }

  useEffect(() => {
    if (!sourate) return
    verifierDisponibiliteRecitants()
  }, [sourate?.numero])

  // ====================================================
  // 8. RESTAURER LE RÉCITANT SÉLECTIONNÉ
  // ====================================================

  useEffect(() => {
    if (!piste?.session?.recitantId) return

    setRecitantSelectionne(piste.session.recitantId)
  }, [piste?.session?.recitantId, numero])

  // ====================================================
  // 9. LANCER LA LECTURE AUDIO
  // ====================================================

  async function selectionnerRecitant(recitant) {
    if (!sourate || !recitant || chargementAudio) return

    try {
      setChargementAudio(true)
      setErreurAudio('')

      const numeroSourate = Number(numero)
      const codeRecitation = recitant.codeRecitation

      if (!codeRecitation) {
        throw new Error('Cette récitation ne possède pas de code valide.')
      }

      const urlAudioAPI =
        `${API_CORAN}/recitations/${codeRecitation}/surahs/${numeroSourate}`

      const resultatAudio = await appelerAPI(urlAudioAPI)
      const lienAudio = resultatAudio.data?.files?.original?.url

      if (!lienAudio) {
        throw new Error('Le fichier audio de cette sourate est indisponible.')
      }

      const urlMinutages =
        `${API_CORAN}/recitations/${codeRecitation}/surahs/${numeroSourate}/ayah-timings`

      const resultatMinutages = await appelerAPI(urlMinutages)
      const minutages = resultatMinutages.data?.ayahs

      if (!Array.isArray(minutages) || minutages.length === 0) {
        throw new Error('Les minutages de cette récitation sont indisponibles.')
      }

      const minutagesValides = minutages.filter((ligne) => (
        Array.isArray(ligne) &&
        ligne.length >= 3 &&
        Number.isFinite(Number(ligne[0])) &&
        Number.isFinite(Number(ligne[1])) &&
        Number.isFinite(Number(ligne[2]))
      ))

      if (minutagesValides.length === 0) {
        throw new Error('Les minutages reçus ne sont pas exploitables.')
      }

      setRecitantSelectionne(recitant.id)

      lirePiste({
        url: lienAudio,
        titre: `Sourate ${sourate.nomLatin}`,
        recitant: recitant.nomComplet,
        photo: recitant.photo,
        minutages: minutagesValides,
        numeroSourate,
        codeRecitation,
        session: {
          codeRecitantAPI: recitant.codeRecitantAPI,
          nomComplet: recitant.nomComplet,
          photo: recitant.photo,
          recitantId: recitant.id,
        },
      })
    } catch (error) {
      console.error('Erreur lors du chargement de la récitation :', error)
      setErreurAudio(error.message || 'Impossible de lancer cette récitation.')
    } finally {
      setChargementAudio(false)
    }
  }

  // ====================================================
  // 10. DÉFILEMENT AUTOMATIQUE DES VERSETS
  // ====================================================

  useEffect(() => {
    if (!versetActuel) return

    const carteVerset = versetsRefs.current[versetActuel]

    if (carteVerset) {
      carteVerset.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }
  }, [versetActuel, versets])

  // ====================================================
  // 11. GESTION DES PHOTOS
  // ====================================================

  function signalerPhotoIndisponible(id) {
    setPhotosIndisponibles((anciennesPhotos) => {
      if (anciennesPhotos.includes(id)) return anciennesPhotos
      return [...anciennesPhotos, id]
    })
  }

  // ====================================================
  // 12. AFFICHAGE
  // ====================================================

  return (
    <main style={styles.page}>
      <section style={styles.contenu}>
        <button
          type="button"
          style={styles.boutonRetour}
          onClick={() => navigate('/coran')}
        >
          ← Retour aux sourates
        </button>

        {chargement && (
          <div style={styles.message}>
            <span style={styles.symboleChargement}>☪</span>
            <p>Chargement de la sourate...</p>
          </div>
        )}

        {!chargement && erreur && (
          <div style={styles.erreur}>
            <p>{erreur}</p>
            <button
              type="button"
              onClick={() => navigate('/coran')}
              style={styles.boutonRetour}
            >
              Retour à la liste
            </button>
          </div>
        )}

        {!chargement && !erreur && sourate && (
          <>
            <div style={styles.enteteSourate}>
              <p style={styles.petitTitre}>SOURATE {sourate.numero}</p>

              <h1 style={styles.nomArabe}>{sourate.nomArabe}</h1>

              <h2 style={styles.nomLatin}>{sourate.nomLatin}</h2>

              <p style={styles.description}>{sourate.traductionNom}</p>

              <div style={styles.informations}>
                <span>{sourate.nombreVersets} versets</span>
                <span style={styles.point}>•</span>
                <span>
                  {sourate.revelation === 'Meccan' ? 'Mecquoise' : 'Médinoise'}
                </span>
              </div>
            </div>

            {/* CHOIX DES RÉCITANTS */}
            <div style={styles.carteAudio}>
              <p style={styles.titreAudio}>
                <span>♫</span> CHOISIR UN RÉCITANT
              </p>

              <p style={styles.descriptionAudio}>
                Seuls les récitants disposant d'une récitation synchronisée
                pour cette sourate sont affichés.
              </p>

              {chargementRecitants && (
                <div style={styles.messageRecitants}>
                  <span style={styles.symboleChargement}>☪</span>
                  <p>Recherche des récitations disponibles...</p>
                </div>
              )}

              {erreurDisponibilite && (
                <div style={styles.erreurAudio}>
                  {erreurDisponibilite}
                  <button
                    type="button"
                    style={styles.boutonReessayer}
                    onClick={verifierDisponibiliteRecitants}
                  >
                    Réessayer
                  </button>
                </div>
              )}

              {!chargementRecitants &&
                !erreurDisponibilite &&
                recitantsDisponibles.length > 0 && (
                  <div style={styles.grilleRecitants}>
                    {recitantsDisponibles.map((recitant) => {
                      const selectionne = recitantSelectionne === recitant.id
                      const photoIndisponible = photosIndisponibles.includes(recitant.id)

                      return (
                        <button
                          key={recitant.id}
                          type="button"
                          disabled={chargementAudio}
                          onClick={() => selectionnerRecitant(recitant)}
                          style={{
                            ...styles.carteRecitant,
                            ...(selectionne ? styles.carteRecitantActive : {}),
                            ...(chargementAudio ? styles.carteRecitantDesactive : {}),
                          }}
                        >
                          <div
                            style={{
                              ...styles.cadrePhoto,
                              ...(selectionne ? styles.cadrePhotoActive : {}),
                            }}
                          >
                            {recitant.photo && !photoIndisponible ? (
                              <img
                                src={recitant.photo}
                                alt={recitant.nomComplet}
                                style={styles.photoRecitant}
                                loading="lazy"
                                onError={() => signalerPhotoIndisponible(recitant.id)}
                              />
                            ) : (
                              <span style={styles.initiales}>
                                {recitant.initiales}
                              </span>
                            )}

                            {selectionne && (
                              <span style={styles.symboleSelection}>✓</span>
                            )}
                          </div>

                          <span style={styles.nomRecitant}>
                            {recitant.nom}
                          </span>

                          {chargementAudio ? (
                            <span style={styles.texteChoisir}>Chargement...</span>
                          ) : selectionne ? (
                            <span style={styles.texteSelectionne}>Sélectionné</span>
                          ) : (
                            <span style={styles.texteChoisir}>Écouter</span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}

              {!chargementRecitants &&
                !erreurDisponibilite &&
                recitantsDisponibles.length === 0 && (
                  <div style={styles.messageRecitants}>
                    <p>
                      Aucun des récitants proposés ne possède actuellement
                      une récitation synchronisée pour cette sourate.
                    </p>
                    <button
                      type="button"
                      style={styles.boutonReessayer}
                      onClick={verifierDisponibiliteRecitants}
                    >
                      Vérifier à nouveau
                    </button>
                  </div>
                )}

              {erreurAudio && (
                <div style={styles.erreurAudio}>{erreurAudio}</div>
              )}

              <div style={styles.infoLecteur}>
                <span style={styles.iconeLecteur}>♫</span>
                <p style={styles.infoLecteurTexte}>
                  Ton lecteur reste disponible en bas de l'application
                  lorsque tu changes de page. Le verset récité sera
                  automatiquement mis en évidence.
                </p>
              </div>
            </div>

            {/* BASMALA */}
            {sourate.numero !== 1 && sourate.numero !== 9 && (
              <div style={styles.basmala}>
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </div>
            )}

            {/* LISTE DES VERSETS */}
            <div style={styles.listeVersets}>
              {versets.map((verset) => {
                const versetEnCours = Number(versetActuel) === verset.numero

                return (
                  <article
                    key={verset.numero}
                    ref={(element) => {
                      versetsRefs.current[verset.numero] = element
                    }}
                    style={{
                      ...styles.carteVerset,
                      ...(versetEnCours ? styles.carteVersetActif : {}),
                    }}
                  >
                    {versetEnCours && (
                      <div style={styles.indicateurLecture}>
                        <span>♫</span> VERSET EN COURS
                      </div>
                    )}

                    <div
                      style={{
                        ...styles.numeroVerset,
                        ...(versetEnCours ? styles.numeroVersetActif : {}),
                      }}
                    >
                      {verset.numero}
                    </div>

                    <p style={styles.texteArabe}>{verset.arabe}</p>
                    <p style={styles.transcription}>{verset.transcription}</p>
                    <p style={styles.traduction}>{verset.traduction}</p>
                  </article>
                )
              })}
            </div>

            <div style={styles.finLecture}>
              <span>✧</span>
              <p>Fin de la sourate {sourate.nomLatin}</p>
              <span>✧</span>
            </div>
          </>
        )}
      </section>
    </main>
  )
}

// ======================================================
// 13. STYLES : FOND VERT LUMINEUX WIRD OUNA
// ======================================================

const styles = {
  // Le fond reste transparent pour laisser apparaître
  // les halos et les décorations du fond global de Wirdouna.
  page: {
    minHeight: '100vh',
    background: 'transparent',
    color: '#F5F0E5',
    paddingBottom: '160px',
    position: 'relative',
  },

  contenu: {
    width: '100%',
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px 16px 40px',
    boxSizing: 'border-box',
  },

  boutonRetour: {
    background: 'rgba(17, 65, 43, 0.78)',
    border: '1px solid rgba(214,182,109,0.55)',
    borderRadius: '12px',
    padding: '11px 16px',
    color: '#E5C77E',
    fontSize: '13px',
    cursor: 'pointer',
    marginBottom: '25px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
  },

  enteteSourate: {
    textAlign: 'center',
    background: 'linear-gradient(145deg, rgba(24,91,59,0.82), rgba(8,43,29,0.88))',
    border: '1px solid rgba(214,182,109,0.38)',
    borderRadius: '20px',
    padding: '25px 15px',
    marginBottom: '25px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.13), inset 0 1px 0 rgba(255,255,255,0.06)',
    backdropFilter: 'blur(10px)',
  },

  petitTitre: {
    color: '#E5C77E',
    fontSize: '11px',
    letterSpacing: '2px',
    fontWeight: 'bold',
  },

  nomArabe: {
    color: '#F0D58D',
    fontSize: '38px',
    fontFamily: '"Amiri Quran", serif',
    lineHeight: '2',
    margin: '18px 0',
    direction: 'rtl',
    textShadow: '0 0 18px rgba(214,182,109,0.18)',
  },

  nomLatin: {
    color: '#F5F0E5',
    fontSize: '22px',
    margin: '10px 0',
  },

  description: {
    color: '#D0DFD3',
    fontSize: '13px',
  },

  informations: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '10px',
    color: '#E5C77E',
    fontSize: '12px',
    marginTop: '18px',
  },

  point: {
    color: '#A9C7B0',
  },

  carteAudio: {
    background: 'linear-gradient(145deg, rgba(20,78,51,0.88), rgba(8,42,29,0.91))',
    border: '1px solid rgba(214,182,109,0.35)',
    borderRadius: '18px',
    padding: '20px 16px',
    marginBottom: '25px',
    boxShadow: '0 10px 28px rgba(0,0,0,0.13)',
    backdropFilter: 'blur(10px)',
  },

  titreAudio: {
    color: '#F0D58D',
    fontSize: '14px',
    fontWeight: 'bold',
    letterSpacing: '1px',
    margin: '0 0 10px',
  },

  descriptionAudio: {
    color: '#D0DFD3',
    fontSize: '12px',
    lineHeight: '1.7',
    marginBottom: '22px',
  },

  grilleRecitants: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(105px, 1fr))',
    gap: '16px 10px',
  },

  carteRecitant: {
    background: 'linear-gradient(150deg, rgba(31,103,67,0.88), rgba(10,49,33,0.94))',
    border: '1px solid rgba(151,190,160,0.28)',
    borderRadius: '15px',
    padding: '15px 6px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: '8px',
    cursor: 'pointer',
    color: '#F5F0E5',
    minWidth: 0,
    boxShadow: '0 5px 15px rgba(0,0,0,0.12)',
  },

  carteRecitantDesactive: {
    opacity: 0.65,
    cursor: 'wait',
  },

  carteRecitantActive: {
    background: 'linear-gradient(150deg, rgba(45,116,75,0.96), rgba(16,65,42,0.98))',
    border: '1px solid #E5C77E',
    boxShadow: '0 0 18px rgba(214,182,109,0.18)',
  },

  cadrePhoto: {
    width: '76px',
    height: '76px',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '2px solid rgba(214,182,109,0.55)',
    background: 'linear-gradient(145deg, #286344, #102E20)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    flexShrink: 0,
  },

  cadrePhotoActive: {
    border: '3px solid #E5C77E',
    boxShadow: '0 0 14px rgba(214,182,109,0.3)',
  },

  photoRecitant: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
  },

  initiales: {
    color: '#F0D58D',
    fontSize: '22px',
    fontWeight: 'bold',
  },

  symboleSelection: {
    position: 'absolute',
    right: '0',
    bottom: '0',
    width: '23px',
    height: '23px',
    borderRadius: '50%',
    background: '#E5C77E',
    color: '#10251B',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '13px',
  },

  nomRecitant: {
    color: '#F5F0E5',
    fontSize: '11px',
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: '1.5',
    minHeight: '32px',
  },

  texteSelectionne: {
    color: '#F0D58D',
    fontSize: '10px',
  },

  texteChoisir: {
    color: '#C0D8C6',
    fontSize: '10px',
  },

  messageRecitants: {
    textAlign: 'center',
    padding: '18px 10px',
    color: '#D0DFD3',
    fontSize: '12px',
    lineHeight: '1.7',
  },

  boutonReessayer: {
    background: 'rgba(32,103,66,0.85)',
    border: '1px solid #D6B66D',
    borderRadius: '9px',
    padding: '9px 14px',
    color: '#F0D58D',
    fontSize: '12px',
    cursor: 'pointer',
    marginTop: '10px',
  },

  infoLecteur: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    background: 'rgba(5,34,23,0.65)',
    border: '1px solid rgba(151,190,160,0.18)',
    borderRadius: '12px',
    padding: '12px',
    marginTop: '22px',
  },

  iconeLecteur: {
    color: '#E5C77E',
    fontSize: '24px',
    flexShrink: 0,
  },

  infoLecteurTexte: {
    color: '#D0DFD3',
    fontSize: '12px',
    lineHeight: '1.6',
    margin: 0,
  },

  erreurAudio: {
    background: 'rgba(91,45,35,0.72)',
    border: '1px solid rgba(230,181,168,0.5)',
    color: '#F0C2B5',
    padding: '12px',
    borderRadius: '10px',
    fontSize: '12px',
    lineHeight: '1.6',
    marginTop: '18px',
  },

  basmala: {
    textAlign: 'center',
    color: '#F0D58D',
    fontSize: '34px',
    lineHeight: '2.2',
    fontFamily: '"Amiri Quran", serif',
    direction: 'rtl',
    padding: '15px 5px',
    marginBottom: '15px',
    textShadow: '0 0 16px rgba(214,182,109,0.16)',
  },

  listeVersets: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },

  carteVerset: {
    background: 'linear-gradient(145deg, rgba(22,82,53,0.88), rgba(8,43,29,0.92))',
    border: '1px solid rgba(151,190,160,0.24)',
    borderRadius: '16px',
    padding: '20px 16px',
    transition: 'background 0.3s ease, border 0.3s ease',
    scrollMarginTop: '220px',
    boxShadow: '0 7px 22px rgba(0,0,0,0.12)',
    backdropFilter: 'blur(8px)',
  },

  carteVersetActif: {
    background: 'linear-gradient(145deg, rgba(42,111,70,0.96), rgba(13,62,40,0.98))',
    border: '2px solid #E5C77E',
    boxShadow: '0 0 20px rgba(214,182,109,0.2)',
  },

  indicateurLecture: {
    color: '#F0D58D',
    fontSize: '10px',
    fontWeight: 'bold',
    letterSpacing: '1px',
    marginBottom: '15px',
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
  },

  numeroVerset: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    background: 'rgba(214,182,109,0.16)',
    border: '1px solid rgba(214,182,109,0.45)',
    color: '#F0D58D',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 'bold',
    marginBottom: '18px',
  },

  numeroVersetActif: {
    background: '#E5C77E',
    color: '#10251B',
    border: '1px solid #E5C77E',
  },

  texteArabe: {
    color: '#FFF9EA',
    fontSize: '34px',
    fontFamily: '"Amiri Quran", serif',
    lineHeight: '2.3',
    textAlign: 'right',
    direction: 'rtl',
    margin: '0 0 20px',
    fontWeight: '400',
    wordSpacing: '2px',
    textShadow: '0 1px 8px rgba(0,0,0,0.12)',
  },

  transcription: {
    color: '#F0D58D',
    fontSize: '16px',
    lineHeight: '1.9',
    textAlign: 'left',
    direction: 'ltr',
    borderTop: '1px solid rgba(214,182,109,0.24)',
    paddingTop: '15px',
    margin: '0 0 12px',
    fontStyle: 'italic',
  },

  traduction: {
    color: '#D0DFD3',
    fontSize: '14px',
    lineHeight: '1.9',
    textAlign: 'left',
    borderTop: '1px solid rgba(151,190,160,0.2)',
    paddingTop: '15px',
    margin: 0,
  },

  message: {
    textAlign: 'center',
    padding: '70px 15px',
    color: '#D0DFD3',
  },

  symboleChargement: {
    display: 'block',
    color: '#E5C77E',
    fontSize: '35px',
  },

  erreur: {
    background: 'rgba(91,45,35,0.72)',
    border: '1px solid rgba(230,181,168,0.5)',
    color: '#F0C2B5',
    padding: '20px',
    borderRadius: '12px',
    textAlign: 'center',
  },

  finLecture: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '12px',
    color: '#E5C77E',
    fontSize: '13px',
    marginTop: '30px',
    textAlign: 'center',
  },
}

export default LectureSourate
