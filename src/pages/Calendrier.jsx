
import { useEffect, useMemo, useState } from 'react'

// ======================================================
// OUTILS POUR LE CALENDRIER HÉGIRIEN
// ======================================================

const formatteurHijri = new Intl.DateTimeFormat(
  'fr-FR-u-ca-islamic-umalqura',
  {
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
  }
)

const formatteurMoisHijri = new Intl.DateTimeFormat(
  'fr-FR-u-ca-islamic-umalqura',
  { month: 'long' }
)

const moisGregoriens = [
  'Janvier', 'Février', 'Mars', 'Avril',
  'Mai', 'Juin', 'Juillet', 'Août',
  'Septembre', 'Octobre', 'Novembre', 'Décembre'
]

const joursSemaine = [
  'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'
]

// ======================================================
// ÉVÉNEMENTS ISLAMIQUES ET EXPLICATIONS
// ======================================================

// Les dates sont indicatives et dépendent de l'observation lunaire.
// Les pratiques présentées comme recommandées ne sont pas des obligations.
const evenementsIslamiques = [
  {
    mois: 1,
    jour: 1,
    titre: 'Nouvel an hégirien',
    description: 'Début du mois de Mouharram et nouvelle année hégirienne.',
    importance:
      'Le mois de Mouharram marque le début de l’année du calendrier hégirien. Il rappelle l’Hégire, l’émigration du Prophète Muhammad ﷺ de La Mecque vers Médine, événement majeur de l’histoire musulmane.',
    pratique:
      'C’est une occasion de faire le bilan de ses actions, de renouveler ses bonnes intentions, de multiplier les bonnes œuvres et de demander à Allah de bénir l’année. Aucun rite particulier n’est établi spécialement pour le premier jour de l’année hégirienne.',
    type: 'important',
    icone: '🌙',
    reference: 'Mouharram est l’un des quatre mois sacrés mentionnés dans le Coran (sourate At-Tawbah, 9:36).',
  },
  {
    mois: 1,
    jour: 10,
    titre: 'Achoura',
    description: 'Jour de jeûne recommandé au mois de Mouharram.',
    importance:
      'Achoura correspond au dixième jour de Mouharram. Les hadiths rapportent que le Prophète ﷺ a jeûné ce jour et a expliqué qu’Allah y avait accordé le salut à Moussa (Moïse) et à son peuple face à Pharaon.',
    pratique:
      'Le jeûne d’Achoura est fortement recommandé, mais il n’est pas obligatoire. Le Prophète ﷺ avait l’intention de jeûner également le neuvième jour. Il est donc recommandé de jeûner le 9 et le 10, ou le 10 et le 11 de Mouharram. Le jeûne d’Achoura est une cause d’expiation des péchés de l’année précédente.',
    type: 'jeune',
    icone: '✨',
    reference: 'Sahih Muslim 1162 : mérite du jeûne d’Achoura.',
  },
  {
    mois: 3,
    jour: 12,
    titre: 'Mawlid an-Nabi',
    description: 'Date traditionnellement associée à la naissance du Prophète ﷺ.',
    importance:
      'Le 12 Rabi al-Awwal est traditionnellement associé à la naissance du Prophète Muhammad ﷺ dans de nombreuses communautés. La date exacte de sa naissance fait toutefois l’objet de divergences historiques.',
    pratique:
      'L’amour du Prophète ﷺ se manifeste notamment en apprenant sa vie, en suivant sa Sunna, en adoptant son bon comportement et en multipliant les prières sur lui. La célébration du Mawlid fait l’objet de divergences entre savants et communautés : cette date ne doit donc pas être présentée comme une fête religieuse obligatoire ou comme une pratique unanimement établie.',
    type: 'important',
    icone: '🕌',
    reference: 'La date et les modalités de célébration font l’objet de divergences.',
  },
  {
    mois: 7,
    jour: 1,
    titre: 'Début du mois de Rajab',
    description: 'Entrée dans l’un des quatre mois sacrés.',
    importance:
      'Rajab est l’un des quatre mois sacrés en islam. Ces mois ont un caractère particulier et invitent le croyant à préserver ses actes, à éviter l’injustice et à multiplier les bonnes œuvres.',
    pratique:
      'On peut accomplir les adorations habituelles : prières, lecture du Coran, invocations, aumônes et jeûnes surérogatoires selon ses possibilités. Il faut cependant éviter d’attribuer à Rajab un jeûne, une prière ou un rituel spécial comme étant établi de manière authentique sans preuve fiable.',
    type: 'mois',
    icone: '🌙',
    reference: 'Coran, sourate At-Tawbah, 9:36.',
  },
  {
    mois: 8,
    jour: 1,
    titre: 'Début du mois de Chaabane',
    description: 'Mois qui précède le Ramadan.',
    importance:
      'Chaabane est le mois qui précède Ramadan. Aïcha رضي الله عنها rapporte que le Prophète ﷺ jeûnait davantage pendant Chaabane que durant les autres mois, en dehors de Ramadan.',
    pratique:
      'Il est possible de multiplier les jeûnes surérogatoires pendant ce mois, selon sa capacité et sans se mettre en difficulté. C’est également une bonne période pour se préparer au Ramadan par la lecture du Coran, les invocations et l’organisation de ses journées.',
    type: 'mois',
    icone: '🌙',
    reference: 'Sahih al-Bukhari 1969.',
  },
  {
    mois: 9,
    jour: 1,
    titre: 'Début du Ramadan',
    description: 'Début du mois béni du jeûne.',
    importance:
      'Ramadan est le neuvième mois du calendrier hégirien. C’est le mois du jeûne obligatoire pour les musulmans qui remplissent les conditions, du Coran, de la prière et de la recherche du pardon d’Allah. Le Coran rappelle que sa révélation a commencé pendant ce mois.',
    pratique:
      'Jeûner du lever de l’aube jusqu’au coucher du soleil, accomplir les prières, préserver son comportement, lire le Coran, faire des invocations et donner en aumône. Les prières nocturnes et la recherche de Laylat al-Qadr font également partie des grandes occasions de ce mois.',
    type: 'ramadan',
    icone: '🌙',
    reference: 'Coran, sourate Al-Baqara, 2:183-185.',
  },
  {
    mois: 9,
    jour: 17,
    titre: 'Jour de Badr',
    description: 'Date traditionnellement associée à la bataille de Badr.',
    importance:
      'Le 17 Ramadan est traditionnellement associé à la bataille de Badr, un événement majeur de l’histoire des premiers musulmans. Le Coran évoque le secours accordé par Allah aux croyants lors de cette bataille.',
    pratique:
      'Il n’existe pas de jeûne ou de prière spécifique authentiquement établi pour cette date. On peut étudier cet événement, méditer sur les enseignements de foi, de patience et de confiance en Allah, et poursuivre les adorations habituelles du Ramadan.',
    type: 'important',
    icone: '⭐',
    reference: 'Coran, sourate Al-Anfal, 8:5-19.',
  },
  {
    mois: 10,
    jour: 1,
    titre: 'Aïd al-Fitr',
    description: 'Fête qui marque la fin du mois de Ramadan.',
    importance:
      'Aïd al-Fitr est la fête qui marque la fin du jeûne de Ramadan. C’est une journée de gratitude envers Allah, de joie, de partage et de rapprochement entre les familles et les membres de la communauté.',
    pratique:
      'Accomplir la prière de l’Aïd, s’acquitter de la zakat al-fitr avant la prière de l’Aïd selon les règles applicables, invoquer Allah, entretenir les liens familiaux et partager la joie avec les autres. Le jour de l’Aïd al-Fitr, le jeûne n’est pas permis.',
    type: 'fete',
    icone: '🎉',
    reference: 'Sahih al-Bukhari 1509 : zakat al-fitr avant la prière de l’Aïd.',
  },
  {
    mois: 12,
    jour: 9,
    titre: 'Jour de Arafat',
    description: 'Journée centrale du pèlerinage à La Mecque.',
    importance:
      'Le jour d’Arafat est l’un des jours les plus importants de l’année islamique. Les pèlerins se rassemblent dans la plaine d’Arafat pour accomplir un pilier essentiel du Hajj. Pour les personnes qui ne font pas le pèlerinage, le jeûne de ce jour est particulièrement recommandé.',
    pratique:
      'Pour les personnes qui ne sont pas en pèlerinage, le jeûne d’Arafat est recommandé. Le Prophète ﷺ a indiqué qu’il est une cause d’expiation des péchés de l’année précédente et de l’année suivante. Il est également recommandé de multiplier les invocations et le rappel d’Allah. Les pèlerins présents à Arafat suivent les règles propres au Hajj.',
    type: 'jeune',
    icone: '🤲',
    reference: 'Sahih Muslim 1162 : mérite du jeûne du jour d’Arafat.',
  },
  {
    mois: 12,
    jour: 10,
    titre: 'Aïd al-Adha',
    description: 'La grande fête du sacrifice.',
    importance:
      'Aïd al-Adha, également appelée fête du sacrifice, rappelle la soumission à Allah et l’épreuve du prophète Ibrahim عليه السلام. Elle se déroule pendant les jours du pèlerinage et constitue l’une des deux grandes fêtes musulmanes.',
    pratique:
      'Accomplir la prière de l’Aïd, glorifier Allah et, pour les personnes qui en ont les moyens et selon les règles applicables, accomplir le sacrifice. La viande peut être partagée avec la famille, les proches et les personnes dans le besoin. Il est interdit de jeûner le jour de l’Aïd.',
    type: 'fete',
    icone: '🕌',
    reference: 'Coran, sourate Al-Kawthar, 108:2. Le sacrifice est également évoqué dans la sourate Al-Hajj.',
  },
  {
    mois: 12,
    jour: 11,
    titre: 'Jours de Tachriq',
    description: 'Jours qui suivent l’Aïd al-Adha.',
    importance:
      'Les jours de Tachriq correspondent aux 11, 12 et 13 de Dhul-Hijjah. Ce sont des jours de fête, de nourriture, de boisson et de rappel d’Allah.',
    pratique:
      'Multiplier le takbir et le rappel d’Allah, profiter des moments en famille et partager les repas. Le jeûne n’est généralement pas permis pendant ces jours, avec une exception prévue pour certains pèlerins qui ne trouvent pas de sacrifice à offrir.',
    type: 'important',
    icone: '✨',
    reference: 'Sahih Muslim 1141a et 1142a.',
  },
]

