
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

// ======================================================
// BIBLIOTHÈQUE : SALATOUL NABI
// ======================================================

const formulesSalat = [
  {
    id: 1,
    nom: 'Salat al-Ibrahimiyya',
    arabe: `اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ
كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ
إِنَّكَ حَمِيدٌ مَجِيدٌ

اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ
كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ
إِنَّكَ حَمِيدٌ مَجِيدٌ`,
    phonetique: `Allahoumma salli ala Mouhammad wa ala ali Mouhammad.
Kama sallayta ala Ibrahim wa ala ali Ibrahim.
Innaka hamidoun majid.

Allahoumma barik ala Mouhammad wa ala ali Mouhammad.
Kama barakta ala Ibrahim wa ala ali Ibrahim.
Innaka hamidoun majid.`,
    lignes: [
      { arabe: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ', phonetique: 'Allahoumma salli ala Mouhammad wa ala ali Mouhammad.' },
      { arabe: 'كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ', phonetique: 'Kama sallayta ala Ibrahim wa ala ali Ibrahim.' },
      { arabe: 'إِنَّكَ حَمِيدٌ مَجِيدٌ', phonetique: 'Innaka hamidoun majid.' },
      { arabe: 'اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ', phonetique: 'Allahoumma barik ala Mouhammad wa ala ali Mouhammad.' },
      { arabe: 'كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ', phonetique: 'Kama barakta ala Ibrahim wa ala ali Ibrahim.' },
      { arabe: 'إِنَّكَ حَمِيدٌ مَجِيدٌ', phonetique: 'Innaka hamidoun majid.' },
    ],
    traduction: `Ô Allah, accorde Tes prières à Muhammad et à la famille de Muhammad, comme Tu les as accordées à Ibrahim et à la famille d'Ibrahim. Tu es certes digne de louange et de glorification.

Ô Allah, bénis Muhammad et la famille de Muhammad, comme Tu as béni Ibrahim et la famille d'Ibrahim. Tu es certes digne de louange et de glorification.`,
    description: 'La prière connue dans le tachahhoud.',
  },
  {
    id: 2,
    nom: 'Salat al-Fatih',
    arabe: `اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ الْفَاتِحِ لِمَا أُغْلِقَ
وَالْخَاتِمِ لِمَا سَبَقَ
نَاصِرِ الْحَقِّ بِالْحَقِّ
وَالْهَادِي إِلَى صِرَاطِكَ الْمُسْتَقِيمِ
وَعَلَى آلِهِ حَقَّ قَدْرِهِ وَمِقْدَارِهِ الْعَظِيمِ`,
    phonetique: `Allahoumma salli ala sayyidina Mouhammadinil Fatihi lima oughliqa.
Wal Khatimi lima sabaqa.
Nasiril haqqi bil haqq.
Wal Hadi ila siratikal moustaqim.
Wa ala alihi haqqa qadrihi wa miqdarihil azim.`,
    lignes: [
      { arabe: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ الْفَاتِحِ لِمَا أُغْلِقَ', phonetique: 'Allahoumma salli ala sayyidina Mouhammadinil Fatihi lima oughliqa.' },
      { arabe: 'وَالْخَاتِمِ لِمَا سَبَقَ', phonetique: 'Wal Khatimi lima sabaqa.' },
      { arabe: 'نَاصِرِ الْحَقِّ بِالْحَقِّ', phonetique: 'Nasiril haqqi bil haqq.' },
      { arabe: 'وَالْهَادِي إِلَى صِرَاطِكَ الْمُسْتَقِيمِ', phonetique: 'Wal Hadi ila siratikal moustaqim.' },
      { arabe: 'وَعَلَى آلِهِ حَقَّ قَدْرِهِ وَمِقْدَارِهِ الْعَظِيمِ', phonetique: 'Wa ala alihi haqqa qadrihi wa miqdarihil azim.' },
    ],
    traduction: `Ô Allah, accorde Tes prières à notre maître Muhammad, celui qui ouvre ce qui était fermé, celui qui clôt ce qui l'a précédé, celui qui soutient la vérité par la vérité et celui qui guide vers Ton chemin droit, ainsi que sur sa famille, à la mesure de son rang et de son immense valeur.`,
    description: 'Une formule de prière sur le Prophète ﷺ.',
  },
  {
    id: 3,
    nom: 'Salat an-Nabi',
    arabe: 'اللَّهُمَّ صَلِّ عَلَى الْمَوْصُوفِ بِالْكَرَمِ وَالْجُودِ',
    phonetique: 'Allahoumma salli ala al-mawsoufi bil-karami wal-joudi.',
    lignes: [
      {
        arabe: 'اللَّهُمَّ صَلِّ عَلَى الْمَوْصُوفِ بِالْكَرَمِ وَالْجُودِ',
        phonetique: 'Allahoumma salli ala al-mawsoufi bil-karami wal-joudi.',
      },
    ],
    traduction: 'Ô Allah, accorde Tes prières à celui qui est caractérisé par la noblesse, la générosité et la largesse.',
    description: 'La formule que tu nous as indiquée.',
  },
  {
    id: 4,
    nom: 'Salat an-Nabi al-Ummi',
    arabe: `اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ
وَعَلَى آلِهِ وَصَحْبِهِ وَبَارِكْ وَسَلِّمْ`,
    phonetique: `Allahoumma salli ala sayyidina Mouhammadin an-nabiyyi al-oumiyyi.
Wa ala alihi wa sahbihi wa barik wa sallim.`,
    lignes: [
      { arabe: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ', phonetique: 'Allahoumma salli ala sayyidina Mouhammadin an-nabiyyi al-oumiyyi.' },
      { arabe: 'وَعَلَى آلِهِ وَصَحْبِهِ وَبَارِكْ وَسَلِّمْ', phonetique: 'Wa ala alihi wa sahbihi wa barik wa sallim.' },
    ],
    traduction: `Ô Allah, accorde Tes prières à notre maître Muhammad, le Prophète illettré, ainsi qu'à sa famille et à ses compagnons. Accorde-lui Tes bénédictions et la paix.`,
    description: 'Une formule de prière sur le Prophète ﷺ.',
  },
]

// ======================================================
// BIBLIOTHÈQUE : ISTIGHFAR
// ======================================================

const formulesIstighfar = [
  {
    id: 1,
    nom: 'Astaghfirullah',
    arabe: 'أَسْتَغْفِرُ اللَّهَ',
    lignes: [{ arabe: 'أَسْتَغْفِرُ اللَّهَ', phonetique: 'Astaghfiroullah.' }],
    traduction: 'Je demande pardon à Allah.',
    description: 'Une formule courte de demande de pardon.',
  },
  {
    id: 2,
    nom: 'Allahoumma-ghfir li',
    arabe: 'اللَّهُمَّ اغْفِرْ لِي',
    lignes: [{ arabe: 'اللَّهُمَّ اغْفِرْ لِي', phonetique: 'Allahoumma-ghfir li.' }],
    traduction: 'Ô Allah, pardonne-moi.',
    description: 'Une invocation directe adressée à Allah.',
  },
  {
    id: 3,
    nom: 'Astaghfiroullaha wa atoubou ilayh',
    arabe: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
    lignes: [{ arabe: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ', phonetique: 'Astaghfiroullaha wa atoubou ilayh.' }],
    traduction: 'Je demande pardon à Allah et je me repens auprès de Lui.',
    description: 'Demande de pardon accompagnée du repentir.',
  },
  {
    id: 4,
    nom: 'Astaghfiroullaha al-Azim',
    arabe: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ',
    lignes: [{ arabe: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ', phonetique: 'Astaghfiroullaha al-Azim.' }],
    traduction: 'Je demande pardon à Allah, le Très Grand.',
    description: 'Une formule de demande de pardon.',
  },
  {
    id: 5,
    nom: 'Istighfar complet',
    arabe: `أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ
الَّذِي لَا إِلَهَ إِلَّا هُوَ
الْحَيُّ الْقَيُّومُ
وَأَتُوبُ إِلَيْهِ`,
    lignes: [
      { arabe: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ', phonetique: 'Astaghfiroullaha al-Azim.' },
      { arabe: 'الَّذِي لَا إِلَهَ إِلَّا هُوَ', phonetique: 'Alladhi la ilaha illa Houwa.' },
      { arabe: 'الْحَيُّ الْقَيُّومُ', phonetique: 'Al-Hayyoul-Qayyoum.' },
      { arabe: 'وَأَتُوبُ إِلَيْهِ', phonetique: 'Wa atoubou ilayh.' },
    ],
    traduction: `Je demande pardon à Allah, le Très Grand, en dehors de qui il n'y a aucune divinité, le Vivant, Celui qui subsiste par Lui-même, et je me repens auprès de Lui.`,
    description: 'Une invocation complète de demande de pardon.',
  },
  {
    id: 6,
    nom: 'Sayyid al-Istighfar',
    arabe: `اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ
خَلَقْتَنِي وَأَنَا عَبْدُكَ
وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ
أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ
أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ
وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي
فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ`,
    lignes: [
      { arabe: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ', phonetique: 'Allahoumma anta Rabbi, la ilaha illa Anta.' },
      { arabe: 'خَلَقْتَنِي وَأَنَا عَبْدُكَ', phonetique: 'Khalaqtani wa ana abdouka.' },
      { arabe: 'وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ', phonetique: 'Wa ana ala ahdika wa wadika ma istata tou.' },
      { arabe: 'أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ', phonetique: 'Aoudhou bika min charri ma sana tou.' },
      { arabe: 'أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ', phonetique: 'Abou-ou laka bi nimatika alayya.' },
      { arabe: 'وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي', phonetique: 'Wa abou-ou bidhanbi faghfir li.' },
      { arabe: 'فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ', phonetique: 'Fa innahou la yaghfirou-dh-dhounouba illa Anta.' },
    ],
    traduction: `Ô Allah, Tu es mon Seigneur. Il n'y a aucune divinité en dehors de Toi. Tu m'as créé et je suis Ton serviteur. Je respecte autant que je le peux mon engagement et ma promesse envers Toi. Je cherche refuge auprès de Toi contre le mal de ce que j'ai commis. Je reconnais les bienfaits que Tu m'as accordés et je reconnais mon péché. Pardonne-moi donc, car nul autre que Toi ne pardonne les péchés.`,
    description: 'Le maître des demandes de pardon.',
  },
  {
    id: 7,
    nom: 'Rabbi-ghfir li wa touba alayya',
    arabe: 'رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ',
    lignes: [
      { arabe: 'رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ', phonetique: 'Rabbi-ghfir li wa touba alayya.' },
      { arabe: 'إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ', phonetique: 'Innaka Antat-Tawwabour-Rahim.' },
    ],
    traduction: `Seigneur, pardonne-moi et accepte mon repentir. Tu es certes Celui qui accueille le repentir, le Très Miséricordieux.`,
    description: 'Une invocation de pardon et de repentir.',
  },
]

// ======================================================
// BIBLIOTHÈQUE : DHIKR ET INVOCATIONS
// ======================================================

const formulesDhikr = [
  {
    id: 1,
    nom: 'Hasbounallâhou wa ni‘mal wakîl',
    arabe: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    phonetique: 'Hasbounallâhou wa ni‘mal wakîl.',
    lignes: [
      {
        arabe: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
        phonetique: 'Hasbounallâhou wa ni‘mal wakîl.',
      },
    ],
    traduction: 'Allah nous suffit et Il est le meilleur Garant.',
    description: 'Une parole de confiance et de remise de toute affaire à Allah.',
  },
  {
    id: 2,
    nom: 'Lâ hawla wa lâ quwwata illâ billâh',
    arabe: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    phonetique: 'Lâ hawla wa lâ quwwata illâ billâh.',
    lignes: [
      {
        arabe: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
        phonetique: 'Lâ hawla wa lâ quwwata illâ billâh.',
      },
    ],
    traduction: 'Il n’y a de force ni de puissance qu’en Allah.',
    description: 'Une parole qui rappelle que toute force et toute capacité viennent d’Allah.',
  },
]

// ======================================================
// LES CINQ SOUS-CATÉGORIES DE ASKAR
// ======================================================

const categoriesAskar = [
  {
    id: 'matin',
    nom: 'Askar du matin',
    description: 'Les invocations et rappels du début de journée.',
    symbole: '☀',
  },
  {
    id: 'soir',
    nom: 'Askar du soir',
    description: 'Les invocations et rappels de la fin de journée.',
    symbole: '☾',
  },
  {
    id: 'apres-prieres',
    nom: 'Askar après les prières',
    description: 'Les rappels à réciter après les prières obligatoires.',
    symbole: '◇',
  },
  {
    id: 'coucher',
    nom: 'Askar avant de dormir',
    description: 'Les invocations et rappels avant le sommeil.',
    symbole: '☽',
  },
  {
    id: 'reveil',
    nom: 'Askar au réveil',
    description: 'Les invocations à réciter au réveil.',
    symbole: '☀',
  },
]

// ======================================================
// OUTIL POUR CRÉER LES INVOCATIONS
// ======================================================

function creerInvocation({
  id,
  nom,
  arabe,
  phonetique,
  traduction,
  repetitions,
  description,
}) {
  return {
    id,
    nom,
    arabe,
    phonetique,
    lignes: [
      {
        arabe,
        phonetique,
      },
    ],
    traduction,
    repetitions,
    description,
  }
}

// ======================================================
// BIBLIOTHÈQUE : ASKAR DU MATIN
// ======================================================

const askarMatin = [
  {
    ...formulesIstighfar[5],
    repetitions: '1 fois',
    description: 'Le maître des demandes de pardon à réciter le matin.',
  },
  creerInvocation({
    id: 2,
    nom: 'Bismillahil-ladhi la yadurru',
    arabe: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    phonetique: 'Bismillahil-ladhi la yadurru ma as-mihi chay-oun fil-ardi wa la fis-sama-i wa houwa as-Samioul-Alim.',
    traduction: 'Au nom d’Allah, avec le nom duquel rien ne peut nuire sur terre ni dans le ciel. Il est Celui qui entend tout et qui sait tout.',
    repetitions: '3 fois',
    description: 'Une invocation de protection.',
  }),
  creerInvocation({
    id: 3,
    nom: 'Raditou billahi Rabba',
    arabe: 'رَضِيتُ بِاللَّهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ نَبِيًّا',
    phonetique: 'Raditou billahi Rabba, wa bil-Islami dina, wa bi Mouhammadin nabiyya.',
    traduction: 'J’agrée Allah comme Seigneur, l’Islam comme religion et Muhammad comme Prophète.',
    repetitions: '3 fois',
    description: 'Une invocation de satisfaction et de foi.',
  }),
]

// ======================================================
// BIBLIOTHÈQUE : ASKAR DU SOIR
// ======================================================

const askarSoir = [
  {
    ...formulesIstighfar[5],
    repetitions: '1 fois',
    description: 'Le maître des demandes de pardon à réciter le soir.',
  },
  creerInvocation({
    id: 2,
    nom: 'Bismillahil-ladhi la yadurru',
    arabe: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    phonetique: 'Bismillahil-ladhi la yadurru ma as-mihi chay-oun fil-ardi wa la fis-sama-i wa houwa as-Samioul-Alim.',
    traduction: 'Au nom d’Allah, avec le nom duquel rien ne peut nuire sur terre ni dans le ciel. Il est Celui qui entend tout et qui sait tout.',
    repetitions: '3 fois',
    description: 'Une invocation de protection.',
  }),
  creerInvocation({
    id: 3,
    nom: 'Raditou billahi Rabba',
    arabe: 'رَضِيتُ بِاللَّهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ نَبِيًّا',
    phonetique: 'Raditou billahi Rabba, wa bil-Islami dina, wa bi Mouhammadin nabiyya.',
    traduction: 'J’agrée Allah comme Seigneur, l’Islam comme religion et Muhammad comme Prophète.',
    repetitions: '3 fois',
    description: 'Une invocation de satisfaction et de foi.',
  }),
]

// ======================================================
// BIBLIOTHÈQUE : ASKAR APRÈS LES PRIÈRES
// ======================================================

const askarApresPrieres = [
  creerInvocation({
    id: 1,
    nom: 'Astaghfiroullah',
    arabe: 'أَسْتَغْفِرُ اللَّهَ',
    phonetique: 'Astaghfiroullah.',
    traduction: 'Je demande pardon à Allah.',
    repetitions: '3 fois',
    description: 'Une demande de pardon après la prière.',
  }),
  creerInvocation({
    id: 2,
    nom: 'Allahoumma anta as-Salam',
    arabe: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    phonetique: 'Allahoumma anta as-Salam wa minka as-Salam. Tabarakta ya dhal-Jalali wal-Ikram.',
    traduction: 'Ô Allah, Tu es la Paix et la paix vient de Toi. Béni sois-Tu, ô Détenteur de la majesté et de la générosité.',
    repetitions: '1 fois',
    description: 'Une invocation rapportée après la prière.',
  }),
  creerInvocation({
    id: 3,
    nom: 'Subhanallah',
    arabe: 'سُبْحَانَ اللَّهِ',
    phonetique: 'Subhanallah.',
    traduction: 'Gloire et pureté à Allah.',
    repetitions: '33 fois',
    description: 'Le tasbih après la prière.',
  }),
  creerInvocation({
    id: 4,
    nom: 'Alhamdoulillah',
    arabe: 'الْحَمْدُ لِلَّهِ',
    phonetique: 'Alhamdoulillah.',
    traduction: 'Louange à Allah.',
    repetitions: '33 fois',
    description: 'Le tahmid après la prière.',
  }),
  creerInvocation({
    id: 5,
    nom: 'Allahu Akbar',
    arabe: 'اللَّهُ أَكْبَرُ',
    phonetique: 'Allahu Akbar.',
    traduction: 'Allah est le plus Grand.',
    repetitions: '33 fois',
    description: 'Le takbir après la prière.',
  }),
  creerInvocation({
    id: 6,
    nom: 'La ilaha illallah wahdahou',
    arabe: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    phonetique: 'La ilaha illallah wahdahou la charika lah. Lahoul-moulkou wa lahoul-hamd. Wa houwa ala koulli chay-in qadir.',
    traduction: 'Il n’y a de divinité digne d’adoration qu’Allah, Seul et sans associé. À Lui appartiennent la royauté et la louange, et Il est capable de toute chose.',
    repetitions: '1 fois',
    description: 'La formule qui complète les glorifications.',
  }),
]

// ======================================================
// BIBLIOTHÈQUE : ASKAR AVANT DE DORMIR
// ======================================================

const askarCoucher = [
  creerInvocation({
    id: 1,
    nom: 'Bismika Allahoumma amoutou wa ahya',
    arabe: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    phonetique: 'Bismika Allahoumma amoutou wa ahya.',
    traduction: 'C’est en Ton nom, ô Allah, que je meurs et que je vis.',
    repetitions: '1 fois',
    description: 'L’invocation à dire au moment de se coucher.',
  }),
  creerInvocation({
    id: 2,
    nom: 'Subhanallah',
    arabe: 'سُبْحَانَ اللَّهِ',
    phonetique: 'Subhanallah.',
    traduction: 'Gloire et pureté à Allah.',
    repetitions: '33 fois',
    description: 'Une glorification avant de dormir.',
  }),
  creerInvocation({
    id: 3,
    nom: 'Alhamdoulillah',
    arabe: 'الْحَمْدُ لِلَّهِ',
    phonetique: 'Alhamdoulillah.',
    traduction: 'Louange à Allah.',
    repetitions: '33 fois',
    description: 'Une louange avant de dormir.',
  }),
  creerInvocation({
    id: 4,
    nom: 'Allahu Akbar',
    arabe: 'اللَّهُ أَكْبَرُ',
    phonetique: 'Allahu Akbar.',
    traduction: 'Allah est le plus Grand.',
    repetitions: '34 fois',
    description: 'Une glorification avant de dormir.',
  }),
]

// ======================================================
// BIBLIOTHÈQUE : ASKAR AU RÉVEIL
// ======================================================

const askarReveil = [
  creerInvocation({
    id: 1,
    nom: 'Alhamdoulillahilladhi ahyana',
    arabe: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    phonetique: 'Alhamdoulillahilladhi ahyana baada ma amatana wa ilayhin-nouchour.',
    traduction: 'Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et c’est vers Lui que se fera la résurrection.',
    repetitions: '1 fois',
    description: 'L’invocation à réciter au réveil.',
  }),
]

// ======================================================
// REGROUPEMENT DES INVOCATIONS ASKAR
// ======================================================

const formulesAskar = {
  matin: askarMatin,
  soir: askarSoir,
  'apres-prieres': askarApresPrieres,
  coucher: askarCoucher,
  reveil: askarReveil,
}

// ======================================================
// BIBLIOTHÈQUE : LES 99 NOMS D'ALLAH
// ======================================================

const donneesNomsAllah = [
  ['Ar-Rahmân', 'الرَّحْمَٰنُ', 'Le Tout Miséricordieux.'],
  ['Ar-Rahîm', 'الرَّحِيمُ', 'Le Très Miséricordieux.'],
  ['Al-Malik', 'الْمَلِكُ', 'Le Souverain, le Roi.'],
  ['Al-Qouddous', 'الْقُدُّوسُ', 'Le Très Saint, le Pur.'],
  ['As-Salâm', 'السَّلَامُ', 'La Source de paix et de sécurité.'],
  ['Al-Mou’min', 'الْمُؤْمِنُ', 'Celui qui accorde la sécurité.'],
  ['Al-Mouhaymin', 'الْمُهَيْمِنُ', 'Le Protecteur, le Gardien.'],
  ['Al-‘Azîz', 'الْعَزِيزُ', 'Le Tout-Puissant, le Très Glorieux.'],
  ['Al-Jabbâr', 'الْجَبَّارُ', 'Le Contraignant, Celui dont la puissance s’impose.'],
  ['Al-Moutakabbir', 'الْمُتَكَبِّرُ', 'Le Suprême, le Majestueux.'],
  ['Al-Khâliq', 'الْخَالِقُ', 'Le Créateur.'],
  ['Al-Bâri’', 'الْبَارِئُ', 'Celui qui donne existence à toute chose.'],
  ['Al-Mousawwir', 'الْمُصَوِّرُ', 'Celui qui façonne les formes.'],
  ['Al-Ghaffâr', 'الْغَفَّارُ', 'Celui qui pardonne abondamment.'],
  ['Al-Qahhâr', 'الْقَهَّارُ', 'Le Dominateur suprême.'],
  ['Al-Wahhâb', 'الْوَهَّابُ', 'Le Grand Donateur.'],
  ['Ar-Razzâq', 'الرَّزَّاقُ', 'Celui qui pourvoit à toute subsistance.'],
  ['Al-Fattâh', 'الْفَتَّاحُ', 'Celui qui ouvre et accorde la victoire.'],
  ['Al-‘Alîm', 'الْعَلِيمُ', 'L’Omniscient.'],
  ['Al-Qâbid', 'الْقَابِضُ', 'Celui qui retient.'],
  ['Al-Bâsit', 'الْبَاسِطُ', 'Celui qui étend et donne avec largesse.'],
  ['Al-Khâfid', 'الْخَافِضُ', 'Celui qui abaisse.'],
  ['Ar-Râfi‘', 'الرَّافِعُ', 'Celui qui élève.'],
  ['Al-Mou‘izz', 'الْمُعِزُّ', 'Celui qui donne la puissance et l’honneur.'],
  ['Al-Moudhill', 'الْمُذِلُّ', 'Celui qui abaisse qui Il veut.'],
  ['As-Samî‘', 'السَّمِيعُ', 'Celui qui entend tout.'],
  ['Al-Basîr', 'الْبَصِيرُ', 'Celui qui voit tout.'],
  ['Al-Hakam', 'الْحَكَمُ', 'Le Juge suprême.'],
  ['Al-‘Adl', 'الْعَدْلُ', 'Le Juste.'],
  ['Al-Latîf', 'اللَّطِيفُ', 'Le Subtil et le Bienveillant.'],
  ['Al-Khabîr', 'الْخَبِيرُ', 'Le Parfaitement Informé.'],
  ['Al-Halîm', 'الْحَلِيمُ', 'Le Très Clément.'],
  ['Al-‘Azîm', 'الْعَظِيمُ', 'L’Immense, le Magnifique.'],
  ['Al-Ghafour', 'الْغَفُورُ', 'Le Grand Pardonneur.'],
  ['Ach-Chakour', 'الشَّكُورُ', 'Celui qui récompense abondamment.'],
  ['Al-‘Aliyy', 'الْعَلِيُّ', 'Le Très Haut.'],
  ['Al-Kabîr', 'الْكَبِيرُ', 'Le Très Grand.'],
  ['Al-Hafîz', 'الْحَفِيظُ', 'Le Gardien, le Préservateur.'],
  ['Al-Mouqît', 'الْمُقِيتُ', 'Celui qui nourrit et soutient toute chose.'],
  ['Al-Hasîb', 'الْحَسِيبُ', 'Celui qui suffit et tient compte de toute chose.'],
  ['Al-Jalîl', 'الْجَلِيلُ', 'Le Majestueux.'],
  ['Al-Karîm', 'الْكَرِيمُ', 'Le Très Généreux.'],
  ['Ar-Raqîb', 'الرَّقِيبُ', 'Le Vigilant, Celui qui observe tout.'],
  ['Al-Moujîb', 'الْمُجِيبُ', 'Celui qui répond aux invocations.'],
  ['Al-Wâsi‘', 'الْوَاسِعُ', 'L’Immense, Celui dont la grâce est vaste.'],
  ['Al-Hakîm', 'الْحَكِيمُ', 'Le Sage.'],
  ['Al-Wadoud', 'الْوَدُودُ', 'Le Très Aimant.'],
  ['Al-Majîd', 'الْمَجِيدُ', 'Le Très Glorieux.'],
  ['Al-Bâ‘ith', 'الْبَاعِثُ', 'Celui qui ressuscite les créatures.'],
  ['Ach-Chahîd', 'الشَّهِيدُ', 'Le Témoin de toute chose.'],
  ['Al-Haqq', 'الْحَقُّ', 'La Vérité absolue.'],
  ['Al-Wakîl', 'الْوَكِيلُ', 'Le Garant, Celui à qui l’on se confie.'],
  ['Al-Qawiyy', 'الْقَوِيُّ', 'Le Très Fort.'],
  ['Al-Matîn', 'الْمَتِينُ', 'L’Inébranlable.'],
  ['Al-Waliyy', 'الْوَلِيُّ', 'Le Protecteur et l’Allié.'],
  ['Al-Hamîd', 'الْحَمِيدُ', 'Le Digne de louange.'],
  ['Al-Mouhsî', 'الْمُحْصِي', 'Celui qui dénombre toute chose.'],
  ['Al-Moubdi’', 'الْمُبْدِئُ', 'Celui qui commence la création.'],
  ['Al-Mou‘îd', 'الْمُعِيدُ', 'Celui qui fait revenir la création.'],
  ['Al-Mouhyî', 'الْمُحْيِي', 'Celui qui donne la vie.'],
  ['Al-Moumît', 'الْمُمِيتُ', 'Celui qui donne la mort.'],
  ['Al-Hayy', 'الْحَيُّ', 'Le Vivant.'],
  ['Al-Qayyoum', 'الْقَيُّومُ', 'Celui qui subsiste par Lui-même et fait subsister toute chose.'],
  ['Al-Wâjid', 'الْوَاجِدُ', 'Celui à qui rien ne manque.'],
  ['Al-Mâjid', 'الْمَاجِدُ', 'Le Noble et le Glorieux.'],
  ['Al-Wâhid', 'الْوَاحِدُ', 'L’Unique.'],
  ['Al-Ahad', 'الْأَحَدُ', 'L’Un, l’Unique sans associé.'],
  ['As-Samad', 'الصَّمَدُ', 'Celui dont toute la création dépend.'],
  ['Al-Qâdir', 'الْقَادِرُ', 'Le Tout Capable.'],
  ['Al-Mouqtadir', 'الْمُقْتَدِرُ', 'Le Tout-Puissant.'],
  ['Al-Mouqaddim', 'الْمُقَدِّمُ', 'Celui qui avance ce qu’Il veut.'],
  ['Al-Mou’akhkhir', 'الْمُؤَخِّرُ', 'Celui qui retarde ce qu’Il veut.'],
  ['Al-Awwal', 'الْأَوَّلُ', 'Le Premier.'],
  ['Al-Âkhir', 'الْآخِرُ', 'Le Dernier.'],
  ['Az-Zâhir', 'الظَّاهِرُ', 'L’Apparent.'],
  ['Al-Bâtin', 'الْبَاطِنُ', 'Le Caché, Celui qui est au-delà de toute perception.'],
  ['Al-Wâlî', 'الْوَالِي', 'Le Gouverneur de toute chose.'],
  ['Al-Mouta‘âlî', 'الْمُتَعَالِي', 'Le Très Élevé.'],
  ['Al-Barr', 'الْبَرُّ', 'Le Bienfaisant.'],
  ['At-Tawwâb', 'التَّوَّابُ', 'Celui qui accueille le repentir.'],
  ['Al-Mountaqim', 'الْمُنْتَقِمُ', 'Celui qui rétribue avec justice.'],
  ['Al-‘Afouww', 'الْعَفُوُّ', 'Celui qui efface les fautes.'],
  ['Ar-Ra’oûf', 'الرَّؤُوفُ', 'Le Très Compatissant.'],
  ['Mâlik al-Moulk', 'مَالِكُ الْمُلْكِ', 'Le Maître de la royauté.'],
  ['Dhoul-Jalâli wal-Ikrâm', 'ذُو الْجَلَالِ وَالْإِكْرَامِ', 'Le Détenteur de la majesté et de la générosité.'],
  ['Al-Mouqsit', 'الْمُقْسِطُ', 'Celui qui établit la justice.'],
  ['Al-Jâmi‘', 'الْجَامِعُ', 'Celui qui rassemble.'],
  ['Al-Ghaniyy', 'الْغَنِيُّ', 'Le Riche qui se suffit à Lui-même.'],
  ['Al-Moughnî', 'الْمُغْنِي', 'Celui qui enrichit.'],
  ['Al-Mâni‘', 'الْمَانِعُ', 'Celui qui empêche et protège.'],
  ['Ad-Dârr', 'الضَّارُّ', 'Celui qui peut éprouver selon Sa sagesse.'],
  ['An-Nâfi‘', 'النَّافِعُ', 'Celui qui accorde le bien et le bénéfice.'],
  ['An-Nour', 'النُّورُ', 'La Lumière.'],
  ['Al-Hâdî', 'الْهَادِي', 'Le Guide.'],
  ['Al-Badî‘', 'الْبَدِيعُ', 'L’Initiateur incomparable de la création.'],
  ['Al-Bâqî', 'الْبَاقِي', 'L’Éternel.'],
  ['Al-Wârith', 'الْوَارِثُ', 'L’Héritier de toute chose.'],
  ['Ar-Rachîd', 'الرَّشِيدُ', 'Celui qui guide avec droiture.'],
  ['As-Sabour', 'الصَّبُورُ', 'Le Très Patient.'],
]

// Transformer les noms en objets utilisables par l'application.
const formulesNomsAllah = donneesNomsAllah.map((nom, index) => ({
  id: index + 1,
  nom: nom[0],
  arabe: nom[1],
  phonetique: nom[0],
  lignes: [{ arabe: nom[1], phonetique: nom[0] }],
  traduction: nom[2],
  description: 'Un des noms d’Allah.',
  type: 'nom-divin',
}))

// ======================================================
// FONCTION POUR NORMALISER LA RECHERCHE
// ======================================================

function normaliserTexte(texte) {
  return texte
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

// ======================================================
// COMPOSANT PRINCIPAL
// ======================================================

function ContenuCategorie() {
  const location = useLocation()
  const navigate = useNavigate()

  // Récupérer la catégorie choisie sur la page précédente.
  const categorie = location.state?.categorie

  // Les formules sélectionnées dans les catégories classiques.
  const [formulesSelectionnees, setFormulesSelectionnees] = useState([])

  // Texte saisi dans la recherche des noms d'Allah.
  const [recherche, setRecherche] = useState('')

  // Sous-rubrique Askar actuellement ouverte.
  const [sousCategorie, setSousCategorie] = useState(null)

  // Fonction pour sélectionner ou désélectionner une formule.
  // Elle est utilisée pour Salatoul Nabi, Istighfar, Dhikr et les 99 noms.
  function changerSelection(id) {
    setFormulesSelectionnees((anciennes) =>
      anciennes.includes(id)
        ? anciennes.filter((element) => element !== id)
        : [...anciennes, id]
    )
  }

  // Si aucune catégorie n'a été transmise, revenir à la bibliothèque.
  if (!categorie) {
    return (
      <div className="dashboard contenu-categorie-page">
        <style>{`
          .contenu-categorie-page {
            min-height: 100vh;
            background: transparent !important;
            color: #F5F0E2;
            position: relative;
            isolation: isolate;
          }
          .contenu-categorie-page .dashboard-content {
            position: relative;
            z-index: 1;
            padding-top: 18px;
            padding-bottom: 150px;
          }
          .contenu-categorie-page .greeting {
            background: linear-gradient(135deg, rgba(19, 76, 49, .72), rgba(8, 37, 27, .78));
            border: 1px solid rgba(214, 182, 109, .32);
            border-radius: 22px;
            padding: 22px 20px;
            box-shadow: 0 12px 32px rgba(0,0,0,.16), inset 0 1px rgba(255,255,255,.04);
          }
          .contenu-categorie-page .greeting p {
            color: #D6B66D;
            letter-spacing: 2px;
          }
          .contenu-categorie-page .greeting h1 {
            color: #F6E8BF;
          }
          .contenu-categorie-page .greeting span {
            color: #D8E7DC;
          }
          .contenu-categorie-page .wird-list {
            gap: 14px;
          }
          .contenu-categorie-page .wird-card {
            background: linear-gradient(135deg, rgba(24, 91, 59, .78), rgba(9, 43, 31, .88)) !important;
            border: 1px solid rgba(133, 190, 150, .28) !important;
            border-radius: 19px;
            color: #F5F0E2;
            box-shadow: 0 9px 24px rgba(0,0,0,.16), inset 0 1px rgba(255,255,255,.035);
            transition: border-color .2s ease, transform .2s ease, background .2s ease;
          }
          .contenu-categorie-page .wird-card.selected {
            background: linear-gradient(135deg, rgba(38, 112, 73, .9), rgba(13, 57, 39, .96)) !important;
            border-color: rgba(214, 182, 109, .78) !important;
            box-shadow: 0 0 0 1px rgba(214,182,109,.12), 0 10px 28px rgba(0,0,0,.2);
          }
          .contenu-categorie-page .wird-name {
            color: #F7EBCB;
          }
          .contenu-categorie-page .wird-category,
          .contenu-categorie-page .wird-symbol,
          .contenu-categorie-page .wird-check {
            color: #E4C77F;
          }
          .contenu-categorie-page .choose-button {
            border: 1px solid rgba(232, 203, 133, .7);
            border-radius: 15px;
            background: linear-gradient(135deg, #D6B66D, #B9964F);
            color: #102319;
            font-weight: 700;
            box-shadow: 0 8px 22px rgba(0,0,0,.18);
          }
          .contenu-categorie-page .choose-button:disabled {
            opacity: .45;
          }
          .contenu-categorie-page .retour-askar {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            margin: 0 0 14px;
            padding: 9px 14px;
            border: 1px solid rgba(214,182,109,.45);
            border-radius: 12px;
            color: #E8CD91;
            background: rgba(14,54,37,.72);
          }
          @media (max-width: 600px) {
            .contenu-categorie-page .dashboard-content { padding-top: 12px; }
            .contenu-categorie-page .greeting { padding: 18px 16px; border-radius: 18px; }
            .contenu-categorie-page .wird-card { border-radius: 16px; }
          }
          @media (prefers-reduced-motion: reduce) {
            .contenu-categorie-page .wird-card { transition: none; }
          }
        `}</style>

        <main className="container dashboard-content text-center">
          <h2>Aucune catégorie sélectionnée</h2>
          <p>Retourne à la bibliothèque pour choisir une rubrique.</p>
          <button
            type="button"
            className="choose-button"
            onClick={() => navigate('/wirds')}
          >
            Retour à la bibliothèque
          </button>
        </main>
      </div>
    )
  }

  // Identifier la catégorie sélectionnée.
  const estSalat = categorie.nom === 'Salatoul Nabi'
  const estIstighfar = categorie.nom === 'Istighfar'
  const estDhikr = categorie.nom === 'Dhikr et invocations'
  const estAskar = categorie.nom === 'Askar'

  const estNomsAllah =
    categorie.nom === 'Les 99 noms d’Allah' ||
    categorie.nom === "Les 99 noms d'Allah"

  // ======================================================
  // CHOISIR LA BONNE BIBLIOTHÈQUE
  // ======================================================

  let formulesActives = []

  if (estSalat) {
    formulesActives = formulesSalat
  } else if (estIstighfar) {
    formulesActives = formulesIstighfar
  } else if (estDhikr) {
    formulesActives = formulesDhikr
  } else if (estNomsAllah) {
    formulesActives = formulesNomsAllah
  } else if (estAskar && sousCategorie) {
    formulesActives = formulesAskar[sousCategorie] || []
  }

  const categorieDisponible =
    estSalat || estIstighfar || estDhikr || estAskar || estNomsAllah

  // ======================================================
  // AFFICHER LES CINQ SOUS-CATÉGORIES ASKAR
  // ======================================================

  if (estAskar && !sousCategorie) {
    return (
      <div className="dashboard contenu-categorie-page">
        <style>{`
          .contenu-categorie-page {
            min-height: 100vh;
            background: transparent !important;
            color: #F5F0E2;
            position: relative;
            isolation: isolate;
          }
          .contenu-categorie-page .dashboard-content {
            position: relative;
            z-index: 1;
            padding-top: 18px;
            padding-bottom: 150px;
          }
          .contenu-categorie-page .greeting {
            background: linear-gradient(135deg, rgba(19, 76, 49, .72), rgba(8, 37, 27, .78));
            border: 1px solid rgba(214, 182, 109, .32);
            border-radius: 22px;
            padding: 22px 20px;
            box-shadow: 0 12px 32px rgba(0,0,0,.16), inset 0 1px rgba(255,255,255,.04);
          }
          .contenu-categorie-page .greeting p {
            color: #D6B66D;
            letter-spacing: 2px;
          }
          .contenu-categorie-page .greeting h1 {
            color: #F6E8BF;
          }
          .contenu-categorie-page .greeting span {
            color: #D8E7DC;
          }
          .contenu-categorie-page .wird-list {
            gap: 14px;
          }
          .contenu-categorie-page .wird-card {
            background: linear-gradient(135deg, rgba(24, 91, 59, .78), rgba(9, 43, 31, .88)) !important;
            border: 1px solid rgba(133, 190, 150, .28) !important;
            border-radius: 19px;
            color: #F5F0E2;
            box-shadow: 0 9px 24px rgba(0,0,0,.16), inset 0 1px rgba(255,255,255,.035);
            transition: border-color .2s ease, transform .2s ease, background .2s ease;
          }
          .contenu-categorie-page .wird-card.selected {
            background: linear-gradient(135deg, rgba(38, 112, 73, .9), rgba(13, 57, 39, .96)) !important;
            border-color: rgba(214, 182, 109, .78) !important;
            box-shadow: 0 0 0 1px rgba(214,182,109,.12), 0 10px 28px rgba(0,0,0,.2);
          }
          .contenu-categorie-page .wird-name {
            color: #F7EBCB;
          }
          .contenu-categorie-page .wird-category,
          .contenu-categorie-page .wird-symbol,
          .contenu-categorie-page .wird-check {
            color: #E4C77F;
          }
          .contenu-categorie-page .choose-button {
            border: 1px solid rgba(232, 203, 133, .7);
            border-radius: 15px;
            background: linear-gradient(135deg, #D6B66D, #B9964F);
            color: #102319;
            font-weight: 700;
            box-shadow: 0 8px 22px rgba(0,0,0,.18);
          }
          .contenu-categorie-page .choose-button:disabled {
            opacity: .45;
          }
          .contenu-categorie-page .retour-askar {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            margin: 0 0 14px;
            padding: 9px 14px;
            border: 1px solid rgba(214,182,109,.45);
            border-radius: 12px;
            color: #E8CD91;
            background: rgba(14,54,37,.72);
          }
          @media (max-width: 600px) {
            .contenu-categorie-page .dashboard-content { padding-top: 12px; }
            .contenu-categorie-page .greeting { padding: 18px 16px; border-radius: 18px; }
            .contenu-categorie-page .wird-card { border-radius: 16px; }
          }
          @media (prefers-reduced-motion: reduce) {
            .contenu-categorie-page .wird-card { transition: none; }
          }
        `}</style>


        <main className="container dashboard-content">

          {estAskar && (
            <button
              type="button"
              className="retour-askar"
              onClick={() => {
                setSousCategorie(null)
                setFormulesSelectionnees([])
                setRecherche('')
              }}
            >
              ← Retour aux Askar
            </button>
          )}

          <section className="greeting">
            <p>RAPPELS QUOTIDIENS</p>
            <h1>Askar</h1>
            <span>
              Choisis le moment de la journée pour découvrir les Askar correspondants.
            </span>
          </section>

          <section className="wird-list">
            {categoriesAskar.map((element) => (
              <button
                type="button"
                key={element.id}
                className="wird-card"
                onClick={() => {
                  setSousCategorie(element.id)
                  setFormulesSelectionnees([])
                  setRecherche('')
                }}
              >
                <span className="wird-symbol">
                  {element.symbole}
                </span>

                <span className="wird-information">
                  <span className="wird-name">
                    {element.nom}
                  </span>

                  <span
                    style={{
                      display: 'block',
                      color: '#D6B66D',
                      fontSize: '13px',
                      marginTop: '8px',
                      lineHeight: '1.6',
                    }}
                  >
                    {element.description}
                  </span>
                </span>

                <span className="wird-check">→</span>
              </button>
            ))}
          </section>

        </main>
      </div>
    )
  }

  // ======================================================
  // AFFICHER LES FORMULES DE LA CATÉGORIE CHOISIE
  // ======================================================

  if (categorieDisponible) {

    const titreCategorie = estAskar
      ? categoriesAskar.find((element) => element.id === sousCategorie)?.nom
      : categorie.nom

    const sousTitre = estSalat
      ? 'PRIÈRES SUR LE PROPHÈTE ﷺ'
      : estIstighfar
        ? 'DEMANDES DE PARDON'
        : estDhikr
          ? 'RAPPELS ET INVOCATIONS'
          : estAskar
            ? 'ASKAR QUOTIDIENS'
            : estNomsAllah
              ? 'ASMAOUL HOUSNA'
              : ''

    const texteIntroduction = estNomsAllah
      ? 'Choisis les noms d’Allah que tu souhaites intégrer à ton wird.'
      : estAskar
        ? 'Toutes les invocations de cette rubrique seront intégrées automatiquement à ton programme.'
        : estDhikr
          ? 'Choisis les formules de Dhikr que tu souhaites intégrer à ton programme.'
          : 'Choisis les formules que tu souhaites intégrer à ton programme.'

    // La recherche est uniquement utilisée pour les 99 noms.
    const formulesAffichees = estNomsAllah
      ? formulesActives.filter((formule) =>
          normaliserTexte(formule.nom).includes(normaliserTexte(recherche))
        )
      : formulesActives

    // Pour Askar, toutes les formules actives sont automatiquement choisies.
    // Pour les autres catégories, on garde la sélection manuelle.
    const formulesChoisies = estAskar
      ? formulesActives
      : formulesActives.filter((formule) =>
          formulesSelectionnees.includes(formule.id)
        )

    return (
      <div className="dashboard contenu-categorie-page">
        <style>{`
          .contenu-categorie-page {
            min-height: 100vh;
            background: transparent !important;
            color: #F5F0E2;
            position: relative;
            isolation: isolate;
          }
          .contenu-categorie-page .dashboard-content {
            position: relative;
            z-index: 1;
            padding-top: 18px;
            padding-bottom: 150px;
          }
          .contenu-categorie-page .greeting {
            background: linear-gradient(135deg, rgba(19, 76, 49, .72), rgba(8, 37, 27, .78));
            border: 1px solid rgba(214, 182, 109, .32);
            border-radius: 22px;
            padding: 22px 20px;
            box-shadow: 0 12px 32px rgba(0,0,0,.16), inset 0 1px rgba(255,255,255,.04);
          }
          .contenu-categorie-page .greeting p {
            color: #D6B66D;
            letter-spacing: 2px;
          }
          .contenu-categorie-page .greeting h1 {
            color: #F6E8BF;
          }
          .contenu-categorie-page .greeting span {
            color: #D8E7DC;
          }
          .contenu-categorie-page .wird-list {
            gap: 14px;
          }
          .contenu-categorie-page .wird-card {
            background: linear-gradient(135deg, rgba(24, 91, 59, .78), rgba(9, 43, 31, .88)) !important;
            border: 1px solid rgba(133, 190, 150, .28) !important;
            border-radius: 19px;
            color: #F5F0E2;
            box-shadow: 0 9px 24px rgba(0,0,0,.16), inset 0 1px rgba(255,255,255,.035);
            transition: border-color .2s ease, transform .2s ease, background .2s ease;
          }
          .contenu-categorie-page .wird-card.selected {
            background: linear-gradient(135deg, rgba(38, 112, 73, .9), rgba(13, 57, 39, .96)) !important;
            border-color: rgba(214, 182, 109, .78) !important;
            box-shadow: 0 0 0 1px rgba(214,182,109,.12), 0 10px 28px rgba(0,0,0,.2);
          }
          .contenu-categorie-page .wird-name {
            color: #F7EBCB;
          }
          .contenu-categorie-page .wird-category,
          .contenu-categorie-page .wird-symbol,
          .contenu-categorie-page .wird-check {
            color: #E4C77F;
          }
          .contenu-categorie-page .choose-button {
            border: 1px solid rgba(232, 203, 133, .7);
            border-radius: 15px;
            background: linear-gradient(135deg, #D6B66D, #B9964F);
            color: #102319;
            font-weight: 700;
            box-shadow: 0 8px 22px rgba(0,0,0,.18);
          }
          .contenu-categorie-page .choose-button:disabled {
            opacity: .45;
          }
          .contenu-categorie-page .retour-askar {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            margin: 0 0 14px;
            padding: 9px 14px;
            border: 1px solid rgba(214,182,109,.45);
            border-radius: 12px;
            color: #E8CD91;
            background: rgba(14,54,37,.72);
          }
          @media (max-width: 600px) {
            .contenu-categorie-page .dashboard-content { padding-top: 12px; }
            .contenu-categorie-page .greeting { padding: 18px 16px; border-radius: 18px; }
            .contenu-categorie-page .wird-card { border-radius: 16px; }
          }
          @media (prefers-reduced-motion: reduce) {
            .contenu-categorie-page .wird-card { transition: none; }
          }
        `}</style>

        <main className="container dashboard-content">

          <section className="greeting">
            <p>{sousTitre}</p>
            <h1>{titreCategorie}</h1>
            <span>{texteIntroduction}</span>
          </section>

          {/* Barre de recherche réservée aux 99 noms d'Allah. */}
          {estNomsAllah && (
            <div className="mb-4">
              <div
                className="d-flex align-items-center gap-2 px-3"
                style={{
                  background: '#202C27',
                  border: '1px solid #D6B66D',
                  borderRadius: '14px',
                  minHeight: '52px',
                }}
              >
                <span style={{ color: '#D6B66D', fontSize: '19px' }}>
                  ⌕
                </span>

                <input
                  type="text"
                  value={recherche}
                  onChange={(e) => setRecherche(e.target.value)}
                  placeholder="Rechercher un nom d'Allah..."
                  aria-label="Rechercher un nom d'Allah"
                  className="form-control border-0 shadow-none"
                  style={{
                    background: 'transparent',
                    color: '#FFFFFF',
                    outline: 'none',
                    boxShadow: 'none',
                  }}
                />

                {recherche && (
                  <button
                    type="button"
                    onClick={() => setRecherche('')}
                    aria-label="Effacer la recherche"
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: '#D6B66D',
                      fontSize: '20px',
                    }}
                  >
                    ×
                  </button>
                )}
              </div>

              <p
                className="mt-2 mb-0"
                style={{ color: '#D6B66D', fontSize: '13px' }}
              >
                {formulesAffichees.length} nom(s) trouvé(s) sur {formulesNomsAllah.length}
              </p>
            </div>
          )}

          {/* ==================================================
              LISTE DES FORMULES
          ================================================== */}

          <section className="wird-list">

            {formulesAffichees.length > 0 ? (
              formulesAffichees.map((formule) => {

                // Pour Askar, toutes les invocations sont sélectionnées.
                const selectionnee = estAskar
                  ? true
                  : formulesSelectionnees.includes(formule.id)

                // Récupérer la transcription phonétique.
                const transcription = formule.phonetique ||
                  formule.lignes.map((ligne) => ligne.phonetique).join('\n')

                return (
                  <div
                    key={`${categorie.nom}-${sousCategorie || ''}-${formule.id}-${formule.nom}`}
                    className={`wird-card ${selectionnee ? 'selected' : ''}`}
                    onClick={estAskar ? undefined : () => changerSelection(formule.id)}
                    onKeyDown={(e) => {
                      if (!estAskar && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault()
                        changerSelection(formule.id)
                      }
                    }}
                    role={estAskar ? undefined : 'button'}
                    tabIndex={estAskar ? undefined : 0}
                    aria-pressed={estAskar ? undefined : selectionnee}
                    style={{
                      ...(estAskar ? { cursor: 'default' } : { cursor: 'pointer' }),
                      position: 'relative',
                    }}
                  >
                    <span className="wird-symbol">☾</span>

                    <span className="wird-information">

                      <span className="wird-category">
                        {estNomsAllah
                          ? `NOM ${String(formule.id).padStart(2, '0')}`
                          : sousTitre}
                      </span>

                      {!estNomsAllah && (
                        <span className="wird-name">
                          {formule.nom}
                        </span>
                      )}

                      {/* Afficher le nombre de répétitions pour Askar. */}
                      {estAskar && formule.repetitions && (
                        <span
                          style={{
                            display: 'block',
                            color: '#D6B66D',
                            fontSize: '12px',
                            marginTop: '6px',
                          }}
                        >
                          À réciter : {formule.repetitions}
                        </span>
                      )}

                      {/* Afficher la transcription phonétique. */}
                      <span
                        dir="ltr"
                        style={{
                          display: 'block',
                          textAlign: 'left',
                          whiteSpace: 'pre-line',
                          lineHeight: '1.9',
                          fontSize: '14px',
                          color: '#D6B66D',
                          marginTop: '12px',
                        }}
                      >
                        {transcription}
                      </span>

                    </span>

                    <span className="wird-check">
                      {selectionnee ? '✓' : '○'}
                    </span>
                  </div>
                )
              })
            ) : (
              <div className="text-center py-4">
                <p style={{ color: '#D6B66D' }}>
                  {estAskar
                    ? 'Aucune invocation disponible dans cette rubrique.'
                    : 'Aucun nom ne correspond à ta recherche.'}
                </p>

                {estNomsAllah && (
                  <button
                    type="button"
                    className="choose-button"
                    onClick={() => setRecherche('')}
                  >
                    Afficher les 99 noms
                  </button>
                )}
              </div>
            )}

          </section>

          {/* ==================================================
              BOUTON POUR CONTINUER VERS LE PROGRAMME
          ================================================== */}

          {formulesAffichees.length > 0 && (
            <>
              <div className="text-center mt-3">
                <p>
                  {estAskar
                    ? `${formulesChoisies.length} invocation(s) incluses automatiquement`
                    : `${formulesSelectionnees.length} ${estNomsAllah ? 'nom(s)' : 'formule(s)'} sélectionné(s)`}
                </p>

                {estAskar && (
                  <p
                    style={{
                      color: '#D6B66D',
                      fontSize: '13px',
                      lineHeight: '1.7',
                    }}
                  >
                    Toutes les invocations de cette période seront récitées
                    les unes après les autres.
                  </p>
                )}
              </div>

              <button
                type="button"
                className="choose-button continue-button"
                disabled={
                  estAskar
                    ? formulesChoisies.length === 0
                    : formulesSelectionnees.length === 0
                }
                onClick={() => {

                  // Askar : envoyer toutes les invocations.
                  // Autres catégories : envoyer uniquement les formules cochées.
                  const listeFinale = estAskar
                    ? formulesActives
                    : formulesChoisies

                  // Envoyer la liste à la page Objectif.
                  navigate('/objectif', {
                    state: {
                      formules: listeFinale,
                      categorie: categorie,
                    },
                  })
                }}
              >
                Continuer vers mon programme →
              </button>
            </>
          )}

        </main>
      </div>
    )
  }

  // ======================================================
  // AUTRES CATÉGORIES NON DISPONIBLES
  // ======================================================

  return (
    <div className="dashboard contenu-categorie-page">
        <style>{`
          .contenu-categorie-page {
            min-height: 100vh;
            background: transparent !important;
            color: #F5F0E2;
            position: relative;
            isolation: isolate;
          }
          .contenu-categorie-page .dashboard-content {
            position: relative;
            z-index: 1;
            padding-top: 18px;
            padding-bottom: 150px;
          }
          .contenu-categorie-page .greeting {
            background: linear-gradient(135deg, rgba(19, 76, 49, .72), rgba(8, 37, 27, .78));
            border: 1px solid rgba(214, 182, 109, .32);
            border-radius: 22px;
            padding: 22px 20px;
            box-shadow: 0 12px 32px rgba(0,0,0,.16), inset 0 1px rgba(255,255,255,.04);
          }
          .contenu-categorie-page .greeting p {
            color: #D6B66D;
            letter-spacing: 2px;
          }
          .contenu-categorie-page .greeting h1 {
            color: #F6E8BF;
          }
          .contenu-categorie-page .greeting span {
            color: #D8E7DC;
          }
          .contenu-categorie-page .wird-list {
            gap: 14px;
          }
          .contenu-categorie-page .wird-card {
            background: linear-gradient(135deg, rgba(24, 91, 59, .78), rgba(9, 43, 31, .88)) !important;
            border: 1px solid rgba(133, 190, 150, .28) !important;
            border-radius: 19px;
            color: #F5F0E2;
            box-shadow: 0 9px 24px rgba(0,0,0,.16), inset 0 1px rgba(255,255,255,.035);
            transition: border-color .2s ease, transform .2s ease, background .2s ease;
          }
          .contenu-categorie-page .wird-card.selected {
            background: linear-gradient(135deg, rgba(38, 112, 73, .9), rgba(13, 57, 39, .96)) !important;
            border-color: rgba(214, 182, 109, .78) !important;
            box-shadow: 0 0 0 1px rgba(214,182,109,.12), 0 10px 28px rgba(0,0,0,.2);
          }
          .contenu-categorie-page .wird-name {
            color: #F7EBCB;
          }
          .contenu-categorie-page .wird-category,
          .contenu-categorie-page .wird-symbol,
          .contenu-categorie-page .wird-check {
            color: #E4C77F;
          }
          .contenu-categorie-page .choose-button {
            border: 1px solid rgba(232, 203, 133, .7);
            border-radius: 15px;
            background: linear-gradient(135deg, #D6B66D, #B9964F);
            color: #102319;
            font-weight: 700;
            box-shadow: 0 8px 22px rgba(0,0,0,.18);
          }
          .contenu-categorie-page .choose-button:disabled {
            opacity: .45;
          }
          .contenu-categorie-page .retour-askar {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            margin: 0 0 14px;
            padding: 9px 14px;
            border: 1px solid rgba(214,182,109,.45);
            border-radius: 12px;
            color: #E8CD91;
            background: rgba(14,54,37,.72);
          }
          @media (max-width: 600px) {
            .contenu-categorie-page .dashboard-content { padding-top: 12px; }
            .contenu-categorie-page .greeting { padding: 18px 16px; border-radius: 18px; }
            .contenu-categorie-page .wird-card { border-radius: 16px; }
          }
          @media (prefers-reduced-motion: reduce) {
            .contenu-categorie-page .wird-card { transition: none; }
          }
        `}</style>


      <main className="container dashboard-content">

        <section className="greeting">
          <p>TA BIBLIOTHÈQUE SPIRITUELLE</p>
          <h1>{categorie.nom}</h1>
          <span>{categorie.description}</span>
        </section>

        <div className="wird-list">
          <p>Le contenu de cette rubrique sera bientôt disponible.</p>
        </div>

      </main>
    </div>
  )
}

export default ContenuCategorie
