
import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

// ======================================================
// STYLES DU COMPTEUR WIRDOUNA
// Placés en dehors du composant pour être disponibles
// dans tous les affichages.
// ======================================================

const stylesCompteur = `
.wird-screen {
  min-height: 100vh;
  min-height: 100dvh;
  height: 100vh;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  color: #F7EED7;
  background: transparent !important;
}

.wird-screen::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(ellipse at 50% 5%, rgba(35,145,85,.30), transparent 43%),
    radial-gradient(ellipse at 5% 45%, rgba(15,112,67,.23), transparent 42%),
    radial-gradient(ellipse at 95% 55%, rgba(16,104,62,.23), transparent 42%),
    radial-gradient(ellipse at 50% 100%, rgba(214,182,109,.17), transparent 38%);
}

.wird-screen::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  opacity: .38;
  background-image:
    radial-gradient(circle, rgba(214,182,109,.9) 1px, transparent 1.5px),
    radial-gradient(circle, rgba(141,203,145,.8) 1px, transparent 1.5px);
  background-size: 83px 97px, 127px 139px;
  background-position: 10px 20px, 50px 60px;
}

/* Message lorsqu'aucun programme n'est sélectionné */

.wird-message {
  width: 100%;
  min-height: 70vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 25px;
  box-sizing: border-box;
  position: relative;
  z-index: 1;
}

.wird-message h2 {
  color: #F5D98D;
}

.wird-message p {
  color: #E7D9B8;
}

/* Écran de fin */

.wird-fin {
  width: min(90%, 520px);
  margin: auto;
  padding: 30px 22px;
  box-sizing: border-box;
  text-align: center;
  position: relative;
  z-index: 1;
  background: linear-gradient(145deg, rgba(19,76,49,.88), rgba(5,32,21,.92));
  border: 1px solid rgba(214,182,109,.48);
  border-radius: 24px;
  box-shadow:
    0 12px 40px rgba(0,0,0,.22),
    0 0 35px rgba(31,125,72,.18);
  backdrop-filter: blur(12px);
}

.wird-fin-ornement {
  color: #D6B66D;
  font-size: 55px;
  text-shadow: 0 0 20px rgba(214,182,109,.4);
}

.wird-fin-label {
  color: #D6B66D;
  font-size: 12px;
  letter-spacing: 3px;
  font-weight: 700;
}

.wird-fin h1 {
  color: #F5D98D;
  font-size: clamp(27px, 7vw, 38px);
}

.wird-fin h2,
.wird-fin h3 {
  color: #D6B66D;
}

.wird-fin p {
  color: #E7D9B8;
  line-height: 1.6;
}

/* Zone principale */

.wird-content {
  flex: 1;
  width: 100%;
  min-height: 0;
  max-width: 650px;
  margin: 0 auto;
  padding: 4px 16px 8px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  position: relative;
  z-index: 1;
}

/* Texte du Wird */

.wird-texte {
  width: 100%;
  text-align: center;
  flex-shrink: 1;
  min-height: 0;
  overflow: hidden;
  padding: 0 4px;
}

.wird-arabe {
  color: #F5D98D;
  font-family: "Amiri Quran", "Amiri", serif;
  font-size: clamp(32px, 7vw, 54px);
  font-weight: 700;
  line-height: 1.55;
  margin: 0;
  text-align: center;
  text-shadow: 0 0 18px rgba(231,190,91,.22);
}

.wird-separateur {
  width: 78%;
  max-width: 350px;
  height: 1px;
  margin: 7px auto;
  background: linear-gradient(90deg, transparent, #D6B66D, transparent);
  position: relative;
}

.wird-separateur::after {
  content: "✿";
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  color: #E6C46F;
  background: #0B2418;
  padding: 0 9px;
  font-size: 18px;
}

.wird-phonetique {
  color: #F7EED7;
  font-family: Georgia, serif;
  font-size: clamp(19px, 4.5vw, 29px);
  font-weight: 600;
  line-height: 1.3;
  margin: 6px 0 3px;
}

.wird-traduction {
  color: #E7D9B8;
  font-family: Georgia, serif;
  font-size: clamp(13px, 3.4vw, 18px);
  font-style: italic;
  line-height: 1.4;
  margin: 0;
}

/* Bouton central */

.wird-action {
  width: clamp(76px, 19vw, 112px);
  height: clamp(76px, 19vw, 112px);
  flex-shrink: 0;
  border-radius: 50%;
  border: 1px solid rgba(214,182,109,.65);
  background: radial-gradient(circle, rgba(214,182,109,.22), rgba(5,48,29,.94) 70%);
  color: #F4D47C;
  font-size: clamp(30px, 8vw, 46px);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow:
    0 0 20px rgba(214,182,109,.14),
    0 0 35px rgba(25,130,71,.18),
    inset 0 0 20px rgba(214,182,109,.08);
  transition: transform .12s ease, box-shadow .2s ease;
  -webkit-tap-highlight-color: transparent;
}

.wird-action:active {
  transform: scale(.92);
  box-shadow: 0 0 30px rgba(214,182,109,.35);
}

.wird-action:disabled {
  opacity: .8;
  cursor: default;
}

/* Chapelet */

.wird-perles-zone {
  width: 100%;
  max-width: 470px;
  flex-shrink: 0;
  margin: 0 auto;
  overflow: visible;
}

.wird-perles-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

@keyframes wirdPerlesEntree {
  from {
    opacity: .25;
    transform: translateX(-45px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.wird-perles-entree {
  animation: wirdPerlesEntree .45s ease both;
}

.wird-fil {
  fill: none;
  stroke: rgba(214,182,109,.55);
  stroke-width: 2;
}

.wird-perle {
  stroke: rgba(214,182,109,.55);
  stroke-width: 1.2;
  transition: opacity .25s ease, filter .25s ease;
}

.wird-perle-active {
  filter: drop-shadow(0 0 6px #D6B66D);
}

/* Cercle de progression */

.wird-progress-zone {
  width: clamp(112px, 28vw, 155px);
  height: clamp(112px, 28vw, 155px);
  flex-shrink: 0;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.wird-progress-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.wird-progress-fond {
  fill: none;
  stroke: rgba(214,182,109,.16);
  stroke-width: 5;
}

.wird-progress-trait {
  fill: none;
  stroke: #E6C46F;
  stroke-width: 5;
  stroke-linecap: round;
  transition: stroke-dashoffset .25s ease;
  filter: drop-shadow(0 0 5px rgba(230,196,111,.6));
}

.wird-progress-texte {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.wird-progress-nombre {
  color: #FFF5DF;
  font-size: clamp(36px, 9vw, 53px);
  font-weight: 700;
  line-height: 1;
}

.wird-progress-objectif {
  color: #E6D8B8;
  font-size: clamp(14px, 3.5vw, 18px);
  margin-top: 5px;
}

/* Lumière décorative en bas */

.wird-orbe {
  position: absolute;
  bottom: -100px;
  left: 50%;
  transform: translateX(-50%);
  width: 260px;
  height: 145px;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(225,169,58,.48), rgba(31,103,62,.20) 42%, transparent 72%);
  filter: blur(9px);
  pointer-events: none;
  z-index: -1;
}

/* Boutons */

.wird-bouton-principal,
.wird-bouton-retour {
  display: block;
  width: 100%;
  border: 1px solid rgba(214,182,109,.7);
  border-radius: 13px;
  padding: 13px 18px;
  margin-top: 16px;
  background: linear-gradient(135deg, #1A7048, #0B3D28);
  color: #F7EED7;
  font-weight: 700;
  cursor: pointer;
}

.wird-bouton-secondaire {
  display: block;
  width: 100%;
  border: 1px solid rgba(214,182,109,.3);
  border-radius: 13px;
  padding: 12px 18px;
  margin-top: 10px;
  background: rgba(7,39,25,.7);
  color: #E7D9B8;
  cursor: pointer;
}

/* Petits écrans */

@media (max-height: 700px) {
  .wird-content {
    padding-top: 0;
    padding-bottom: 2px;
    gap: 3px;
  }

  .wird-arabe {
    font-size: clamp(27px, 6vw, 42px);
    line-height: 1.35;
  }

  .wird-phonetique {
    font-size: clamp(17px, 4vw, 23px);
  }

  .wird-traduction {
    font-size: 13px;
  }

  .wird-progress-zone {
    width: 100px;
    height: 100px;
  }

  .wird-action {
    width: 70px;
    height: 70px;
  }

  .wird-perles-zone {
    max-width: 370px;
  }
}

@media (max-width: 380px) {
  .wird-content {
    padding-left: 10px;
    padding-right: 10px;
  }

  .wird-arabe {
    font-size: 31px;
  }

  .wird-perles-zone {
    max-width: 340px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wird-action,
  .wird-perle,
  .wird-progress-trait,
  .wird-perles-entree {
    transition: none;
    animation: none;
  }
}
`

