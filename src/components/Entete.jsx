
import { Link } from 'react-router-dom'

// ======================================================
// EN-TÊTE GLOBAL DE WIRDOUNA
// Arche dorée, livre ouvert, mosquée lumineuse.
// Cet en-tête est utilisé sur toutes les pages.
// ======================================================

function Entete({ retour = '/accueil', onBack }) {
  return (
    <>
      <style>{`

        /* ==========================================
           1. EN-TÊTE FIXE
        ========================================== */

        .entete-wirdouna {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 205px;
          flex-shrink: 0;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
          align-items: flex-start;

          background: linear-gradient(
            180deg,
            rgba(2, 19, 11, 0.98),
            rgba(3, 27, 16, 0.92),
            rgba(3, 27, 16, 0.40),
            transparent
          );

          z-index: 9999;
          overflow: hidden;
          pointer-events: none;
        }

        .entete-wirdouna > * {
          pointer-events: auto;
        }

        /* ==========================================
           2. GRANDE ARCHE ARCHITECTURALE
        ========================================== */

        .entete-cadre-svg {
          position: absolute;
          top: 15px;
          left: 0;
          width: 100%;
          height: 170px;
          overflow: visible;
          pointer-events: none;
        }

        .entete-arche-lumiere {
          filter:
            drop-shadow(0 0 4px rgba(230, 190, 95, 0.55))
            drop-shadow(0 0 9px rgba(214, 182, 109, 0.18));
        }

        /* ==========================================
           3. CADRE DU LOGO
        ========================================== */

        .entete-logo-cadre {
          position: absolute;
          top: 17px;
          left: 50%;
          transform: translateX(-50%);

          width: min(49%, 340px);
          min-width: 190px;
          height: 76px;

          box-sizing: border-box;

          border: 2px solid #CBA653;
          border-radius: 45px;

          background: linear-gradient(
            180deg,
            rgba(5, 35, 21, 0.98),
            rgba(3, 25, 15, 0.96)
          );

          box-shadow:
            0 0 12px rgba(214,182,109,0.30),
            0 0 25px rgba(214,182,109,0.09),
            inset 0 0 16px rgba(214,182,109,0.08);

          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;

          z-index: 3;
        }

        /* Livre ouvert */
        .entete-livre {
          width: 43px;
          height: 43px;
          color: #E7C779;
          flex-shrink: 0;

          filter:
            drop-shadow(0 0 6px rgba(214,182,109,0.45));
        }

        /* Nom Wirdouna */
        .entete-nom {
          color: #E7C779;
          font-family: Georgia, serif;
          font-style: italic;
          font-size: clamp(19px, 4vw, 30px);
          letter-spacing: 1px;
          white-space: nowrap;

          text-shadow:
            0 0 10px rgba(214,182,109,0.4);
        }

        /* ==========================================
           4. MOSQUÉE DORÉE ET LUMINEUSE
        ========================================== */

        .entete-mosquee {
          position: absolute;
          top: 88px;
          left: 50%;
          transform: translateX(-50%);

          width: 190px;
          height: 92px;

          overflow: visible;
          pointer-events: none;

          filter:
            drop-shadow(0 0 5px rgba(238,194,94,0.45))
            drop-shadow(0 0 15px rgba(214,182,109,0.22));

          z-index: 2;
        }

        /* La lumière de la mosquée respire doucement. */
        .entete-mosquee-lueur {
          animation: enteteMosqueeRespire 4s ease-in-out infinite;
          transform-origin: center;
        }

        @keyframes enteteMosqueeRespire {
          0%, 100% {
            opacity: 0.70;
          }

          50% {
            opacity: 1;
          }
        }

        /* ==========================================
           5. BOUTONS RETOUR ET PARAMÈTRES
        ========================================== */

        .entete-bouton {
          position: absolute;
          top: 25px;

          width: 50px;
          height: 50px;

          border-radius: 50%;
          border: 2px solid #CBA653;

          background: rgba(5, 34, 21, 0.95);
          color: #E7C779;

          display: flex;
          justify-content: center;
          align-items: center;

          text-decoration: none;
          cursor: pointer;

          box-shadow:
            0 0 12px rgba(214,182,109,0.20),
            inset 0 0 8px rgba(214,182,109,0.08);

          transition: all 0.2s ease;
          z-index: 4;
        }

        .entete-bouton:hover {
          background: rgba(30, 69, 45, 0.98);

          box-shadow:
            0 0 17px rgba(214,182,109,0.40);
        }

        .entete-bouton:active {
          transform: scale(0.92);

          box-shadow:
            0 0 18px rgba(214,182,109,0.55);
        }

        .entete-retour {
          left: 22px;
        }

        .entete-parametres {
          right: 22px;
        }

        .entete-bouton svg {
          width: 27px;
          height: 27px;

          stroke: currentColor;
          fill: none;
          stroke-width: 2.5;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        /* ==========================================
           6. ESPACE SOUS L'EN-TÊTE
           Le contenu des pages commence plus bas.
        ========================================== */

        .app-pages.avec-entete-global {
          padding-top: 205px !important;
          box-sizing: border-box;
        }

        /* Cacher les anciens en-têtes des pages. */
        .app-pages.avec-entete-global .entete-wirdouna {
          display: none !important;
        }

        /* Cacher l'ancien en-tête personnalisé
           de la page Accueil. */
        .app-pages.avec-entete-global > main > header {
          display: none !important;
        }

        /* ==========================================
           7. ADAPTATION AUX PETITS TÉLÉPHONES
        ========================================== */

        @media (max-width: 420px) {

          .entete-wirdouna {
            height: 190px;
          }

          .entete-logo-cadre {
            top: 17px;
            width: 55%;
            min-width: 175px;
            height: 68px;
            gap: 7px;
          }

          .entete-livre {
            width: 30px;
            height: 30px;
          }

          .entete-nom {
            font-size: 20px;
          }

          .entete-bouton {
            width: 39px;
            height: 39px;
            top: 25px;
          }

          .entete-bouton svg {
            width: 22px;
            height: 22px;
          }

          .entete-retour {
            left: 9px;
          }

          .entete-parametres {
            right: 9px;
          }

          .entete-cadre-svg {
            top: 15px;
            height: 170px;
          }

          .entete-mosquee {
            top: 82px;
            width: 165px;
            height: 86px;
          }

          .app-pages.avec-entete-global {
            padding-top: 190px !important;
          }
        }

        /* ==========================================
           8. RESPECTER LES PRÉFÉRENCES DE MOUVEMENT
        ========================================== */

        @media (prefers-reduced-motion: reduce) {
          .entete-mosquee-lueur {
            animation: none;
          }

          .entete-bouton {
            transition: none;
          }
        }

      `}</style>

      {/* ==================================================
          CONTENEUR DE L'EN-TÊTE
      ================================================== */}

      <header className="entete-wirdouna">

        {/* ==============================================
            GRANDE ARCHE DORÉE
        ============================================== */}

        <svg
          className="entete-cadre-svg entete-arche-lumiere"
          viewBox="0 0 900 180"
          preserveAspectRatio="none"
          aria-hidden="true"
        >

          {/* Contour principal */}
          <path
            d="
              M 0 170
              L 0 110
              Q 0 87 25 78
              L 115 52
              Q 170 46 195 19
              Q 205 5 230 5
              L 670 5
              Q 695 5 705 19
              Q 730 46 785 52
              L 875 78
              Q 900 87 900 110
              L 900 170
            "
            fill="none"
            stroke="#CBA653"
            strokeWidth="2"
          />

          {/* Reflet intérieur */}
          <path
            d="
              M 0 174
              L 0 114
              Q 0 91 25 82
              L 115 56
              Q 170 50 195 23
              Q 205 9 230 9
              L 670 9
              Q 695 9 705 23
              Q 730 50 785 56
              L 875 82
              Q 900 91 900 114
              L 900 174
            "
            fill="none"
            stroke="rgba(255,225,155,0.24)"
            strokeWidth="1"
          />

        </svg>

        {/* ==============================================
            BOUTON RETOUR
        ============================================== */}

        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="entete-bouton entete-retour"
            aria-label="Retour à la page précédente"
            title="Retour"
          >
            <svg viewBox="0 0 24 24">
              <path d="M19 12H5" />
              <path d="M12 19L5 12L12 5" />
            </svg>
          </button>
        ) : (
          <Link
            to={retour}
            className="entete-bouton entete-retour"
            aria-label="Retour à l'accueil"
            title="Accueil"
          >
            <svg viewBox="0 0 24 24">
              <path d="M19 12H5" />
              <path d="M12 19L5 12L12 5" />
            </svg>
          </Link>
        )}

        {/* ==============================================
            LOGO WIRDOUNA
        ============================================== */}

        <div className="entete-logo-cadre">

          {/* Livre ouvert */}
          <svg
            className="entete-livre"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
          >

            <path
              d="M24 13C18 7 10 9 5 11V35C12 32 19 33 24 39"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            <path
              d="M24 13C30 7 38 9 43 11V35C36 32 29 33 24 39"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            <path
              d="M24 13V39"
              stroke="currentColor"
              strokeWidth="2"
            />

            <path
              d="M10 16L18 17M10 21L18 22M10 26L18 27"
              stroke="currentColor"
              strokeWidth="1.3"
            />

            <path
              d="M30 17L38 16M30 22L38 21M30 27L38 26"
              stroke="currentColor"
              strokeWidth="1.3"
            />

          </svg>

          <span className="entete-nom">
            Wirdouna
          </span>

        </div>

        {/* ==============================================
            PETITE MOSQUÉE DORÉE
        ============================================== */}

        <svg
          className="entete-mosquee"
          viewBox="0 0 220 110"
          aria-hidden="true"
        >

          <defs>

            {/* Dégradé doré */}
            <linearGradient
              id="mosqueeOr"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#FFF0B4" />
              <stop offset="45%" stopColor="#E7C36B" />
              <stop offset="100%" stopColor="#A77B2D" />
            </linearGradient>

            {/* Halo lumineux */}
            <radialGradient id="mosqueeLueur">
              <stop
                offset="0%"
                stopColor="#F7D879"
                stopOpacity="0.65"
              />

              <stop
                offset="100%"
                stopColor="#F7D879"
                stopOpacity="0"
              />
            </radialGradient>

          </defs>

          {/* Lumière autour de la mosquée */}
          <ellipse
            className="entete-mosquee-lueur"
            cx="110"
            cy="70"
            rx="85"
            ry="37"
            fill="url(#mosqueeLueur)"
          />

          {/* Ligne de base */}
          <path
            d="M18 96 Q110 84 202 96"
            fill="none"
            stroke="#CBA653"
            strokeWidth="1.5"
          />

          {/* Minaret gauche */}
          <path
            d="
              M42 92
              L42 52
              L47 45
              L52 52
              L52 92
              Z
            "
            fill="url(#mosqueeOr)"
          />

          <path
            d="M39 52 L55 52 L47 40 Z"
            fill="url(#mosqueeOr)"
          />

          <path
            d="M44 43 L47 34 L50 43"
            fill="url(#mosqueeOr)"
          />

          {/* Minaret droit */}
          <path
            d="
              M168 92
              L168 52
              L173 45
              L178 52
              L178 92
              Z
            "
            fill="url(#mosqueeOr)"
          />

          <path
            d="M165 52 L181 52 L173 40 Z"
            fill="url(#mosqueeOr)"
          />

          <path
            d="M170 43 L173 34 L176 43"
            fill="url(#mosqueeOr)"
          />

          {/* Corps de la mosquée */}
          <path
            d="
              M62 94
              L62 72
              Q62 66 69 63
              Q80 55 85 51
              Q94 42 110 39
              Q126 42 135 51
              Q140 55 151 63
              Q158 66 158 72
              L158 94
              Z
            "
            fill="url(#mosqueeOr)"
          />

          {/* Dôme central */}
          <path
            d="
              M78 60
              Q78 29 110 19
              Q142 29 142 60
              Z
            "
            fill="url(#mosqueeOr)"
          />

          {/* Croissant au sommet */}
          <path
            d="
              M110 6
              C100 10 101 25 112 27
              C105 29 97 23 98 15
              C99 8 105 4 110 6
              Z
            "
            fill="#F5D982"
          />

          {/* Porte centrale */}
          <path
            d="
              M100 94
              L100 78
              Q110 65 120 78
              L120 94
              Z
            "
            fill="#173522"
            stroke="#CBA653"
            strokeWidth="1"
          />

          {/* Fenêtre gauche */}
          <path
            d="M77 73 Q83 64 89 73 L89 83 L77 83 Z"
            fill="#183522"
          />

          {/* Fenêtre droite */}
          <path
            d="M131 73 Q137 64 143 73 L143 83 L131 83 Z"
            fill="#183522"
          />

          {/* Petites étoiles dorées */}
          <circle cx="28" cy="29" r="1.8" fill="#F4D889" />
          <circle cx="190" cy="29" r="1.8" fill="#F4D889" />
          <circle cx="110" cy="2" r="1.5" fill="#F4D889" />

        </svg>

        {/* ==============================================
            BOUTON PARAMÈTRES
        ============================================== */}

        <Link
          to="/parametres"
          className="entete-bouton entete-parametres"
          aria-label="Paramètres"
          title="Paramètres"
        >
          <svg viewBox="0 0 24 24">

            <circle
              cx="12"
              cy="12"
              r="3"
            />

            <path d="
              M19.4 15
              L21 16.2
              L19.2 19.2
              L17.9 18.4
              L15.9 19.2
              L15.6 21
              L12.4 21
              L12.1 19.2
              L10.1 18.4
              L8.8 19.2
              L7 16.2
              L8.6 15
              L8.6 13
              L7 11.8
              L8.8 8.8
              L10.1 9.6
              L12.1 8.8
              L12.4 7
              L15.6 7
              L15.9 8.8
              L17.9 9.6
              L19.2 8.8
              L21 11.8
              L19.4 13
              Z
            " />

          </svg>
        </Link>

      </header>
    </>
  )
}

export default Entete
