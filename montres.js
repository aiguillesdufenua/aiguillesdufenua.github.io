/*
  ============================================================
  MES MONTRES – le seul fichier à modifier pour ajouter une montre
  ============================================================

  Pour ajouter une montre :
  1. Copiez un bloc { ... } ci-dessous (de l’accolade ouvrante à
     l’accolade fermante suivie d’une virgule).
  2. Collez-le à la fin de la liste, avant le crochet final ].
  3. Changez le numéro et les textes.
  4. Déposez les photos dans le dossier « images » du dépôt.

  Règles simples :
  - Un texte identique en français et en anglais s’écrit une seule
    fois :  mouvement: "Miyota 8215"
  - Un texte différent selon la langue s’écrit ainsi :
      modele: { fr: "Lagon", en: "Lagoon" }
  - La date s’écrit "AAAA-MM", par exemple "2026-03" pour mars 2026.
  - Pour séparer deux paragraphes, écrivez \n\n dans le texte.
  - Laissez  photos: []  tant que vous n’avez pas de photo :
    le site affichera « Photo à venir ».
  - La liste  lexique: [...]  relie la montre aux fiches du lexique
    (identifiants listés dans lexique.js et MODE-EMPLOI.md), par exemple :
      lexique: ["automatique", "verre-saphir", "plongee"],

*/

