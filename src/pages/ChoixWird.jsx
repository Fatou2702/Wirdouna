
import { useNavigate } from 'react-router-dom'

// ======================================================
// PAGE : CHOIX DES WIRDS
// Bibliothèque spirituelle de Wirdouna
// Design vert émeraude et or lumineux.
// ======================================================

function ChoixWird() {
  const navigate = useNavigate()

  // Liste des catégories disponibles.
  const categories = [
    {
      id: 1,
      nom: 'Istighfar',
      description: 'Les formules de demande de pardon',
      symbole: '✦',
      nombre: '01',
    },
    {
      id: 2,
      nom: 'Dhikr et invocations',
      description: 'Les rappels et les invocations',
      symbole: '◇',
      nombre: '02',
    },
    {
      id: 3,
      nom: 'Salatoul Nabi',
      description: 'Les prières sur le Prophète ﷺ',
      symbole: '☾',
      nombre: '03',
    },
    {
      id: 4,
      nom: 'Les 99 noms d’Allah',
      description: 'Découvrir et sélectionner les beaux noms',
      symbole: '✧',
      nombre: '04',
    },
    {
      id: 5,
      nom: 'Askar',
      description: 'Les rappels et invocations du quotidien',
      symbole: '❋',
      nombre: '05',
    },
  ]

  // Ouvrir directement la catégorie sélectionnée.
  function ouvrirCategorie(categorie) {
    navigate('/categorie', {
      state: { categorie },
    })
  }

  return (
    <div className="choix-wird-page">

      <style>{`

        /* ==========================================
           1. PAGE GÉNÉRALE
        ========================================== */

        .choix-wird-page {
          min-height: 100vh;
          width: 100%;
          box-sizing: border-box;

          color: #F0E7D2;
          font-family: Georgia, serif;

          /* On laisse apparaître le décor global. */
          background: transparent;

          padding: 12px 0 120px;
          position: relative;
          overflow: hidden;
        }

        /* Lumière émeraude diffuse en haut. */
        .choix-lueur-haut {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);

          width: 100%;
          max-width: 650px;
          height: 260px;

          background: radial-gradient(
            ellipse at center,
            rgba(36, 164, 105, 0.19),
            rgba(14, 89, 55, 0.09) 48%,
            transparent 75%
          );

          pointer-events: none;
          z-index: 0;
        }

        .choix-contenu {
          position: relative;
          z-index: 1;

          width: min(100% - 36px, 650px);
          margin: 0 auto;
        }

        /* ==========================================
           2. PRÉSENTATION
        ========================================== */

        .choix-introduction {
          text-align: center;
          padding: 20px 10px 30px;
        }

        .choix-label {
          color: #E0C477;
          font-size: 10px;
          letter-spacing: 3px;
          font-weight: bold;

          margin: 0 0 13px;

          text-shadow:
            0 0 9px rgba(214, 182, 109, 0.25);
        }

        .choix-titre {
          color: #F5EACB;

          font-size: clamp(27px, 6vw, 37px);
          font-weight: normal;

          margin: 0;

          text-shadow:
            0 0 12px rgba(214, 182, 109, 0.12);
        }

        .choix-description {
          color: #C2DCCB;

          font-size: 14px;
          line-height: 1.8;

          max-width: 440px;
          margin: 14px auto 0;
        }

        .choix-ornement {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;

          margin-top: 19px;

          color: #E4C477;
          font-size: 19px;

          text-shadow:
            0 0 12px rgba(230, 192, 105, 0.6);
        }

        .choix-ornement::before,
        .choix-ornement::after {
          content: '';

          width: 55px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(214, 182, 109, 0.75)
          );
        }

        .choix-ornement::after {
          transform: rotate(180deg);
        }

        /* ==========================================
           3. LISTE DES CATÉGORIES
        ========================================== */

        .choix-liste {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        /* ==========================================
           4. CARTES ÉMERAUDE
        ========================================== */

        .choix-carte {
          position: relative;

          width: 100%;
          min-height: 108px;

          display: flex;
          align-items: center;
          gap: 15px;

          padding: 17px 16px;
          box-sizing: border-box;

          text-align: left;

          border-radius: 17px;

          border: 1px solid rgba(120, 203, 151, 0.32);

          background: linear-gradient(
            115deg,
            rgba(22, 94, 60, 0.88),
            rgba(12, 57, 39, 0.94) 55%,
            rgba(8, 42, 30, 0.96)
          );

          color: #F5EACB;

          cursor: pointer;
          font-family: Georgia, serif;

          box-shadow:
            0 5px 18px rgba(0, 0, 0, 0.17),
            0 0 12px rgba(35, 144, 87, 0.10),
            inset 0 1px 0 rgba(210, 255, 220, 0.08);

          transition:
            transform 0.22s ease,
            border-color 0.22s ease,
            box-shadow 0.22s ease,
            background 0.22s ease;

          overflow: hidden;
        }

        /* Reflet lumineux sur chaque carte. */
        .choix-carte::before {
          content: '';

          position: absolute;
          top: 0;
          left: -100%;

          width: 55%;
          height: 100%;

          background: linear-gradient(
            110deg,
            transparent,
            rgba(201, 255, 214, 0.08),
            transparent
          );

          transform: skewX(-18deg);
          transition: left 0.6s ease;

          pointer-events: none;
        }

        .choix-carte:hover::before {
          left: 150%;
        }

        .choix-carte:hover {
          transform: translateY(-2px);

          border-color: rgba(224, 196, 119, 0.65);

          box-shadow:
            0 7px 22px rgba(0, 0, 0, 0.20),
            0 0 17px rgba(41, 164, 99, 0.18);
        }

        .choix-carte:active {
          transform: scale(0.985);
        }

        /* ==========================================
           5. SYMBOLE DORÉ
        ========================================== */

        .choix-symbole {
          width: 48px;
          height: 48px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 14px;

          background: linear-gradient(
            145deg,
            rgba(233, 201, 126, 0.19),
            rgba(214, 182, 109, 0.07)
          );

          border: 1px solid rgba(224, 196, 119, 0.38);

          color: #F1D78F;
          font-size: 25px;

          text-shadow:
            0 0 10px rgba(231, 199, 121, 0.45);

          box-shadow:
            inset 0 0 12px rgba(214, 182, 109, 0.06),
            0 0 9px rgba(214, 182, 109, 0.08);
        }

        /* ==========================================
           6. INFORMATIONS
        ========================================== */

        .choix-informations {
          display: flex;
          flex-direction: column;

          flex: 1;
          min-width: 0;

          gap: 5px;
        }

        .choix-numero {
          color: #E8CB83;

          font-size: 9px;
          letter-spacing: 2px;
          font-weight: bold;
        }

        .choix-nom {
          color: #F5EACB;

          font-size: 17px;
          font-weight: normal;

          line-height: 1.35;
        }

        .choix-sous-titre {
          color: #C2DCCB;

          font-size: 12px;
          line-height: 1.5;
        }

        /* ==========================================
           7. FLÈCHE
        ========================================== */

        .choix-fleche {
          flex-shrink: 0;

          width: 31px;
          height: 31px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 50%;

          color: #E8CB83;
          font-size: 21px;

          background: rgba(214, 182, 109, 0.08);

          border: 1px solid rgba(214, 182, 109, 0.22);

          transition:
            transform 0.2s ease,
            background 0.2s ease;
        }

        .choix-carte:hover .choix-fleche {
          transform: translateX(3px);

          background: rgba(214, 182, 109, 0.18);
        }

        /* ==========================================
           8. PETITS ÉCRANS
        ========================================== */

        @media (max-width: 420px) {

          .choix-wird-page {
            padding-top: 8px;
          }

          .choix-contenu {
            width: calc(100% - 28px);
          }

          .choix-introduction {
            padding: 16px 5px 23px;
          }

          .choix-label {
            font-size: 9px;
            letter-spacing: 2.2px;
          }

          .choix-titre {
            font-size: 29px;
          }

          .choix-description {
            font-size: 13px;
            line-height: 1.65;
          }

          .choix-liste {
            gap: 12px;
          }

          .choix-carte {
            min-height: 98px;
            padding: 14px 12px;
            gap: 12px;
          }

          .choix-symbole {
            width: 43px;
            height: 43px;
            font-size: 22px;
          }

          .choix-nom {
            font-size: 15px;
          }

          .choix-sous-titre {
            font-size: 11px;
          }

          .choix-fleche {
            width: 27px;
            height: 27px;
            font-size: 19px;
          }
        }

        /* ==========================================
           9. ACCESSIBILITÉ
        ========================================== */

        @media (prefers-reduced-motion: reduce) {
          .choix-carte,
          .choix-carte::before,
          .choix-fleche {
            transition: none;
          }
        }

      `}</style>

      {/* Lumière décorative propre à la page. */}
      <div className="choix-lueur-haut" />

      <main className="choix-contenu">

        {/* Présentation de la bibliothèque. */}
        <section className="choix-introduction">

          <p className="choix-label">
            TA BIBLIOTHÈQUE SPIRITUELLE
          </p>

          <h1 className="choix-titre">
            Choisis ton wird
          </h1>

          <p className="choix-description">
            Sélectionne une rubrique pour découvrir directement
            les rappels et invocations disponibles.
          </p>

          <div className="choix-ornement">
            ✦
          </div>

        </section>

        {/* Liste des catégories. */}
        <section className="choix-liste">

          {categories.map((categorie) => (

            <button
              key={categorie.id}
              type="button"
              className="choix-carte"
              onClick={() => ouvrirCategorie(categorie)}
              aria-label={`Ouvrir la catégorie ${categorie.nom}`}
            >

              <span className="choix-symbole">
                {categorie.symbole}
              </span>

              <span className="choix-informations">

                <span className="choix-numero">
                  RUBRIQUE {categorie.nombre}
                </span>

                <span className="choix-nom">
                  {categorie.nom}
                </span>

                <span className="choix-sous-titre">
                  {categorie.description}
                </span>

              </span>

              <span className="choix-fleche">
                →
              </span>

            </button>

          ))}

        </section>

      </main>

    </div>
  )
}

export default ChoixWird