// ======================================================
// COMPOSANT COMPTEUR
// ======================================================

function Compteur() {
  const location = useLocation()
  const navigate = useNavigate()

  const programme = location.state?.programme || []
  const categorie = location.state?.categorie
  const estAskar = categorie?.nom === 'Askar'

  const [indexActuel, setIndexActuel] = useState(
    location.state?.indexActuel || 0
  )

  const [comptages, setComptages] = useState(
    () => programme.map(() => 0)
  )

  const seanceEnregistree = useRef(false)

  const indexSecurise = Math.min(
    indexActuel,
    Math.max(programme.length - 1, 0)
  )

  const wird = programme[indexSecurise]

  const programmeTermine =
    programme.length > 0 &&
    programme.every(
      (formule, index) =>
        (comptages[index] || 0) >= Number(formule.objectif || 1)
    )

  // ======================================================
  // ENREGISTRER LA SÉANCE DANS L'HISTORIQUE
  // ======================================================

  useEffect(() => {
    if (!programmeTermine || programme.length === 0) return
    if (seanceEnregistree.current) return

    seanceEnregistree.current = true

    const totalRepetitions = comptages.reduce(
      (total, nombre) => total + nombre,
      0
    )

    const nouvelleSeance = {
      id: Date.now(),
      nom: estAskar ? 'Programme Askar' : 'Programme de rappel',
      categorie: categorie?.nom || 'Wird',
      date: new Date().toLocaleString('fr-FR'),
      nombreFormules: programme.length,
      totalRepetitions,
      details: programme.map((formule, index) => ({
        nom: formule.nom,
        objectif: formule.objectif,
        repetitionsEffectuees: comptages[index],
      })),
    }

    try {
      const ancienHistorique = JSON.parse(
        localStorage.getItem('wirdouna-historique') || '[]'
      )

      localStorage.setItem(
        'wirdouna-historique',
        JSON.stringify([nouvelleSeance, ...ancienHistorique])
      )
    } catch (erreur) {
      console.error('Erreur lors de l’enregistrement :', erreur)
    }
  }, [
    programmeTermine,
    programme,
    comptages,
    categorie,
    estAskar,
  ])

  // ======================================================
  // SI LE PROGRAMME EST VIDE
  // ======================================================

  if (!wird) {
    return (
      <div className="dashboard wird-screen">
        <style>{stylesCompteur}</style>

        <main className="wird-message">
          <h2>Aucun programme sélectionné</h2>

          <p>
            Retourne à la bibliothèque pour choisir ton Wird.
          </p>

          <button
            type="button"
            className="wird-bouton-retour"
            onClick={() => navigate('/wirds')}
          >
            Retour à la bibliothèque
          </button>
        </main>
      </div>
    )
  }

  const objectif = Number(wird.objectif) || 1
  const count = comptages[indexSecurise] || 0

  const progression = Math.min(
    (count / objectif) * 100,
    100
  )

  // ======================================================
  // AJOUTER UNE RÉPÉTITION
  // ======================================================

  function compter() {
    if (count >= objectif) return

    const nouveauCount = count + 1

    setComptages((anciensComptages) =>
      anciensComptages.map((valeur, index) =>
        index === indexSecurise ? nouveauCount : valeur
      )
    )

    // Pour les Askar, passer à la formule suivante
    // lorsque l'objectif de la formule actuelle est atteint.
    if (
      estAskar &&
      nouveauCount >= objectif &&
      indexSecurise < programme.length - 1
    ) {
      setIndexActuel((ancienIndex) => ancienIndex + 1)
    }
  }

  // ======================================================
  // PASSER À LA FORMULE SUIVANTE
  // ======================================================

  function formuleSuivante() {
    if (indexSecurise < programme.length - 1) {
      setIndexActuel((ancienIndex) => ancienIndex + 1)
    }
  }

  function actionCentrale() {
    if (count >= objectif) {
      formuleSuivante()
      return
    }

    compter()
  }

  // ======================================================
  // ÉCRAN DE FIN
  // ======================================================

  if (programmeTermine) {
    const totalRepetitions = comptages.reduce(
      (total, nombre) => total + nombre,
      0
    )

    return (
      <div className="dashboard wird-screen">
        <style>{stylesCompteur}</style>

        <main className="wird-fin">
          <div className="wird-fin-ornement">✧</div>

          <p className="wird-fin-label">
            PROGRAMME TERMINÉ
          </p>

          <h1>Alhamdoulillah !</h1>

          <p>
            Tu as terminé toutes les formules de ton programme.
          </p>

          <h2>{programme.length} formules accomplies</h2>

          <h3>{totalRepetitions} répétitions effectuées</h3>

          <p>
            Ta séance a été enregistrée dans ton historique.
          </p>

          <button
            type="button"
            className="wird-bouton-principal"
            onClick={() => navigate('/historique')}
          >
            Voir mon historique →
          </button>

          <button
            type="button"
            className="wird-bouton-secondaire"
            onClick={() => navigate('/accueil')}
          >
            Retour à l'accueil
          </button>
        </main>
      </div>
    )
  }

  // ======================================================
  // AFFICHAGE DES PERLES
  // ======================================================

  const nombrePerles = 15

  const perlesIlluminees =
    count === 0
      ? 0
      : ((count - 1) % nombrePerles) + 1

  const cyclePerles = Math.floor(
    Math.max(count - 1, 0) / nombrePerles
  )

  const perles = Array.from(
    { length: nombrePerles },
    (_, index) => {
      const position = index / (nombrePerles - 1)

      return {
        x: 5 + position * 390,
        y: 12 + 105 * 4 * position * (1 - position),
        index,
      }
    }
  )

  const lignes = wird.lignes || []

  // ======================================================
  // AFFICHAGE PRINCIPAL DU COMPTEUR
  // ======================================================

  return (
    <div className="dashboard wird-screen">
      <style>{stylesCompteur}</style>

      <main className="wird-content">

        {/* Texte arabe, phonétique et traduction */}

        <section className="wird-texte">

          {lignes.length > 0 ? (
            lignes.map((ligne, index) => (
              <p
                key={index}
                className="wird-arabe"
                dir="rtl"
              >
                {ligne.arabe}
              </p>
            ))
          ) : (
            wird.arabe && (
              <p className="wird-arabe" dir="rtl">
                {wird.arabe}
              </p>
            )
          )}

          <div className="wird-separateur"></div>

          <p className="wird-phonetique">
            {lignes.length > 0
              ? lignes
                  .map((ligne) => ligne.phonetique)
                  .filter(Boolean)
                  .join(' ')
              : wird.phonetique || wird.nom}
          </p>

          {wird.traduction && (
            <p className="wird-traduction">
              {wird.traduction}
            </p>
          )}

        </section>

        {/* Chapelet de 15 perles */}

        <div className="wird-perles-zone">

          <svg
            key={cyclePerles}
            className="wird-perles-svg wird-perles-entree"
            viewBox="0 0 400 145"
            role="img"
            aria-label={`${perlesIlluminees} perles illuminées sur ${nombrePerles}`}
          >

            <defs>
              <radialGradient id="perleVerte" cx="35%" cy="25%">
                <stop offset="0%" stopColor="#F0FFE0" />
                <stop offset="35%" stopColor="#91D59A" />
                <stop offset="75%" stopColor="#24784A" />
                <stop offset="100%" stopColor="#063A23" />
              </radialGradient>

              <radialGradient id="perleDoree" cx="35%" cy="25%">
                <stop offset="0%" stopColor="#FFF7C9" />
                <stop offset="40%" stopColor="#F5D77C" />
                <stop offset="100%" stopColor="#9A6B20" />
              </radialGradient>
            </defs>

            <path
              className="wird-fil"
              d="M 5 22 Q 200 190 395 22"
            />

            {perles.map((perle) => {
              const active = perle.index < perlesIlluminees

              return (
                <g key={perle.index}>
                  <circle
                    cx={perle.x}
                    cy={perle.y + 2}
                    r="12"
                    fill="#000000"
                    opacity=".25"
                  />

                  <circle
                    className={
                      active
                        ? 'wird-perle wird-perle-active'
                        : 'wird-perle'
                    }
                    cx={perle.x}
                    cy={perle.y}
                    r="11"
                    fill={
                      active
                        ? 'url(#perleDoree)'
                        : 'url(#perleVerte)'
                    }
                    opacity={active ? 1 : 0.75}
                  />
                </g>
              )
            })}

          </svg>

        </div>

        {/* Bouton de comptage */}

        <button
          type="button"
          className="wird-action"
          onClick={actionCentrale}
          disabled={
            count >= objectif &&
            indexSecurise === programme.length - 1
          }
          aria-label="Ajouter une répétition"
        >
          {count >= objectif ? '✓' : '✦'}
        </button>

        {/* Cercle de progression */}

        <div className="wird-progress-zone">

          <svg
            className="wird-progress-svg"
            viewBox="0 0 120 120"
          >
            <circle
              className="wird-progress-fond"
              cx="60"
              cy="60"
              r="52"
            />

            <circle
              className="wird-progress-trait"
              cx="60"
              cy="60"
              r="52"
              strokeDasharray={2 * Math.PI * 52}
              strokeDashoffset={
                2 * Math.PI * 52 * (1 - progression / 100)
              }
            />
          </svg>

          <div className="wird-progress-texte">
            <strong className="wird-progress-nombre">
              {count}
            </strong>

            <span className="wird-progress-objectif">
              /{objectif}
            </span>
          </div>

        </div>

        <div className="wird-orbe"></div>

      </main>
    </div>
  )
}

export default Compteur