const MONTRES = [

    {
    numero: 0,
    date: "2026-09",
    modele: { fr: "DIY Watch Club DWC-D02", en: "DIY Watch Club DWC-D02" },
    mouvement: { fr: "Seiko NH70A", en: "Seiko NH70A" },
    lexique: ["automatique", "verre-saphir", "plongee"],
    photos: [
      { src: "images/montre-000-1.jpg", alt: { fr: "La montre vue de face", en: "The watch, front view" } },
      // { src: "images/montre-001-2.jpg", alt: { fr: "Le dos de la montre", en: "The back of the watch" } },
    ],
    composants: [
      { nom: { fr: "Boîtier", en: "Case" },      valeur: { fr: "Acier, 40 mm", en: "Steel, 40 mm" } },
      { nom: { fr: "Cadran", en: "Dial" },       valeur: { fr: "Transparent", en: "Transparent" } },
      { nom: { fr: "Aiguilles", en: "Hands" },   valeur: { fr: "Argent", en: "Silver" } },
      { nom: { fr: "Bracelet", en: "Strap" },    valeur: { fr: "Acier", en: "Stainless Steel" } },
    ],
    histoire: {
      fr: "Ma toute première montre. Je voulais une pièce intéressante pour mon premier assemblage mais aussi qualitative.\n\nTout est parti de l’idée de créer moi-même mes montres et d'apprendre progressivement, c'est donc mon modèle 0.",
      en: "My first watch. I wanted an interesting piece for my first watchmaking experience but I wanted quality parts.\n\nEverything has started from the idea to create and build my watches myself, learning progressively and continuously. That's my model 0."
    },
    appris: {
      fr: "Découvertes des étapes d'assemblage, des outils et des techniques de pose des aiguilles.",
      en: "Watchmaking steps discovery, learning of tools and hands assembly."
    }
  },
  {
    numero: 1,
    date: "2026-10",
    modele: { fr: "Miti Nui", en: "Miti Nui" },
    mouvement: { fr: "Seiko NH35A", en: "Seiko NH35A" },
    lexique: ["automatique", "verre-saphir", "plongee"],
    photos: [
      { src: "images/montre-001-1.jpg", alt: { fr: "La montre vue de face dans son élement océan.", en: "The watch, front view." } },
      { src: "images/montre-001-2.jpg", alt: { fr: "La montre dans l'élément du Fenua.", en: "The watch, front view in Fenua nature." } },
      { src: "images/montre-001-3.jpg", alt: { fr: "Le dos de la montre.", en: "The watch, back view." } },
    ],
    composants: [
      { nom: { fr: "Boîtier", en: "Case" },      valeur: { fr: "Acier, 40 mm", en: "Steel, 40 mm" } },
      { nom: { fr: "Cadran", en: "Dial" },       valeur: { fr: "Bleu texturé océan", en: "Blue ocean textured" } },
      { nom: { fr: "Aiguilles", en: "Hands" },   valeur: { fr: "Argentées", en: "Silver" } },
      { nom: { fr: "Bracelet", en: "Strap" },    valeur: { fr: "Acier", en: "Stainless Steel" } },
    ],
    histoire: {
      fr: "La première montre pour laquelle j'ai choisi les composants, aiguilles et cadran.\n\nPour rendre hommage à l'immensité de l'océan, ses trésors et ses couleurs. Miti Nui signifie grande mer en tahitien.",
      en: "The very first watch for which I have chosen all components, hands and dial.\n\nTribute to the immensity of the ocean, its treasures and colors. Miti Nui means great sea in tahitian."
    },
    appris: {
      fr: "Choisir des composants compatibles entre eux et ajuster la longueur de tige de remontoir au boitier.",
      en: "Select compatible components and winding stem adjustement to fit watch case."
    }
  },
  {
    numero: 2,
    date: "2026-11 (à venir)",
    modele: { fr: "Herenui Mărō", en: "Herenui Mărō" },
    mouvement: { fr: "Seiko NH35A", en: "Seiko NH35A" },
    lexique: ["automatique", "verre-saphir", "plongee"],
    photos: [
      { src: "images/montre-003-1.jpg", alt: { fr: "La montre vue de face dans son élement.", en: "The watch, front view." } },
      { src: "images/montre-003-2.jpg", alt: { fr: "La montre avec sa soeur.", en: "The watch with her sister." } },
      { src: "images/montre-003-3.jpg", alt: { fr: "Le dos de la montre.", en: "The watch, back view." } },
    ],
    composants: [
      { nom: { fr: "Boîtier", en: "Case" },      valeur: { fr: "Acier, 40 mm", en: "Steel, 40 mm" } },
      { nom: { fr: "Cadran", en: "Dial" },       valeur: { fr: "Bleu marine", en: "Blue marine" } },
      { nom: { fr: "Aiguilles", en: "Hands" },   valeur: { fr: "Surprise", en: "Surprise" } },
      { nom: { fr: "Bracelet", en: "Strap" },    valeur: { fr: "Acier", en: "Stainless Steel" } },
    ],
    histoire: {
      fr: "Projet de montre de couple pour Noël 2026. Deux montres sur le thème du coucher de soleil sur lagon en Polynésie avec l'être cher.\n\nHerenui signifie grand amour en tahitien, Mărō signifie requin.",
      en: "Part of couple watch project for Christmas 2026. Two watches on the theme of lagoon sunset in Polynesia with the dear love.\n\nHerenui means big love in tahitian, Mărō means shark."
    },
    appris: {
      fr: "Concevoir un design sur un thème précis et que fabriquer deux montres en même temps n'est pas recommandé.",
      en: "Designing a watch on a specfic theme and the fact that making two watches simultaneously is not a good idea."
    }
  },
  {
    numero: 3,
    date: "2026-11 (à venir)",
    modele: { fr: "Hereiti Honu", en: "Hereiti Honu" },
    mouvement: { fr: "Seiko NH35A", en: "Seiko NH35A" },
    lexique: ["automatique", "verre-saphir", "dress"],
    photos: [
      { src: "images/montre-002-1.jpg", alt: { fr: "La montre vue de face dans son élement.", en: "The watch, front view." } },
      { src: "images/montre-002-2.jpg", alt: { fr: "La montre avec sa soeur.", en: "The watch with her sister." } },
      { src: "images/montre-002-3.jpg", alt: { fr: "Le dos de la montre.", en: "The watch, back view." } },
    ],
    composants: [
      { nom: { fr: "Boîtier", en: "Case" },      valeur: { fr: "Acier, 36 mm", en: "Steel, 36 mm" } },
      { nom: { fr: "Cadran", en: "Dial" },       valeur: { fr: "Bleu marine", en: "Navy blue" } },
      { nom: { fr: "Aiguilles", en: "Hands" },   valeur: { fr: "Surprise", en: "Surprise" } },
      { nom: { fr: "Bracelet", en: "Strap" },    valeur: { fr: "Acier", en: "Stainless Steel" } },
    ],
    histoire: {
      fr: "Projet de montre de couple pour Noël 2026. Deux montres sur le thème du coucher de soleil sur lagon en Polynésie avec l'être cher.\n\nHereiti signifie petit amour en tahitien, Honu signifie tortue.",
      en: "Part of couple watch project for Christmas 2026. Two watches on the theme of lagoon sunset in Polynesia with the dear love.\n\nHereiti means little love in tahitian, Honu means turtle."
    },
    appris: {
      fr: "Concevoir un design sur un thème précis et que fabriquer deux montres en même temps n'est pas recommandé.",
      en: "Designing a watch on a specfic theme and the fact that making two watches simultaneously is not a good idea."
    }
  },
  {
    numero: 4,
    date: "2026-12 (à venir)",
    modele: { fr: "Tehani no te mou’a", en: "Tehani no te mou’a" },
    mouvement: { fr: "Seiko NH35A", en: "Seiko NH35A" },
    lexique: ["automatique", "verre-saphir", "dress"],
    photos: [
      //{ src: "images/montre-001-1.jpg", alt: { fr: "La montre vue de face dans son élement océan.", en: "The watch, front view." } },
      //{ src: "images/montre-001-2.jpg", alt: { fr: "La montre dans l'élément du Fenua.", en: "The watch, front view in Fenua nature." } },
      //{ src: "images/montre-001-3.jpg", alt: { fr: "Le dos de la montre.", en: "The watch, back view." } },
    ],
    composants: [
      { nom: { fr: "Boîtier", en: "Case" },      valeur: { fr: "Acier, 36 mm", en: "Steel, 36 mm" } },
      { nom: { fr: "Cadran", en: "Dial" },       valeur: { fr: "Bleu", en: "Blue" } },
      { nom: { fr: "Aiguilles", en: "Hands" },   valeur: { fr: "Surprise", en: "Surprise" } },
      { nom: { fr: "Bracelet", en: "Strap" },    valeur: { fr: "Acier", en: "Stainless Steel" } },
    ],
    histoire: {
      fr: "A venir, projet.\n\nTehani no te mou’a signifie la bien-aimée de la montagne en tahitien.",
      en: "In progress, project.\n\nTehani no te mou’a means the love from the mountain in tahitian."
    },
    appris: {
      fr: "Le mouvement initialement prévu est arrivé cassé au niveau de l'axe de l'aiguille des secondes. Toujours vérifier le matériel. Aussi j'ai du faire par deux fois la pose des aiguilles pour régler finement le changement de date.",
      en: "The expected movement has been shipped broken on the second hands axis. Always check parts. I had to set the hands twice in order to finely tune the date change function."
    }
  },
  {
    numero: 5,
    date: "2026-12 (à venir)",
    modele: { fr: "Poe Iti", en: "Poe Iti" },
    mouvement: { fr: "Seiko NH35A", en: "Seiko NH35A" },
    lexique: ["automatique", "verre-saphir", "dress"],
    photos: [
      //{ src: "images/montre-001-1.jpg", alt: { fr: "La montre vue de face dans son élement océan.", en: "The watch, front view." } },
      //{ src: "images/montre-001-2.jpg", alt: { fr: "La montre dans l'élément du Fenua.", en: "The watch, front view in Fenua nature." } },
      //{ src: "images/montre-001-3.jpg", alt: { fr: "Le dos de la montre.", en: "The watch, back view." } },
    ],
    composants: [
      { nom: { fr: "Boîtier", en: "Case" },      valeur: { fr: "Acier, 36 mm", en: "Steel, 36 mm" } },
      { nom: { fr: "Cadran", en: "Dial" },       valeur: { fr: "Blanc", en: "White" } },
      { nom: { fr: "Aiguilles", en: "Hands" },   valeur: { fr: "Surprise", en: "Surprise" } },
      { nom: { fr: "Bracelet", en: "Strap" },    valeur: { fr: "Acier", en: "Stainless Steel" } },
    ],
    histoire: {
      fr: "A venir, projet.\n\nPoe Iti signifie petite perle en tahitien.",
      en: "In progress, project.\n\nPoe Iti means little pearl in tahitian."
    },
    appris: {
      fr: "Gérer les aiguilles avec un cadran qui a des index en relief.",
      en: "Manage hand with dial with large indexes."
    }
  },



  
];
