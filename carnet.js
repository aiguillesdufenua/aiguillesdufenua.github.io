/*
  ============================================================
  CARNET D’ATELIER – le fichier à compléter après chaque séance
  ============================================================

  Chaque séance est un bloc { ... }. La plus récente s’affiche en premier.
  Pour ajouter une séance : copiez un bloc, collez-le en haut de la liste,
  changez la date, le titre, le texte, puis listez vos photos.

  Les photos vont dans le dossier « images » (par exemple atelier-005.jpg).
  Pour chaque photo, écrivez une légende courte en français et en anglais.
  Le champ  montre  (facultatif) relie la séance à une montre de montres.js.
*/

const CARNET = [

  {
    date: "2026-11",
    titre: { fr: "L’emboîtage et l’ajustement de la tige", en: "Casing and fitting the stem" },
    texte: {
      fr: "La séance où tout prend forme : le mouvement entre dans son boîtier, la tige est coupée, ébavurée et essayée jusqu’à ce que la couronne tombe juste.",
      en: "The session where it all comes together: the movement goes into its case, and the stem is cut, deburred and tested until the crown sits just right."
    },
    photos: [
      { src: "images/atelier-024.jpg", portrait: true,
        legende: { fr: "Sous la cloche à pièces, à l’abri de la poussière : le cercle d’emboîtage, qui maintient le mouvement bien centré dans le boîtier, et le mouvement avec son capuchon bleu. Au premier plan, le boîtier attend.",
                   en: "Under the parts dome, safe from dust: the movement ring, which keeps the movement centred in the case, and the movement with its blue cap. In the foreground, the case is waiting." } },
      { src: "images/atelier-038.jpg", portrait: true,
        legende: { fr: "Au pied à coulisse, la tige présentée dans le boîtier : on mesure ce qui dépasse pour savoir combien en couper.",
                   en: "With the caliper, the stem offered up in the case: what sticks out is measured to know how much to cut." } },
      { src: "images/atelier-039.jpg", portrait: true,
        legende: { fr: "La même mesure, cette fois sur la tige seule, tenue entre les doigtiers : 8,0 mm.",
                   en: "The same measurement, this time on the stem alone, held between the finger cots: 8.0 mm." } },
      { src: "images/atelier-025.jpg", portrait: true,
        legende: { fr: "La coupe de la tige à la pince coupante en bout, le boîtier posé juste à côté pour comparer.",
                   en: "Cutting the stem with end-cutting nippers, the case lying right next to it for comparison." } },
      { src: "images/atelier-040.jpg", portrait: true,
        legende: { fr: "La coupe vue de près : la tige passe entre les mâchoires de la pince, bien perpendiculaire.",
                   en: "The cut up close: the stem passes between the jaws of the nippers, perfectly square." } },
      { src: "images/atelier-026.jpg", portrait: true,
        legende: { fr: "Une nouvelle coupe : la tige se raccourcit par petites étapes, jamais d’un seul coup.",
                   en: "Another cut: the stem is shortened in small steps, never all at once." } },
      { src: "images/atelier-027.jpg", portrait: true,
        legende: { fr: "L’ébavurage à la lime, la tige bien tenue entre les doigtiers.",
                   en: "Deburring with the file, the stem held firmly between the finger cots." } },
      { src: "images/atelier-028.jpg", portrait: true,
        legende: { fr: "Un contrôle de l’extrémité de la tige, pour vérifier qu’il ne reste aucune bavure.",
                   en: "Checking the end of the stem, to make sure no burr remains." } },
      { src: "images/atelier-029.jpg", portrait: true,
        legende: { fr: "La tige tenue à la brucelle, au plus près de son filetage, pour la visser dans la couronne.",
                   en: "The stem held with tweezers, close to its thread, to screw it into the crown." } },
      { src: "images/atelier-030.jpg", portrait: true,
        legende: { fr: "La couronne se visse sur la tige, toujours maintenue à la brucelle.",
                   en: "The crown is screwed onto the stem, still held with tweezers." } },
      { src: "images/atelier-041.jpg", portrait: true,
        legende: { fr: "La couronne vissée au bout de la tige, prête pour l’essai dans le boîtier.",
                   en: "The crown screwed onto the end of the stem, ready for the test in the case." } },
      { src: "images/atelier-031.jpg", portrait: true,
        legende: { fr: "Un outil de maintien en main et le pied à coulisse à côté : on vérifie les cotes avant de remonter l’ensemble.",
                   en: "A holding tool in hand and the caliper beside it: the measurements are checked before refitting the assembly." } },
      { src: "images/atelier-032.jpg", portrait: true,
        legende: { fr: "La tige et sa couronne glissées dans le boîtier, jusque dans le mouvement emboîté.",
                   en: "The stem and its crown slid through the case, into the cased movement." } },
      { src: "images/atelier-033.jpg", portrait: true,
        legende: { fr: "Un essai : la couronne doit venir en appui contre le boîtier, et les crans de remontage et de mise à l’heure doivent être nets.",
                   en: "A test: the crown must sit against the case, and the winding and time-setting clicks must be crisp." } },
      { src: "images/atelier-034.jpg", portrait: true,
        legende: { fr: "On recommence l’essai autant de fois qu’il le faut, en gardant le mouvement bien en place dans le boîtier.",
                   en: "The test is repeated as many times as needed, keeping the movement firmly in place in the case." } },
      { src: "images/atelier-035.jpg", portrait: true,
        legende: { fr: "Pour retirer la tige, on appuie délicatement sur le petit levier de dégagement du mouvement.",
                   en: "To remove the stem, the movement’s small release lever is pressed gently." } },
      { src: "images/atelier-042.jpg", portrait: true,
        legende: { fr: "Le contrôle à la loupe, lampe frontale sur la tête : à cette échelle, chaque détail compte.",
                   en: "Checking under the loupe, headlamp on: at this scale, every detail counts." } },
      { src: "images/atelier-036.jpg", portrait: true,
        legende: { fr: "La montre terminée, côté cadran : la nacre joue avec la lumière.",
                   en: "The finished watch, dial side: the mother-of-pearl plays with the light." } },
      { src: "images/atelier-037.jpg", portrait: true,
        legende: { fr: "Le résultat de la séance, aiguilles posées et couronne en place.",
                   en: "The result of the session, hands fitted and crown in place." } },
    ]
  },

  {
    date: "2026-11",
    titre: { fr: "La pose du cadran et des aiguilles", en: "Fitting the dial and hands" },
    texte: {
      fr: "Une séance tout en délicatesse : un cadran en nacre, la date à régler bien au centre de son guichet, puis les aiguilles à poser sans laisser la moindre trace.",
      en: "A session all about delicacy: a mother-of-pearl dial, the date to centre in its window, then the hands to fit without leaving the slightest mark."
    },
    photos: [
      { src: "images/atelier-014.jpg",
        legende: { fr: "Le cadran en nacre présenté face au mouvement, tenu du bout des doigtiers pour ne laisser aucune empreinte sur ses reflets.",
                   en: "The mother-of-pearl dial offered up to the movement, held by the finger cots to leave no fingerprint on its sheen." } },
      { src: "images/atelier-015.jpg",
        legende: { fr: "Côté cadran, avant la pose : un dernier contrôle du mouvement, brucelle en main, autour du disque de date et de la tige.",
                   en: "Dial side, before fitting: a last check of the movement, tweezers in hand, around the date disc and the stem." } },
      { src: "images/atelier-016.jpg",
        legende: { fr: "Le cadran maintenu en place sur le mouvement, pendant qu’on actionne la tige.",
                   en: "The dial held in place on the movement while the stem is operated." } },
      { src: "images/atelier-017.jpg",
        legende: { fr: "Le cadran posé : ses index facettés, et le 25 bien visible dans le guichet de date à 3 heures.",
                   en: "The dial in place: its faceted indices, and the 25 clearly visible in the date window at 3 o’clock." } },
      { src: "images/atelier-018.jpg", portrait: true,
        legende: { fr: "En tournant la couronne, le disque de date avance : le chiffre change dans le guichet.",
                   en: "Turning the crown, the date disc moves on: the number changes in the window." } },
      { src: "images/atelier-019.jpg", portrait: true,
        legende: { fr: "Le 26 s’affiche, bien centré dans son guichet : le cadran est parfaitement aligné sur le disque de date.",
                   en: "The 26 appears, well centred in its window: the dial is perfectly aligned with the date disc." } },
      { src: "images/atelier-020.jpg", portrait: true,
        legende: { fr: "La pose de l’aiguille des heures à la brucelle. Dans l’autre main, un peu de pâte Rodico pour attraper les poussières ; les aiguilles attendent dans leur boîte.",
                   en: "Fitting the hour hand with tweezers. In the other hand, a little Rodico putty to pick up dust; the hands wait in their box." } },
      { src: "images/atelier-021.jpg", portrait: true,
        legende: { fr: "L’aiguille enfoncée bien à plat avec un pose-aiguilles en plastique, qui ne marque ni l’aiguille ni le cadran.",
                   en: "The hand pressed on perfectly flat with a plastic hand setter, which marks neither the hand nor the dial." } },
      { src: "images/atelier-022.jpg", portrait: true,
        legende: { fr: "Vient ensuite l’aiguille des minutes, posée à la brucelle sur son canon.",
                   en: "Next comes the minute hand, set on its pinion with tweezers." } },
      { src: "images/atelier-023.jpg",
        legende: { fr: "Un dernier appui au pose-aiguilles pour l’enfoncer.",
                   en: "A final press with the hand setter to push it home." } },
    ]
  },

  {
    date: "2026-11",
    titre: { fr: "Une séance d’assemblage", en: "An assembly session" },
    texte: {
      fr: "Les étapes d’une séance à l’établi, de la préparation jusqu’à l’ajustement de la tige. Les montres elles-mêmes restent secrètes pour l’instant…",
      en: "The steps of a session at the workbench, from preparation to fitting the stem. The watches themselves stay secret for now…"
    },
    photos: [
      { src: "images/atelier-005.jpg", portrait: true,
        legende: { fr: "Avant de commencer : les doigtiers pour ne laisser aucune trace, le coussin de mouvement, la brucelle, et le mouvement NH35A encore dans son sachet.",
                   en: "Before starting: finger cots to leave no marks, the movement cushion, the tweezers, and the NH35A movement still in its bag." } },
      { src: "images/atelier-001.jpg",
        legende: { fr: "Le mouvement NH35A posé sur son coussin d’horloger, côté cadran, avec son disque de date. La petite couronne bleue est un capuchon de protection, en attendant la vraie couronne.",
                   en: "The NH35A movement resting on its watchmaker’s cushion, dial side up, with its date disc. The small blue crown is a protective cap, until the real crown is fitted." } },
      { src: "images/atelier-002.jpg",
        legende: { fr: "Couper les pieds d’un cadran à la pince coupante de précision, sur un papier de soie pour ne pas le rayer. Quand les pieds ne tombent pas en face des trous du mouvement, on les retire et le cadran se fixe autrement.",
                   en: "Cutting the feet off a dial with precision flush cutters, on tissue paper so as not to scratch it. When the feet don’t line up with the movement’s holes, they are removed and the dial is fixed another way." } },
      { src: "images/atelier-013.jpg",
        legende: { fr: "Les pose-aiguilles en plastique, aux embouts de tailles différentes, pour enfoncer les aiguilles bien droit sans marquer le cadran. À l’arrière-plan, le mouvement attend sur son coussin.",
                   en: "Plastic hand setters, with tips of different sizes, to press the hands on straight without marking the dial. In the background, the movement waits on its cushion." } },
      { src: "images/atelier-010.jpg",
        legende: { fr: "La tige de remontoir et la couronne, encore séparées. La tige est livrée trop longue : il faudra l’ajuster au boîtier.",
                   en: "The winding stem and the crown, still separate. The stem comes too long: it will have to be fitted to the case." } },
      { src: "images/atelier-011.jpg",
        legende: { fr: "La tige vissée dans la couronne, pour une première présentation.",
                   en: "The stem screwed into the crown, for a first trial fit." } },
      { src: "images/atelier-003.jpg",
        legende: { fr: "Le mouvement emboîté, vu à travers le fond transparent : on lit « NH35A Twenty-four jewels » sur le rotor. À côté, la tige et sa couronne attendent d’être ajustées.",
                   en: "The cased movement, seen through the see-through case back: “NH35A Twenty-four jewels” can be read on the rotor. Next to it, the stem and its crown are waiting to be fitted." } },
      { src: "images/atelier-004.jpg",
        legende: { fr: "Au pied à coulisse, on mesure la tige entre le boîtier et la couronne : 4,3 mm. C’est ce qui guide la coupe. La règle : couper peu, essayer, recommencer.",
                   en: "With a caliper, measuring the stem between the case and the crown: 4.3 mm. That guides the cut. The rule: cut a little, test, repeat." } },
      { src: "images/atelier-006.jpg", portrait: true,
        legende: { fr: "Des repères au feutre noir sur le filetage indiquent où couper la tige.",
                   en: "Black marker lines on the thread show where to cut the stem." } },
      { src: "images/atelier-007.jpg", portrait: true,
        legende: { fr: "Une fois coupée, la tige est ébavurée à la lime, pour que la couronne se visse sans abîmer son filetage.",
                   en: "Once cut, the stem is deburred with a file, so the crown screws on without damaging its thread." } },
      { src: "images/atelier-009.jpg", portrait: true,
        legende: { fr: "Coupée et ébavurée, la tige est prête à être vissée dans la couronne, dont on aperçoit l’intérieur fileté. On distingue aussi le frein-filet : il solidarise la tige et la couronne pour qu’elles ne se desserrent pas, tout en permettant de les démonter plus tard si besoin.",
                   en: "Cut and deburred, the stem is ready to be screwed into the crown, whose threaded inside can be seen. The threadlocker is visible too: it secures the stem to the crown so they don’t work loose, while still allowing them to be taken apart later if needed." } },
      { src: "images/atelier-012.jpg",
        legende: { fr: "Le moment de vérité : la tige ajustée et sa couronne remises en place dans le mouvement emboîté. Reste à vérifier que la couronne vient bien en appui et que les crans sont nets.",
                   en: "The moment of truth: the fitted stem and its crown back in the cased movement. All that remains is to check that the crown sits flush and the clicks are crisp." } },
    ]
  },

  {
    date: "2026-11",
    titre: { fr: "Mon établi", en: "My workbench" },
    texte: {
      fr: "Les outils avec lesquels je travaille aujourd’hui. Leur rôle est expliqué dans la page <a href=\"fabrication.html#outils\">Comment naît une montre</a>.",
      en: "The tools I work with today. What each one does is explained on the <a href=\"making.html#outils\">How a watch is born</a> page."
    },
    photos: [
      { src: "images/atelier-008.jpg", portrait: true,
        legende: { fr: "Le coffret d’outils (brucelles, tournevis, pose-aiguilles, clé de fond, loupe ×3, poire soufflante), deux presses, des supports de mouvement, une boule pour dévisser les fonds, une boîte à pièces sous cloche, une lime, un pied à coulisse, des tournevis d’horloger, deux pinces coupantes, le coussin et la brucelle, sur le tapis d’établi.",
                   en: "The tool case (tweezers, screwdrivers, hand setter, case back wrench, ×3 loupe, air blower), two presses, movement holders, a ball for unscrewing case backs, a domed parts box, a file, a caliper, watchmaker’s screwdrivers, two cutters, the cushion and the tweezers, on the bench mat." } },
    ]
  },

];