// ======================================================
// FONCTIONS DE DATE
// ======================================================

function obtenirDateHijri(date) {
  const parties = formatteurHijri.formatToParts(date)

  const jour = Number(
    parties.find((partie) => partie.type === 'day')?.value
  )

  const mois = Number(
    parties.find((partie) => partie.type === 'month')?.value
  )

  const annee = Number(
    parties.find((partie) => partie.type === 'year')?.value
  )

  const nomMois = formatteurMoisHijri.format(date)

  return { jour, mois, annee, nomMois }
}

function ajouterJours(date, nombre) {
  const nouvelleDate = new Date(date)
  nouvelleDate.setDate(nouvelleDate.getDate() + nombre)
  return nouvelleDate
}

function obtenirCleDate(date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
}

function estMemeJour(date1, date2) {
  return obtenirCleDate(date1) === obtenirCleDate(date2)
}

function obtenirEvenement(hijri) {
  return evenementsIslamiques.find(
    (evenement) =>
      evenement.mois === hijri.mois &&
      evenement.jour === hijri.jour
  )
}

// ======================================================
// PAGE CALENDRIER
// ======================================================

function Calendrier() {
  const aujourdHui = new Date()

  const [moisAffiche, setMoisAffiche] = useState(
    new Date(
      aujourdHui.getFullYear(),
      aujourdHui.getMonth(),
      1
    )
  )

  const [dateSelectionnee, setDateSelectionnee] = useState(
    new Date(
      aujourdHui.getFullYear(),
      aujourdHui.getMonth(),
      aujourdHui.getDate()
    )
  )

  const [decalage, setDecalage] = useState(() => {
    const valeur = Number(
      localStorage.getItem('wirdouna-calendrier-decalage') || 0
    )

    return [-1, 0, 1].includes(valeur) ? valeur : 0
  })

  const [afficherReglage, setAfficherReglage] = useState(false)

  // Identifiant de l'événement dont la description est ouverte.
  const [evenementOuvert, setEvenementOuvert] = useState(null)

  useEffect(() => {
    localStorage.setItem(
      'wirdouna-calendrier-decalage',
      String(decalage)
    )
  }, [decalage])

  // ====================================================
  // CALCUL DES JOURS DU MOIS
  // ====================================================

  const joursDuCalendrier = useMemo(() => {
    const annee = moisAffiche.getFullYear()
    const mois = moisAffiche.getMonth()

    const premierJour = new Date(annee, mois, 1)
    const dernierJour = new Date(annee, mois + 1, 0)

    const decalageDebut = (premierJour.getDay() + 6) % 7
    const nombreJours = dernierJour.getDate()

    const nombreCases = Math.ceil(
      (decalageDebut + nombreJours) / 7
    ) * 7

    return Array.from({ length: nombreCases }, (_, index) => {
      const numeroJour = index - decalageDebut + 1

      if (numeroJour < 1 || numeroJour > nombreJours) {
        return null
      }

      const date = new Date(annee, mois, numeroJour)
      const datePourHijri = ajouterJours(date, decalage)
      const hijri = obtenirDateHijri(datePourHijri)
      const evenement = obtenirEvenement(hijri)

      return {
        date,
        hijri,
        evenement,
        estAujourdHui: estMemeJour(date, aujourdHui),
        estSelectionne: estMemeJour(date, dateSelectionnee),
        estJourBlanc: [13, 14, 15].includes(hijri.jour),
      }
    })
  }, [moisAffiche, dateSelectionnee, decalage])

  // ====================================================
  // INFORMATIONS SUR LE JOUR SÉLECTIONNÉ
  // ====================================================

  const dateHijriSelectionnee = obtenirDateHijri(
    ajouterJours(dateSelectionnee, decalage)
  )

  const evenementSelectionne = obtenirEvenement(
    dateHijriSelectionnee
  )

  const estJourBlancSelectionne = [13, 14, 15].includes(
    dateHijriSelectionnee.jour
  )

  const evenementsDuMois = joursDuCalendrier.filter(
    (jour) => jour?.evenement
  )

  // ====================================================
  // ACTIONS
  // ====================================================

  function changerMois(direction) {
    const nouveauMois = new Date(
      moisAffiche.getFullYear(),
      moisAffiche.getMonth() + direction,
      1
    )

    setMoisAffiche(nouveauMois)
    setDateSelectionnee(nouveauMois)
    setEvenementOuvert(null)
  }

  function revenirAujourdhui() {
    const maintenant = new Date()

    const date = new Date(
      maintenant.getFullYear(),
      maintenant.getMonth(),
      maintenant.getDate()
    )

    setMoisAffiche(
      new Date(date.getFullYear(), date.getMonth(), 1)
    )

    setDateSelectionnee(date)
    setEvenementOuvert(null)
  }

  function choisirDecalage(valeur) {
    setDecalage(valeur)
    setEvenementOuvert(null)
  }

  function ouvrirEvenement(jour) {
    const identifiant = obtenirCleDate(jour.date)

    setDateSelectionnee(jour.date)

    setEvenementOuvert((actuel) =>
      actuel === identifiant ? null : identifiant
    )
  }

  // ====================================================
  // AFFICHAGE
  // ====================================================

  return (
    <main style={styles.page}>
      <div style={styles.contenu}>

        {/* INTRODUCTION */}
        <section style={styles.introduction}>
          <div style={styles.introductionIcon}>☪</div>

          <p style={styles.surTitre}>
            AU RYTHME DU CALENDRIER LUNAIRE
          </p>

          <h1 style={styles.titre}>
            Calendrier islamique
          </h1>

          <p style={styles.sousTitre}>
            Organise tes journées autour des dates importantes
            de notre calendrier hégirien.
          </p>
        </section>

        {/* CARTE DU MOIS */}
        <section style={styles.calendrierCard}>

          <div style={styles.calendrierEntete}>
            <button
              type="button"
              style={styles.boutonMois}
              onClick={() => changerMois(-1)}
              aria-label="Mois précédent"
            >
              ‹
            </button>

            <div style={styles.titreMois}>
              <h2>
                {moisGregoriens[moisAffiche.getMonth()]}
              </h2>
              <p>{moisAffiche.getFullYear()}</p>
            </div>

            <button
              type="button"
              style={styles.boutonMois}
              onClick={() => changerMois(1)}
              aria-label="Mois suivant"
            >
              ›
            </button>
          </div>

          <button
            type="button"
            style={styles.boutonAujourdHui}
            onClick={revenirAujourdhui}
          >
            Revenir à aujourd'hui
          </button>

          <div style={styles.grilleJours}>
            {joursSemaine.map((jour) => (
              <div key={jour} style={styles.nomJour}>
                {jour}
              </div>
            ))}
          </div>

          <div style={styles.grilleCalendrier}>
            {joursDuCalendrier.map((jour, index) => {
              if (!jour) {
                return (
                  <div
                    key={`vide-${index}`}
                    style={styles.caseVide}
                  />
                )
              }

              const styleJour = {
                ...styles.caseJour,
                ...(jour.estSelectionne
                  ? styles.caseSelectionnee
                  : {}),
                ...(jour.estAujourdHui
                  ? styles.caseAujourdhui
                  : {}),
                ...(jour.estJourBlanc
                  ? styles.caseJourBlanc
                  : {}),
              }

              return (
                <button
                  type="button"
                  key={obtenirCleDate(jour.date)}
                  onClick={() => {
                    setDateSelectionnee(jour.date)
                    setEvenementOuvert(null)
                  }}
                  style={styleJour}
                  aria-label={`${jour.date.getDate()} ${moisGregoriens[jour.date.getMonth()]}, ${jour.hijri.jour} ${jour.hijri.nomMois} hégirien`}
                >
                  <span style={styles.numeroGreg}>
                    {jour.date.getDate()}
                  </span>

                  <span style={styles.numeroHijri}>
                    {jour.hijri.jour}
                  </span>

                  {jour.estJourBlanc && (
                    <span style={styles.pointBlanc} />
                  )}

                  {jour.evenement && (
                    <span style={styles.pointEvenement} />
                  )}
                </button>
              )
            })}
          </div>

          <div style={styles.legende}>
            <div style={styles.legendeItem}>
              <span style={styles.legendeBlanc} />
              <span>Jours blancs</span>
            </div>

            <div style={styles.legendeItem}>
              <span style={styles.legendeEvenement} />
              <span>Événement islamique</span>
            </div>

            <div style={styles.legendeItem}>
              <span style={styles.legendeAujourdhui} />
              <span>Aujourd'hui</span>
            </div>
          </div>
        </section>

        {/* DATE SÉLECTIONNÉE */}
        <section style={styles.dateCard}>
          <p style={styles.sectionLabel}>
            DATE SÉLECTIONNÉE
          </p>

          <div style={styles.datePrincipale}>
            <div>
              <span style={styles.dateGreg}>
                {dateSelectionnee.getDate()}{' '}
                {moisGregoriens[dateSelectionnee.getMonth()]}{' '}
                {dateSelectionnee.getFullYear()}
              </span>

              <span style={styles.dateHijri}>
                {dateHijriSelectionnee.jour}{' '}
                {dateHijriSelectionnee.nomMois}{' '}
                {dateHijriSelectionnee.annee} H
              </span>
            </div>

            <span style={styles.croissant}>☾</span>
          </div>

          {estJourBlancSelectionne && (
            <div style={styles.infoJourBlanc}>
              <span>✧</span>
              <div>
                <strong>Jour blanc</strong>
                <p>
                  Le {dateHijriSelectionnee.jour} du mois lunaire.
                  Les 13, 14 et 15 de chaque mois hégirien sont
                  des jours durant lesquels le jeûne surérogatoire
                  est recommandé.
                </p>
              </div>
            </div>
          )}

          {evenementSelectionne && (
            <div style={styles.infoEvenement}>
              <span style={styles.evenementIcone}>
                {evenementSelectionne.icone}
              </span>

              <div>
                <strong>{evenementSelectionne.titre}</strong>
                <p>{evenementSelectionne.description}</p>
                <small style={styles.voirDetails}>
                  Retrouve son explication dans « Dates importantes ».
                </small>
              </div>
            </div>
          )}

          {!evenementSelectionne && !estJourBlancSelectionne && (
            <p style={styles.messageDate}>
              Aucun événement particulier enregistré pour cette date.
              Tu peux profiter de cette journée pour tes rappels et tes Wirds.
            </p>
          )}
        </section>

        {/* ÉVÉNEMENTS DU MOIS */}
        <section style={styles.evenementsSection}>
          <div style={styles.sectionEntete}>
            <div>
              <p style={styles.sectionLabel}>À RETENIR</p>
              <h2 style={styles.sectionTitre}>
                Dates importantes
              </h2>
            </div>

            <span style={styles.etoile}>✧</span>
          </div>

          <p style={styles.introductionEvenements}>
            Appuie sur la flèche pour découvrir la signification
            de chaque date et les actes recommandés.
          </p>

          {evenementsDuMois.length > 0 ? (
            <div style={styles.listeEvenements}>
              {evenementsDuMois.map((jour) => {
                const identifiant = obtenirCleDate(jour.date)
                const estOuvert = evenementOuvert === identifiant

                return (
                  <div
                    key={identifiant}
                    style={{
                      ...styles.evenementCard,
                      ...(estOuvert ? styles.evenementCardOuvert : {}),
                    }}
                  >
                    {/* EN-TÊTE CLIQUABLE */}
                    <button
                      type="button"
                      style={styles.evenementBouton}
                      onClick={() => ouvrirEvenement(jour)}
                      aria-expanded={estOuvert}
                    >
                      <span style={styles.evenementDate}>
                        {jour.date.getDate()}
                        <small>
                          {moisGregoriens[
                            jour.date.getMonth()
                          ].slice(0, 3)}
                        </small>
                      </span>

                      <span style={styles.evenementEmoji}>
                        {jour.evenement.icone}
                      </span>

                      <span style={styles.evenementDetails}>
                        <strong>{jour.evenement.titre}</strong>
                        <small>
                          {jour.hijri.jour} {jour.hijri.nomMois}
                        </small>
                      </span>

                      <span style={styles.flecheEvenement}>
                        {estOuvert ? '⌃' : '⌄'}
                      </span>
                    </button>

                    {/* DESCRIPTION QUI S'OUVRE */}
                    {estOuvert && (
                      <div style={styles.detailsEvenement}>
                        <div style={styles.ligneDetails}>
                          <span style={styles.detailsPetitLabel}>
                            DATE GRÉGORIENNE
                          </span>
                          <strong>
                            {jour.date.getDate()}{' '}
                            {moisGregoriens[jour.date.getMonth()]}{' '}
                            {jour.date.getFullYear()}
                          </strong>
                        </div>

                        <div style={styles.ligneDetails}>
                          <span style={styles.detailsPetitLabel}>
                            DATE HÉGIRIENNE
                          </span>
                          <strong>
                            {jour.hijri.jour}{' '}
                            {jour.hijri.nomMois}{' '}
                            {jour.hijri.annee} H
                          </strong>
                        </div>

                        <div style={styles.separateurDetails} />

                        <div style={styles.blocExplication}>
                          <h4>
                            <span>✦</span> Son importance en islam
                          </h4>
                          <p>{jour.evenement.importance}</p>
                        </div>

                        <div style={styles.blocPratique}>
                          <h4>
                            <span>🤲</span> Que peut-on faire ?
                          </h4>
                          <p>{jour.evenement.pratique}</p>
                        </div>

                        <div style={styles.referenceReligieuse}>
                          <span>Référence / précision</span>
                          <p>{jour.evenement.reference}</p>
                        </div>

                        <p style={styles.noteEvenement}>
                          Les dates hégiriennes affichées sont calculées.
                          Elles peuvent varier selon l'observation du
                          croissant lunaire au Sénégal.
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ) : (
            <div style={styles.videEvenements}>
              <span>🌙</span>
              <p>Aucun événement répertorié dans ce mois.</p>
              <small>
                Les jours blancs restent indiqués directement dans le calendrier.
              </small>
            </div>
          )}
        </section>

        {/* RÉGLAGE DE LA LUNE */}
        <section style={styles.reglageCard}>
          <div style={styles.reglageEntete}>
            <span style={styles.reglageIcone}>☾</span>

            <div style={{ flex: 1 }}>
              <h3 style={styles.reglageTitre}>
                Ajustement lunaire
              </h3>

              <p style={styles.reglageTexte}>
                Adapte les dates selon l'observation du croissant lunaire au Sénégal.
              </p>
            </div>

            <button
              type="button"
              style={styles.boutonReglage}
              onClick={() => setAfficherReglage(!afficherReglage)}
            >
              {afficherReglage ? 'Fermer' : 'Régler'}
            </button>
          </div>

          {afficherReglage && (
            <div style={styles.reglageOptions}>
              <p style={styles.reglageQuestion}>
                Décalage des dates hégiriennes
              </p>

              <div style={styles.boutonsDecalage}>
                <button
                  type="button"
                  onClick={() => choisirDecalage(-1)}
                  style={{
                    ...styles.optionDecalage,
                    ...(decalage === -1 ? styles.optionActive : {}),
                  }}
                >
                  -1 jour
                </button>

                <button
                  type="button"
                  onClick={() => choisirDecalage(0)}
                  style={{
                    ...styles.optionDecalage,
                    ...(decalage === 0 ? styles.optionActive : {}),
                  }}
                >
                  Aucun
                </button>

                <button
                  type="button"
                  onClick={() => choisirDecalage(1)}
                  style={{
                    ...styles.optionDecalage,
                    ...(decalage === 1 ? styles.optionActive : {}),
                  }}
                >
                  +1 jour
                </button>
              </div>

              <p style={styles.noteReglage}>
                Ce réglage modifie uniquement les dates affichées dans
                ton calendrier. Il est enregistré sur ton appareil.
              </p>
            </div>
          )}
        </section>

        {/* NOTE FINALE */}
        <div style={styles.noteFinale}>
          <span>✦</span>
          <p>
            Les dates des mois lunaires et des fêtes peuvent varier
            selon l'observation du croissant lunaire et les annonces
            des autorités religieuses locales.
          </p>
        </div>

      </div>
    </main>
  )
}

// ======================================================
// STYLES DU CALENDRIER
// ======================================================

const styles = {
  page: {
    minHeight: '100vh',
    background: 'transparent',
    color: '#F0E7D2',
    padding: '8px 0 125px',
    fontFamily: 'Georgia, serif',
    boxSizing: 'border-box',
  },

  contenu: {
    width: 'min(calc(100% - 30px), 650px)',
    margin: '0 auto',
  },

  introduction: {
    textAlign: 'center',
    padding: '10px 8px 23px',
  },

  introductionIcon: {
    fontSize: '36px',
    color: '#E3C477',
    marginBottom: '7px',
    textShadow: '0 0 20px rgba(214,182,109,0.4)',
  },

  surTitre: {
    fontSize: '9px',
    letterSpacing: '2.5px',
    color: '#D6B66D',
    margin: '0 0 9px',
  },

  titre: {
    fontSize: '27px',
    fontWeight: 'normal',
    color: '#F1E5C7',
    margin: '0 0 9px',
  },

  sousTitre: {
    fontSize: '13px',
    lineHeight: 1.7,
    color: '#B9C6BA',
    maxWidth: '440px',
    margin: '0 auto',
  },

  calendrierCard: {
    padding: '19px 13px 17px',
    borderRadius: '21px',
    border: '1px solid rgba(214,182,109,0.35)',
    background: 'linear-gradient(145deg, rgba(20,61,43,0.88), rgba(9,29,21,0.88))',
    boxShadow: '0 12px 32px rgba(0,0,0,0.19), inset 0 1px 0 rgba(255,255,255,0.04)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
  },

  calendrierEntete: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '13px',
  },

  boutonMois: {
    width: '39px',
    height: '39px',
    borderRadius: '50%',
    border: '1px solid rgba(214,182,109,0.38)',
    background: 'rgba(214,182,109,0.08)',
    color: '#E3C477',
    fontSize: '27px',
    cursor: 'pointer',
  },

  titreMois: {
    textAlign: 'center',
  },

  grilleJours: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
    gap: '3px',
    marginBottom: '5px',
  },

  grilleCalendrier: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
    gap: '4px',
  },

  nomJour: {
    textAlign: 'center',
    color: '#D6B66D',
    fontSize: '11px',
    padding: '8px 0',
  },

  caseVide: {
    minHeight: '56px',
  },

  caseJour: {
    position: 'relative',
    minWidth: 0,
    minHeight: '58px',
    padding: '6px 2px 8px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '3px',
    border: '1px solid rgba(214,182,109,0.12)',
    borderRadius: '10px',
    background: 'rgba(255,255,255,0.025)',
    color: '#E9E4D6',
    cursor: 'pointer',
  },

  caseSelectionnee: {
    border: '1px solid #E3C477',
    background: 'rgba(214,182,109,0.18)',
    boxShadow: '0 0 12px rgba(214,182,109,0.13)',
  },

  caseAujourdhui: {
    outline: '1px solid rgba(214,182,109,0.7)',
    outlineOffset: '-3px',
  },

  caseJourBlanc: {
    background: 'rgba(101,167,119,0.13)',
  },

  numeroGreg: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#F0E7D2',
  },

  numeroHijri: {
    fontSize: '10px',
    color: '#D6B66D',
  },

  pointBlanc: {
    position: 'absolute',
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    background: '#A9D7B1',
    bottom: '4px',
  },

  pointEvenement: {
    position: 'absolute',
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    background: '#E3C477',
    top: '4px',
    right: '5px',
  },

  boutonAujourdHui: {
    display: 'block',
    margin: '0 auto 15px',
    padding: '7px 15px',
    borderRadius: '20px',
    border: '1px solid rgba(214,182,109,0.3)',
    background: 'rgba(214,182,109,0.08)',
    color: '#D6B66D',
    fontSize: '11px',
    cursor: 'pointer',
  },

  legende: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '12px',
    borderTop: '1px solid rgba(214,182,109,0.15)',
    paddingTop: '14px',
    marginTop: '15px',
  },

  legendeItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    color: '#B9C6BA',
    fontSize: '9px',
  },

  legendeBlanc: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    background: '#A9D7B1',
  },

  legendeEvenement: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    background: '#E3C477',
  },

  legendeAujourdhui: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    border: '1px solid #E3C477',
  },

  dateCard: {
    marginTop: '17px',
    padding: '20px',
    borderRadius: '17px',
    border: '1px solid rgba(214,182,109,0.25)',
    background: 'linear-gradient(145deg, rgba(23,54,39,0.88), rgba(11,29,21,0.85))',
  },

  sectionLabel: {
    fontSize: '9px',
    letterSpacing: '2px',
    color: '#D6B66D',
    margin: '0 0 13px',
  },

  datePrincipale: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
  },

  dateGreg: {
    display: 'block',
    fontSize: '19px',
    color: '#F1E5C7',
    marginBottom: '8px',
  },

  dateHijri: {
    display: 'block',
    fontSize: '15px',
    color: '#D6B66D',
  },

  croissant: {
    fontSize: '37px',
    color: '#E3C477',
  },

  infoJourBlanc: {
    display: 'flex',
    gap: '12px',
    padding: '13px',
    marginTop: '17px',
    borderRadius: '12px',
    background: 'rgba(101,167,119,0.12)',
    border: '1px solid rgba(145,207,158,0.24)',
    color: '#BFE4C5',
    fontSize: '14px',
  },

  infoEvenement: {
    display: 'flex',
    gap: '12px',
    padding: '13px',
    marginTop: '17px',
    borderRadius: '12px',
    background: 'rgba(214,182,109,0.09)',
    border: '1px solid rgba(214,182,109,0.2)',
  },

  evenementIcone: {
    fontSize: '25px',
  },

  voirDetails: {
    display: 'block',
    color: '#D6B66D',
    marginTop: '8px',
    fontSize: '10px',
  },

  messageDate: {
    fontSize: '12px',
    lineHeight: 1.8,
    color: '#B9C6BA',
    margin: '17px 0 0',
  },

  evenementsSection: {
    marginTop: '27px',
  },

  sectionEntete: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '13px',
  },

  sectionTitre: {
    color: '#F1E5C7',
    fontSize: '21px',
    fontWeight: 'normal',
    margin: 0,
  },

  etoile: {
    color: '#D6B66D',
    fontSize: '28px',
  },

  introductionEvenements: {
    color: '#AEBBAF',
    fontSize: '11px',
    lineHeight: 1.7,
    margin: '0 0 13px',
  },

  listeEvenements: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },

  evenementCard: {
    width: '100%',
    overflow: 'hidden',
    borderRadius: '14px',
    border: '1px solid rgba(214,182,109,0.2)',
    background: 'linear-gradient(145deg, rgba(22,49,35,0.9), rgba(11,29,21,0.85))',
    color: '#F0E7D2',
    boxSizing: 'border-box',
  },

  evenementCardOuvert: {
    border: '1px solid rgba(214,182,109,0.48)',
    boxShadow: '0 7px 22px rgba(0,0,0,0.15)',
  },

  evenementBouton: {
    display: 'flex',
    alignItems: 'center',
    gap: '11px',
    width: '100%',
    padding: '12px',
    border: 'none',
    background: 'transparent',
    color: '#F0E7D2',
    textAlign: 'left',
    cursor: 'pointer',
    fontFamily: 'Georgia, serif',
  },

  evenementDate: {
    width: '39px',
    minWidth: '39px',
    height: '43px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '9px',
    background: 'rgba(214,182,109,0.12)',
    color: '#E3C477',
    fontSize: '17px',
  },

  evenementEmoji: {
    fontSize: '21px',
  },

  evenementDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    flex: 1,
    minWidth: 0,
    fontSize: '13px',
  },

  flecheEvenement: {
    color: '#D6B66D',
    fontSize: '22px',
    padding: '0 5px',
  },

  detailsEvenement: {
    padding: '4px 15px 16px',
    borderTop: '1px solid rgba(214,182,109,0.18)',
    animation: 'none',
  },

  ligneDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    marginTop: '12px',
    color: '#F1E5C7',
    fontSize: '12px',
  },

  detailsPetitLabel: {
    color: '#D6B66D',
    fontSize: '9px',
    letterSpacing: '1.5px',
  },

  separateurDetails: {
    height: '1px',
    background: 'rgba(214,182,109,0.2)',
    margin: '15px 0',
  },

  blocExplication: {
    padding: '13px',
    borderRadius: '11px',
    background: 'rgba(214,182,109,0.07)',
    border: '1px solid rgba(214,182,109,0.14)',
    marginBottom: '10px',
  },

  blocPratique: {
    padding: '13px',
    borderRadius: '11px',
    background: 'rgba(101,167,119,0.09)',
    border: '1px solid rgba(145,207,158,0.17)',
  },

  blocExplicationTitre: {
    color: '#E3C477',
  },

  blocExplicationH4: {
    color: '#E3C477',
  },

  blocPratiqueH4: {
    color: '#BFE4C5',
  },

  referenceReligieuse: {
    marginTop: '12px',
    padding: '11px 12px',
    borderLeft: '2px solid #D6B66D',
    background: 'rgba(0,0,0,0.12)',
    borderRadius: '0 8px 8px 0',
  },

  noteEvenement: {
    color: '#A8B4A9',
    fontSize: '10px',
    lineHeight: 1.7,
    margin: '12px 0 0',
  },

  videEvenements: {
    padding: '24px 15px',
    borderRadius: '15px',
    border: '1px solid rgba(214,182,109,0.16)',
    background: 'rgba(16,39,27,0.65)',
    textAlign: 'center',
  },

  reglageCard: {
    marginTop: '24px',
    padding: '17px',
    borderRadius: '16px',
    border: '1px solid rgba(214,182,109,0.3)',
    background: 'linear-gradient(145deg, rgba(24,58,40,0.85), rgba(10,28,20,0.88))',
  },

  reglageEntete: {
    display: 'flex',
    alignItems: 'center',
    gap: '11px',
  },

  reglageIcone: {
    fontSize: '29px',
    color: '#E3C477',
  },

  reglageTitre: {
    fontSize: '15px',
    fontWeight: 'normal',
    color: '#F1E5C7',
    margin: '0 0 5px',
  },

  reglageTexte: {
    fontSize: '11px',
    lineHeight: 1.6,
    color: '#B9C6BA',
    margin: 0,
  },

  boutonReglage: {
    padding: '8px 12px',
    borderRadius: '20px',
    border: '1px solid rgba(214,182,109,0.4)',
    background: 'rgba(214,182,109,0.1)',
    color: '#E3C477',
    fontSize: '11px',
    cursor: 'pointer',
  },

  reglageOptions: {
    marginTop: '17px',
    paddingTop: '15px',
    borderTop: '1px solid rgba(214,182,109,0.2)',
  },

  reglageQuestion: {
    fontSize: '12px',
    color: '#F1E5C7',
    margin: '0 0 11px',
  },

  boutonsDecalage: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '8px',
  },

  optionDecalage: {
    padding: '10px 5px',
    borderRadius: '9px',
    border: '1px solid rgba(214,182,109,0.3)',
    background: 'rgba(255,255,255,0.03)',
    color: '#D6B66D',
    cursor: 'pointer',
    fontSize: '12px',
  },

  optionActive: {
    background: 'linear-gradient(135deg, #EBD18C, #C69A43)',
    color: '#14271C',
    border: '1px solid #EBD18C',
    fontWeight: 'bold',
  },

  noteReglage: {
    fontSize: '10px',
    lineHeight: 1.7,
    color: '#A8B4A9',
    margin: '12px 0 0',
  },

  noteFinale: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    padding: '18px 5px',
    color: '#AEBBAF',
    fontSize: '11px',
    lineHeight: 1.8,
  },
}

// Petits styles de texte partagés dans les descriptions.
styles.blocExplication.h4 = {
  color: '#E3C477',
}

styles.blocPratique.h4 = {
  color: '#BFE4C5',
}

styles.blocExplication.p = {
  color: '#D7DFD5',
  fontSize: '11px',
  lineHeight: 1.8,
  margin: '9px 0 0',
}

styles.blocPratique.p = {
  color: '#D7DFD5',
  fontSize: '11px',
  lineHeight: 1.8,
  margin: '9px 0 0',
}

styles.referenceReligieuse.span = {
  display: 'block',
  color: '#D6B66D',
  fontSize: '9px',
  letterSpacing: '1px',
  marginBottom: '5px',
}

styles.referenceReligieuse.p = {
  color: '#B9C6BA',
  fontSize: '10px',
  lineHeight: 1.7,
  margin: 0,
}

// ======================================================
// EXPORTATION
// ======================================================

export default Calendrier
