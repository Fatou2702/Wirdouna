 
import { Link } from 'react-router-dom'

// ======================================================
// EN-TÊTE GLOBAL DE WIRDOUNA
// Arche dorée et logo horizontal.
// La décoration de la mosquée a été supprimée.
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
          height: 125px;
          flex-shrink: 0;
          box-sizing: border-box;

          display: flex;
          justify-content: center;
          align-items: flex-start;

          background: linear-gradient(
            180deg,
            rgba(2, 19, 11, 0.98),
            rgba(3, 27, 16, 0.88),
            rgba(3, 27, 16, 0.35),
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
           2. ARCHE DORÉE
        ========================================== */

        .entete-cadre-svg {
          position: absolute;
          top: 8px;
          left: 0;
          width: 100%;
          height: 110px;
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
          top: 15px;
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
           4. BOUTONS RETOUR ET PARAMÈTRES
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
           5. ESPACE SOUS L'EN-TÊTE
        ========================================== */

        .app-pages.avec-entete-global {
          padding-top: 125px !important;
          box-sizing: border-box;
        }

        /* Cacher les anciens en-têtes des pages. */

        .app-pages.avec-entete-global .entete-wirdouna {
          display: none !important;
        }

        .app-pages.avec-entete-global > main > header {
          display: none !important;
        }

        /* ==========================================
           6. ADAPTATION AUX PETITS TÉLÉPHONES
        ========================================== */

        @media (max-width: 420px) {

          .entete-wirdouna {
            height: 115px;
          }

          .entete-logo-cadre {
            top: 17px;
            width: 55%;
            min-width: 165px;
            height: 65px;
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
            top: 29px;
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
            top: 8px;
            height: 105px;
          }

          .app-pages.avec-entete-global {
            padding-top: 115px !important;
          }
        }

        /* ==========================================
           7. RESPECTER LES PRÉFÉRENCES DE MOUVEMENT
        ========================================== */

        @media (prefers-reduced-motion: reduce) {
          .entete-bouton {
            transition: none;
          }
        }

      `}</style>

      {/* CONTENEUR DE L'EN-TÊTE */}

      <header className="entete-wirdouna">

        {/* GRANDE ARCHE DORÉE */}

        <svg
          className="entete-cadre-svg entete-arche-lumiere"
          viewBox="0 0 900 180"
          preserveAspectRatio="none"
          aria-hidden="true"
        >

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

        {/* BOUTON RETOUR */}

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

        {/* LOGO WIRDOUNA */}

        <div className="entete-logo-cadre">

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

        {/* BOUTON PARAMÈTRES */}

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
