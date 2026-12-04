import type { CityLocal } from "./types";

/**
 * Contenu propre aux pages des villes historiques. Chaque page a son article,
 * ses situations et son ordre de sections : les pages ne doivent pas se ressembler.
 * Aucune promesse de délai ni de prix : uniquement des repères d'accès et d'organisation.
 */
export const cityLocal: Record<string, CityLocal> = {
  marseille: {
    variant: 1,
    guide: {
      title: "Faire enlever une épave dans une grande ville : ce qui change à Marseille",
      paragraphs: [
        "Dans une ville de seize arrondissements, deux véhicules hors d'usage ne posent presque jamais le même problème. Une voiture garée dans une rue du centre, une autre au deuxième sous-sol d'une résidence des quartiers sud, une troisième sur un terrain des quartiers nord : le matériel, le temps de chargement et les personnes à prévenir changent à chaque fois.",
        "C'est pour cela que le formulaire marseillais demande l'arrondissement et le type d'accès avant tout le reste. Le code postal suffit pour préparer l'itinéraire ; l'adresse précise n'est demandée qu'au moment de fixer le rendez-vous. Si le véhicule se trouve dans un parking collectif, prévenez le syndic ou le gardien : un badge ou une clé de portail oubliés suffisent à faire échouer un déplacement.",
        "Enfin, distinguez bien votre situation d'une procédure publique : un véhicule ayant reçu un avis de mise en fourrière ne relève plus d'un simple enlèvement privé. Dites-le dès la demande, l'équipe vous indiquera ce qui reste possible.",
      ],
    },
    situations: {
      title: "Trois cas que l'on rencontre souvent à Marseille",
      items: [
        {
          title: "La voiture au sous-sol de la résidence",
          text: "Hauteur sous plafond, rampe en courbe, niveau du véhicule : ces trois informations décident du matériel. Une photo de l'entrée du parking évite un déplacement pour rien.",
        },
        {
          title: "Le véhicule stationné depuis des mois dans la rue",
          text: "Précisez s'il gêne, s'il a reçu un avis des autorités et si les roues tournent encore. S'il a été déplacé par la fourrière, la démarche n'est plus la même.",
        },
        {
          title: "La voiture d'un parent qui a quitté son logement",
          text: "Héritage, déménagement en maison de retraite : indiquez qui détient la carte grise et qui peut signer. Précisez-le dans votre demande.",
        },
      ],
    },
    nearby: ["Allauch", "Plan-de-Cuques", "La Penne-sur-Huveaune", "Aubagne", "Cassis"],
    // Formulaire en 2e position. Aucune condition commerciale non validée (délais,
    // frais, rachat, gestion des documents, centre partenaire) dans ces sections.
    order: [
      "extra:gratuite",
      "form",
      "extra:etat",
      "extra:casse",
      "access",
      "situations",
      "extra:documents",
      "extra:centre-vhu",
      "guide",
      "faq",
    ],
    hideFormAside: true,
    extraSections: [
      {
        id: "gratuite",
        eyebrow: "Gratuité",
        title: "Enlèvement gratuit à Marseille : ce qui relève de qui",
        paragraphs: [
          "**La remise à un centre VHU** relève de la réglementation : la remise d'un véhicule hors d'usage complet à un centre VHU agréé est gratuite pour son détenteur.",
          "**L'enlèvement chez vous** est une prestation distincte. Sa faisabilité et ses conditions dépendent de l'état du véhicule et de son accès : elles vous sont confirmées avant tout déplacement.",
        ],
        links: [
          {
            label: "Pourquoi « enlèvement gratuit » mérite une explication",
            guide: "enlevement-epave-gratuit-paca",
            anchor: "pourquoi-enlevement-gratuit-merite-une-explication",
          },
        ],
        formCta: "Faire ma demande",
      },
      {
        id: "etat",
        eyebrow: "Votre véhicule",
        title: "Voiture en panne, accidentée ou hors d'usage",
        blocks: [
          {
            title: "Elle ne démarre plus",
            paragraphs: [
              "Une panne ne retire aucune pièce : tant que le moteur, le pot catalytique et la batterie sont présents, le véhicule reste complet.",
              "Précisez dans le formulaire si les roues tournent, si le frein à main est bloqué ou si les pneus sont à plat.",
            ],
          },
          {
            title: "Elle est accidentée",
            paragraphs: [
              "Signalez l'accident dans votre demande, avec des photos du véhicule.",
              "Si le véhicule fait l'objet d'un gage ou d'une opposition, consultez les [démarches officielles sur Service-Public](https://www.service-public.fr/particuliers/vosdroits/F34107) avant la remise.",
            ],
          },
          {
            title: "Elle est immobilisée depuis longtemps",
            paragraphs: [
              "Rue, terrain, parking : précisez où elle se trouve et si les roues tournent encore.",
              "Si elle a reçu un avis de mise en fourrière, signalez-le dès la demande : une procédure engagée par les autorités ne se règle pas par un simple enlèvement privé.",
            ],
          },
        ],
        links: [
          {
            label: "Véhicule complet : une panne n'est pas une pièce manquante",
            guide: "enlevement-epave-gratuit-paca",
            anchor: "vehicule-complet-une-panne-n-est-pas-une-piece-manquante",
          },
        ],
      },
      {
        // Audit Search Console du 03/12/2026 : « casse auto Marseille » et « casse
        // Marseille » sont les recherches marseillaises les plus proches de la 1re page.
        id: "casse",
        eyebrow: "Casse auto à Marseille",
        title: "Vous cherchez une casse auto à Marseille ?",
        paragraphs: [
          "Pour se débarrasser d'une voiture hors d'usage, on cherche souvent « une casse ». Le bon interlocuteur est un **centre VHU agréé** : c'est la casse habilitée à dépolluer et détruire le véhicule, et à délivrer le **certificat de destruction**.",
          "EcocarVHU ne tient pas de casse : le véhicule est enlevé là où il se trouve à Marseille, puis remis à un centre VHU agréé. Vous n'avez pas à l'y conduire ni à organiser son remorquage.",
          "L'enlèvement est gratuit pour un véhicule complet et accessible dans des conditions normales ; dans les autres cas, les conditions vous sont confirmées avant tout déplacement.",
          "Votre voiture garde de la valeur (réparable, peu kilométrée) ? Une [étude de rachat](/rachat-vehicule) peut être plus adaptée qu'une destruction.",
        ],
        formCta: "Faire enlever mon véhicule",
      },
      {
        id: "documents",
        eyebrow: "Documents",
        title: "Documents à préparer et situations particulières",
        blocks: [
          {
            title: "Les documents habituels",
            list: [
              "**La carte grise**, barrée avec la mention « Vendu le … pour destruction » ou « Cédé le … pour destruction », datée et signée par tous les titulaires.",
              "**La déclaration de cession (cerfa 15776)**, dont l'exemplaire n° 2 est remis au centre VHU.",
              "**Un certificat de situation administrative** de moins de 15 jours, qui s'obtient gratuitement en ligne.",
            ],
          },
          {
            title: "Si un document manque ou si la situation est particulière",
            list: [
              "**Carte grise perdue** : une déclaration de perte, avec le certificat de situation administrative.",
              "**Carte grise volée** : le récépissé de déclaration de vol, avec le certificat de situation administrative.",
              "**Gage ou opposition** : suivez les [démarches officielles sur Service-Public](https://www.service-public.fr/particuliers/vosdroits/F34107).",
              "**Vous n'êtes pas le titulaire** (héritage, véhicule d'un proche) : indiquez-le dans votre demande.",
            ],
          },
        ],
        links: [
          {
            label: "Les trois documents à préparer",
            guide: "documents-enlevement-epave-paca",
            anchor: "les-trois-documents-a-preparer-pour-la-remise",
          },
          {
            label: "Sans carte grise",
            guide: "documents-enlevement-epave-paca",
            anchor: "sans-carte-grise-preciser-pourquoi-elle-manque",
          },
          {
            label: "Succession, mandat, leasing",
            guide: "documents-enlevement-epave-paca",
            anchor: "succession-mandat-leasing-les-cas-a-signaler",
          },
        ],
        sources: "Source officielle : [Service-Public, véhicule à détruire (F1468)](https://www.service-public.fr/particuliers/vosdroits/F1468).",
      },
      {
        id: "centre-vhu",
        eyebrow: "Après l'enlèvement",
        title: "Après l'enlèvement : le rôle du centre VHU",
        paragraphs: [
          "Un véhicule hors d'usage doit être remis à un centre VHU agréé. Seul ce centre peut le dépolluer, le démonter et délivrer le **certificat de destruction**.",
          "Conservez la déclaration de cession et le certificat de destruction : ce sont vos justificatifs.",
        ],
        links: [
          {
            label: "Après l'enlèvement : qui prend en charge la destruction ?",
            guide: "enlevement-epave-gratuit-paca",
            anchor: "apres-l-enlevement-qui-prend-en-charge-la-destruction",
          },
        ],
        sources: "Sources officielles : [ministère de la Transition écologique, VHU](https://www.ecologie.gouv.fr/politiques-publiques/vehicules-hors-dusage-vhu) · [Service-Public (F1468)](https://www.service-public.fr/particuliers/vosdroits/F1468).",
      },
    ],
  },

  aubagne: {
    variant: 2,
    guide: {
      title: "Entre zones d'activités et maisons avec terrain : préparer l'enlèvement à Aubagne",
      paragraphs: [
        "Aubagne mêle un centre ancien, des quartiers résidentiels en maisons individuelles et de grandes zones d'activités. Chacun de ces lieux impose sa propre logistique : un portail étroit dans un quartier pavillonnaire, des horaires d'ouverture dans une zone d'activités, une circulation dense aux heures de pointe.",
        "Pour un garage ou une entreprise installés en zone d'activités, la question pratique est souvent celle du créneau : précisez les jours et heures où le site est ouvert et où quelqu'un peut remettre les clés. Pour un particulier, c'est plutôt l'état du terrain qui compte : sol meuble, pente, végétation qui gêne l'approche.",
        "Si plusieurs véhicules sont concernés sur un même site, décrivez-les dans une seule demande. Les professionnels qui ont régulièrement des véhicules à faire enlever peuvent aussi passer par le formulaire dédié aux professionnels.",
      ],
    },
    situations: {
      title: "Ce que l'on nous décrit le plus souvent à Aubagne",
      items: [
        {
          title: "Une voiture au fond d'un terrain",
          text: "Largeur du portail, nature du sol, distance jusqu'à la route : ces éléments disent comment le véhicule pourra être approché.",
        },
        {
          title: "Un véhicule laissé dans un atelier",
          text: "Véhicule abandonné par un client ou épave après expertise : le titulaire de la carte grise reste la personne qui cède, sauf procédure particulière.",
        },
        {
          title: "Plusieurs véhicules sur le même site",
          text: "Listez-les dans une seule demande avec leur état respectif.",
        },
      ],
    },
    nearby: ["Gémenos", "La Penne-sur-Huveaune", "Carnoux-en-Provence", "Roquefort-la-Bédoule", "Auriol"],
    // Formulaire en 2e position. Aucune condition commerciale non validée.
    order: [
      "extra:aubagne-gratuite",
      "form",
      "extra:aubagne-non-roulant",
      "situations",
      "access",
      "extra:aubagne-documents",
      "guide",
      "faq",
    ],
    hideFormAside: true,
    extraSections: [
      {
        id: "aubagne-gratuite",
        eyebrow: "Gratuité",
        title: "Enlèvement d'épave gratuit à Aubagne : la règle et la prestation",
        paragraphs: [
          "Remettre un véhicule hors d'usage complet à un centre VHU agréé ne coûte rien : **c'est la règle**, fixée par la réglementation.",
          "Venir le chercher dans une cour, au fond d'un terrain ou dans une zone d'activités est **une prestation à part**. Selon l'accès et l'état du véhicule, ses conditions vous sont confirmées avant tout déplacement. Le déroulement complet est décrit sur la page [enlèvement d'épave](/enlevement-epave).",
        ],
        links: [
          {
            label: "Ce que recouvre un enlèvement gratuit",
            guide: "enlevement-epave-gratuit-paca",
            anchor: "pourquoi-enlevement-gratuit-merite-une-explication",
          },
        ],
        formCta: "Remplir le formulaire",
      },
      {
        id: "aubagne-non-roulant",
        eyebrow: "Véhicule non roulant",
        title: "Non roulant, en panne ou accidenté : ce qu'il faut signaler",
        blocks: [
          {
            title: "Il ne roule plus",
            paragraphs: [
              "Panne moteur, batterie morte, contrôle technique refusé : le véhicule reste complet tant que moteur, pot catalytique et batterie sont présents.",
              "Signalez une roue manquante, un frein à main grippé ou des pneus à plat : ces détails changent la manière de le charger.",
            ],
          },
          {
            title: "Il a été accidenté",
            paragraphs: [
              "Ajoutez des photos des dégâts et indiquez où se trouve le véhicule : chez vous, dans un garage, sur un parking.",
              "Gage ou opposition sur le véhicule : reportez-vous aux [démarches officielles sur Service-Public](https://www.service-public.fr/particuliers/vosdroits/F34107) avant la cession.",
            ],
          },
        ],
        links: [
          {
            label: "Une panne n'est pas une pièce manquante",
            guide: "enlevement-epave-gratuit-paca",
            anchor: "vehicule-complet-une-panne-n-est-pas-une-piece-manquante",
          },
        ],
      },
      {
        id: "aubagne-documents",
        eyebrow: "Documents",
        title: "Documents : qui signe, et avec quels papiers",
        paragraphs: [
          "C'est le **titulaire de la carte grise** qui cède le véhicule, même lorsqu'il se trouve sur un terrain qui ne lui appartient pas ou dans l'atelier d'un garage.",
        ],
        blocks: [
          {
            title: "À préparer pour la remise",
            list: [
              "La carte grise barrée « Vendu le … pour destruction » (ou « Cédé le … »), datée et signée par tous les titulaires.",
              "La déclaration de cession (cerfa 15776), dont l'exemplaire n° 2 est destiné au centre VHU.",
              "Un certificat de situation administrative de moins de 15 jours, à demander gratuitement en ligne.",
            ],
          },
          {
            title: "Carte grise absente, et après la remise",
            paragraphs: [
              "Perdue : prévoyez une déclaration de perte. Volée : le récépissé de déclaration de vol.",
              "Une fois remis au centre VHU agréé, le véhicule est dépollué et démonté ; le centre délivre un **certificat de destruction**, à conserver avec la déclaration de cession.",
            ],
          },
        ],
        links: [
          {
            label: "Les trois documents à préparer",
            guide: "documents-enlevement-epave-paca",
            anchor: "les-trois-documents-a-preparer-pour-la-remise",
          },
          {
            label: "Sans carte grise",
            guide: "documents-enlevement-epave-paca",
            anchor: "sans-carte-grise-preciser-pourquoi-elle-manque",
          },
        ],
        sources: "Sources officielles : [Service-Public (F1468)](https://www.service-public.fr/particuliers/vosdroits/F1468) · [ministère de la Transition écologique, VHU](https://www.ecologie.gouv.fr/politiques-publiques/vehicules-hors-dusage-vhu).",
      },
    ],
  },

  "la-ciotat": {
    variant: 3,
    guide: {
      title: "Véhicules immobilisés et propriétaires absents : le cas fréquent de La Ciotat",
      paragraphs: [
        "Ville du littoral où beaucoup de logements sont occupés une partie de l'année seulement, La Ciotat voit souvent des véhicules immobilisés de longue date : voiture d'une résidence secondaire, véhicule d'un parent, voiture qui n'a pas passé le contrôle technique et n'a plus bougé.",
        "Dans ces cas, deux sujets demandent d'être réglés avant de fixer une date. Le premier est l'état réel du véhicule après des mois sans rouler : pneus à plat, freins grippés, batterie vide. Le second est la présence d'une personne sur place, avec les clés et les documents. Si ce n'est pas vous, indiquez qui pourra être présent.",
        "Les parkings de résidence avec barrière ou badge sont nombreux sur la commune : précisez comment y entrer. Une photo du véhicule prise de chaque côté permet souvent de répondre sans visite préalable.",
      ],
    },
    situations: {
      title: "Situations typiques sur la commune",
      items: [
        {
          title: "La voiture de la résidence secondaire",
          text: "Vous n'êtes pas sur place toute l'année ? Indiquez vos périodes de présence ou la personne qui peut remettre les clés.",
        },
        {
          title: "Le véhicule qui n'a pas roulé depuis des années",
          text: "Pneus, freins et roues bloquées changent le chargement. Une photo de chaque côté suffit souvent pour le préparer.",
        },
        {
          title: "Le parking fermé par barrière",
          text: "Badge, télécommande, gardien : précisez qui ouvre et à quelles heures pour que le rendez-vous proposé soit réaliste.",
        },
      ],
    },
    nearby: ["Ceyreste", "Saint-Cyr-sur-Mer", "Cassis", "Roquefort-la-Bédoule"],
  },

  cassis: {
    variant: 1,
    guide: {
      title: "Rues étroites, pentes et voies privées : organiser un enlèvement à Cassis",
      paragraphs: [
        "Cassis est une petite commune entourée de collines, avec un centre aux rues étroites et de nombreux lotissements desservis par des voies privées. Le camion plateau qui vient chercher un véhicule a besoin d'espace pour manœuvrer et charger : c'est la donnée qui conditionne tout le reste.",
        "Avant le rendez-vous, l'équipe cherche donc à savoir si le véhicule est accessible directement depuis la voie publique, s'il faut ouvrir un portail ou un lotissement fermé, et si la rue est en pente. Une photo de la rue prise depuis le véhicule répond souvent à ces trois questions d'un coup.",
        "Comme le déplacement depuis les autres secteurs prend du temps, donner plusieurs disponibilités sur la semaine aide à proposer plus vite une date réaliste, éventuellement groupée avec d'autres demandes voisines.",
      ],
    },
    situations: {
      title: "Les points à vérifier à Cassis",
      items: [
        {
          title: "Un lotissement fermé",
          text: "Qui ouvre le portail, et à quelles heures ? Sans réponse, le rendez-vous ne peut pas être confirmé.",
        },
        {
          title: "Une rue en pente ou très étroite",
          text: "Une photo de la rue suffit : elle montre si le plateau peut se placer à côté du véhicule.",
        },
        {
          title: "Un véhicule sans roues ou incomplet",
          text: "La gratuité vise les véhicules complets. Un véhicule désossé est étudié au cas par cas, conditions annoncées avant le rendez-vous.",
        },
      ],
    },
    nearby: ["Carnoux-en-Provence", "Roquefort-la-Bédoule", "La Ciotat", "Marseille"],
  },

  nice: {
    variant: 2,
    guide: {
      title: "Une organisation à part pour les Alpes-Maritimes",
      paragraphs: [
        "Nice est éloignée des communes des Bouches-du-Rhône où se concentre l'essentiel des demandes. Chaque enlèvement y est donc organisé spécifiquement : le jour d'intervention, le trajet et le centre de destination sont confirmés pour votre dossier, pas annoncés à l'avance de façon générale.",
        "La ville compte de nombreux immeubles avec parkings souterrains, parfois sur plusieurs niveaux et avec des rampes en courbe. Le niveau, la hauteur maximale affichée à l'entrée et l'état des roues sont les trois informations à donner en priorité.",
        "Ville très touristique, Nice voit aussi passer des véhicules immatriculés à l'étranger. Leur prise en charge suit d'autres règles : signalez le pays d'immatriculation dès la demande pour éviter toute mauvaise surprise.",
      ],
    },
    situations: {
      title: "Trois situations propres au secteur niçois",
      items: [
        {
          title: "Un parking sur plusieurs niveaux",
          text: "Indiquez le niveau, la hauteur maximale et si la rampe est droite ou en courbe : un véhicule qui ne roule plus ne se sort pas de la même façon.",
        },
        {
          title: "Un véhicule immatriculé à l'étranger",
          text: "Les formalités ne sont pas celles d'une carte grise française. Aucune intervention n'est proposée avant vérification de la procédure.",
        },
        {
          title: "Une commune voisine de Nice",
          text: "Donnez la commune et le code postal exacts : la faisabilité est vérifiée commune par commune dans les Alpes-Maritimes.",
        },
      ],
    },
    nearby: [],
    // Audit Search Console du 03/12/2026 : forte demande « épaviste Nice / 06 »,
    // « enlèvement VHU Nice », « destruction voiture Nice ». Formulaire en 2e position.
    // Aucune condition commerciale non validée (délai, prix, jours d'intervention).
    order: [
      "extra:nice-gratuite",
      "form",
      "extra:nice-etat",
      "access",
      "situations",
      "extra:nice-destruction",
      "extra:nice-documents",
      "guide",
      "faq",
    ],
    hideFormAside: true,
    extraSections: [
      {
        id: "nice-gratuite",
        eyebrow: "Épaviste à Nice et dans le 06",
        title: "Enlèvement d'épave à Nice : ce qui est gratuit, ce qui se confirme",
        paragraphs: [
          "**La remise au centre VHU** : un véhicule hors d'usage complet remis à un centre VHU agréé ne coûte rien à son détenteur. C'est la règle, à Nice comme ailleurs.",
          "**L'enlèvement chez vous** : venir chercher le véhicule dans une rue, une résidence ou un parking des Alpes-Maritimes est une prestation à part. Elle est gratuite pour un véhicule complet et accessible dans des conditions normales ; pour le reste, les conditions vous sont confirmées avant tout déplacement.",
        ],
        links: [
          {
            label: "Pourquoi « enlèvement gratuit » mérite une explication",
            guide: "enlevement-epave-gratuit-paca",
            anchor: "pourquoi-enlevement-gratuit-merite-une-explication",
          },
        ],
        formCta: "Faire ma demande",
      },
      {
        id: "nice-etat",
        eyebrow: "Votre véhicule",
        title: "Véhicule accidenté, en panne ou hors d'usage à Nice",
        blocks: [
          {
            title: "Après un accident",
            paragraphs: [
              "Envoyez des photos sous plusieurs angles, en montrant les parties endommagées, et dites si une expertise a eu lieu.",
              "Si le véhicule fait l'objet d'un gage ou d'une opposition, consultez les [démarches officielles sur Service-Public](https://www.service-public.fr/particuliers/vosdroits/F34107) avant la remise.",
            ],
          },
          {
            title: "Moteur HS, batterie morte",
            paragraphs: [
              "Une panne ne retire aucune pièce : tant que le moteur, le pot catalytique et la batterie sont en place, le véhicule reste complet.",
              "Précisez si les roues tournent et si la direction est bloquée.",
            ],
          },
          {
            title: "Plus utilisé depuis longtemps",
            paragraphs: [
              "Garage, parking de résidence ou rue : indiquez où il se trouve, s'il a les pneus à plat, et s'il a reçu un avis des autorités.",
            ],
          },
        ],
        links: [
          {
            label: "Véhicule complet : une panne n'est pas une pièce manquante",
            guide: "enlevement-epave-gratuit-paca",
            anchor: "vehicule-complet-une-panne-n-est-pas-une-piece-manquante",
          },
        ],
      },
      {
        id: "nice-destruction",
        eyebrow: "Destruction",
        title: "Destruction de voiture à Nice : qui fait quoi",
        paragraphs: [
          "Un véhicule hors d'usage (VHU) doit finir dans un **centre VHU agréé**. C'est ce centre, et lui seul, qui dépollue le véhicule, le démonte et délivre le **certificat de destruction**.",
          "EcocarVHU s'occupe de l'enlèvement et remet le véhicule à un centre VHU agréé. Gardez la déclaration de cession et le certificat de destruction : ce sont les justificatifs qui prouvent que le véhicule ne vous appartient plus.",
        ],
        links: [
          {
            label: "Après l'enlèvement : qui prend en charge la destruction ?",
            guide: "enlevement-epave-gratuit-paca",
            anchor: "apres-l-enlevement-qui-prend-en-charge-la-destruction",
          },
        ],
        sources: "Sources officielles : [ministère de la Transition écologique, VHU](https://www.ecologie.gouv.fr/politiques-publiques/vehicules-hors-dusage-vhu) · [Service-Public (F1468)](https://www.service-public.fr/particuliers/vosdroits/F1468).",
      },
      {
        id: "nice-documents",
        eyebrow: "Documents",
        title: "Les papiers à préparer avant le rendez-vous",
        blocks: [
          {
            title: "Dans la plupart des cas",
            list: [
              "La **carte grise**, barrée avec la mention « Vendu le … pour destruction » (ou « Cédé le … »), datée et signée par chaque titulaire.",
              "La **déclaration de cession (cerfa 15776)** : l'exemplaire n° 2 est remis au centre VHU.",
              "Un **certificat de situation administrative** de moins de 15 jours, gratuit en ligne.",
            ],
          },
          {
            title: "Les cas à signaler dans la demande",
            list: [
              "**Carte grise perdue ou volée** : déclaration de perte, ou récépissé de déclaration de vol.",
              "**Immatriculation étrangère** : précisez le pays, les formalités sont différentes.",
              "**Véhicule d'un proche** (succession, personne âgée) : dites qui détient les papiers et qui peut signer.",
            ],
          },
        ],
        links: [
          {
            label: "Les trois documents à préparer",
            guide: "documents-enlevement-epave-paca",
            anchor: "les-trois-documents-a-preparer-pour-la-remise",
          },
          {
            label: "Sans carte grise",
            guide: "documents-enlevement-epave-paca",
            anchor: "sans-carte-grise-preciser-pourquoi-elle-manque",
          },
        ],
        sources: "Source officielle : [Service-Public, véhicule à détruire (F1468)](https://www.service-public.fr/particuliers/vosdroits/F1468).",
      },
    ],
  },
};
