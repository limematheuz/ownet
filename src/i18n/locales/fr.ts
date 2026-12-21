import { REAL_GOOGLE_REVIEWS } from "../google-reviews";
import type { Dictionary } from "../types";

export const fr: Dictionary = {
  locale: "fr",
  localeLabel: "Français",
  ogLocale: "fr_FR",
  seo: {
    title:
      "Entreprise de Nettoyage à L'Escala & Costa Brava | Ownet Services de Nettoyage",
    description:
      "Ownet : entreprise de nettoyage professionnel à L'Escala, Sant Martí d'Empúries, Torroella de Montgrí et Sant Pere Pescador. Nettoyage fin de chantier également à Roses, Empuriabrava, Castelló, Figueres et Girona.",
    keywords:
      "entreprise de nettoyage L'Escala, ménage location saisonnière L'Escala, nettoyage résidence secondaire Costa Brava, nettoyage fin de chantier Roses Empuriabrava Figueres Girona, nettoyage vitres L'Escala, Ownet",
  },
  intro: {
    tagline: "Un nettoyage irréprochable dès l'ouverture de la porte",
    location: "L'Escala · Alt Empordà · Costa Brava",
    skip: "Passer l'intro",
  },
  nav: {
    locationLabel: "Zone active",
    locationValue: "L'Escala & Costa Brava",
    services: "Services",
    beforeAfter: "Avant / Après",
    process: "Méthode",
    zones: "Secteurs",
    reviews: "Avis",
    faq: "FAQ",
    bookNow: "Réserver",
    callNow: "Appeler",
    adminLabel: "Admin",
    skipToContent: "Aller au contenu principal",
    languageMenuLabel: "Changer de langue",
  },
  dock: {
    home: "Accueil",
    services: "Services",
    beforeAfter: "Résultats",
    gallery: "Galerie",
    process: "Méthode",
    zones: "Secteurs",
    reviews: "Avis",
    faq: "FAQ",
    more: "Plus",
    book: "Réserver",
  },
  social: {
    instagramLabel: "Suivez-nous sur Instagram",
    googleMapsCta: "Voir sur Google Maps",
    addReviewPrompt:
      "Vous connaissez déjà notre travail ? Ajoutez votre avis depuis le site",
  },
  hero: {
    eyebrow: "Entreprise de nettoyage à L'Escala, Alt Empordà & Costa Brava",
    locationChipLabel: "Siège à Carrer de Naintré, L'Escala",
    headlinePart1: "De quel service de",
    headlineAccent: "nettoyage",
    headlinePart2: "votre bien a-t-il besoin ?",
    subtitle:
      "Locations saisonnières, maisons, bureaux, vitres et fins de chantier. Rotations touristiques à L'Escala, Sant Martí d'Empúries, Torroella de Montgrí et Sant Pere Pescador. Fin de chantier aussi à Roses, Empuriabrava, Castelló, Figueres et Girona.",
    primaryCta: "Réserver ou demander un devis",
    secondaryCta: "Voir l'Avant / Après",
    emailHint: "Visite préalable gratuite · Réponse en 24h",
    trustBadges: {
      ratingLabel: "5.0/5 avis sur Google",
      ecoLabel: "Matériel et produits inclus",
      responseLabel: "Réponse en 24h",
      localLabel: "Horaires 09:00 – 18:00",
    },
    quickBooker: {
      headerTitle: "Réservation rapide · Devis gratuit",
      headerStatus: "Lundi au Samedi · 09:00 – 18:00",
      selectServiceLabel: "1. Choisissez la prestation",
      frequencyLabel: "2. Fréquence",
      frequencies: [
        { id: "tourist", label: "Location saisonnière" },
        { id: "weekly", label: "Régulier" },
        { id: "once", label: "Ponctuel / Grand ménage" },
      ],
      townLabel: "3. Commune",
      hoursLabel: "Durée estimée",
      hoursUnit: "heures",
      ctaContinue: "Finaliser ma demande gratuite",
      instantReplyNote: "Réponse en 24h pour planifier la visite préalable",
      zoneRestrictionNote:
        "À Roses, Empuriabrava, Castelló, Figueres et Girona, nous intervenons uniquement pour le nettoyage Fin de Chantier. Rotations touristiques à L'Escala, Sant Martí, Torroella et Sant Pere Pescador.",
      onlyFinDeObraTag: "Fin de chantier uniquement",
    },
  },
  servicesSection: {
    eyebrow: "Nos prestations sur mesure",
    title: "Des solutions de propreté pour votre bien sur la Costa Brava",
    subtitle:
      "Survolez un service pour consulter notre protocole détaillé ou sélectionnez-le pour préremplir votre demande.",
    filters: {
      all: "Tous les services",
      turistico: "Locations & Vitres",
      hogar: "Maison & Fin de chantier",
      empresas: "Bureaux & Locaux",
    },
    previewTriggerLabel: "Voir le protocole inclus",
    previewHeading: "Prestations incluses",
    bookServiceCta: "Réserver ce service",
    viewDetailLabel: "Détails du service",
    items: [
      {
        id: "turisticos",
        badge: "Spécial Location Saisonnière",
        title: "Appartements Touristiques & Villas",
        shortDesc:
          "Rotation impeccable entre deux locataires : lits préparés, désinfection cuisine/salles d'eau et signalement au propriétaire en cas de dégât.",
        fullDesc:
          "Nous accompagnons les propriétaires et agences exclusivement à L'Escala, Sant Martí d'Empúries, Torroella de Montgrí et Sant Pere Pescador, pour des arrivées dès 17h00.",
        frequencyLabel: "À chaque rotation / Saison",
        idealFor:
          "L'Escala, Sant Martí d'Empúries, Torroella de Montgrí et Sant Pere Pescador",
        tasks: [
          "Préparation soignée des lits et mise en place du linge",
          "Désinfection complète des salles de bain et de la cuisine",
          "Aération et mise au propre pour arrivées dès 17h00",
          "Signalement au propriétaire si un dégât est constaté",
        ],
        seoKeywords: [
          "ménage location saisonnière L'Escala",
          "nettoyage Airbnb L'Escala",
        ],
      },
      {
        id: "hogares",
        badge: "Résidences Principales & Secondaires",
        title: "Maisons & Résidences Secondaires",
        shortDesc:
          "Arrivez dans une maison fraîche, aérée et propre avant vos vacances, ou confiez-nous son entretien régulier.",
        fullDesc:
          "Service ponctuel avant votre arrivée ou entretien régulier toute l'année à L'Escala, Sant Martí d'Empúries, Torroella et Sant Pere Pescador.",
        frequencyLabel: "Hebdomadaire · Mensuel · Avant arrivée",
        idealFor: "Résidences secondaires et maisons familiales",
        tasks: [
          "Remise au propre complète des chambres, pièces de vie et terrasses",
          "Dégraissage cuisine, four, hotte et électroménager",
          "Produits professionnels adaptés à chaque surface",
          "Ouverture, aération et préparation avant vos séjours",
        ],
        seoKeywords: [
          "nettoyage résidence secondaire L'Escala",
          "femme de ménage Costa Brava",
        ],
      },
      {
        id: "oficinas",
        badge: "Commerces & Bureaux",
        title: "Bureaux, Boutiques & Locaux Professionnels",
        shortDesc:
          "Intervention adaptée à vos horaires d'ouverture pour offrir un espace impeccable à vos clients et collaborateurs.",
        fullDesc:
          "Entretien quotidien ou hebdomadaire de commerces, agences immobilières, cabinets et bureaux à L'Escala et alentours.",
        frequencyLabel: "Quotidien · Hebdomadaire",
        idealFor: "Commerces, agences, cabinets et bureaux",
        tasks: [
          "Nettoyage et désinfection des postes de travail et comptoirs",
          "Hygiène régulière des sanitaires",
          "Entretien adapté à chaque revêtement de sol",
          "Vitrines sans traces avant l'ouverture",
        ],
        seoKeywords: ["nettoyage bureaux L'Escala", "entretien commerces Empordà"],
      },
      {
        id: "fin-de-obra",
        badge: "Zone Étendue",
        title: "Nettoyage Fin de Chantier & Rénovation",
        shortDesc:
          "Élimination complète du voile de plâtre, poussières fines, traces de peinture, ciment et silicone sans rayer vos matériaux neufs.",
        fullDesc:
          "Intervention après travaux à L'Escala, Sant Martí, Torroella, Sant Pere Pescador, Roses, Empuriabrava, Castelló, Figueres et Girona.",
        frequencyLabel: "Intervention intensive clé en main",
        idealFor: "Propriétaires, architectes et artisans",
        tasks: [
          "Aspiration industrielle des poussières fines sur murs et rails",
          "Retrait délicat des résidus de peinture, colle, ciment et silicone",
          "Nettoyage en profondeur des joints, carrelages et sanitaires",
          "Nettoyage complet des menuiseries, volets et baies vitrées",
        ],
        seoKeywords: [
          "nettoyage fin de chantier L'Escala",
          "nettoyage fin de chantier Roses Empuriabrava Figueres Girona",
        ],
      },
      {
        id: "cristales",
        badge: "Traitement Anti-Sel Marin",
        title: "Vitres, Baies Vitrées & Volets",
        shortDesc:
          "Transparence parfaite face à la mer : nous éliminons les dépôts de sel marin, le calcaire et le sable dans les rails et volets.",
        fullDesc:
          "En bord de mer à L'Escala et dans les communes voisines, nous redonnons une clarté totale à vos baies, garde-corps en verre et volets roulants.",
        frequencyLabel: "Ponctuel ou entretien régulier",
        idealFor: "Villas vue mer, terrasses, vérandas et vitrines",
        tasks: [
          "Élimination du sel marin et des traces de pluie sableuse",
          "Aspiration et lavage des rails, cadres aluminium et moustiquaires",
          "Lessivage complet des lames de volets intérieurs et extérieurs",
          "Garde-corps vitrés de terrasses et vitrines commerciales",
        ],
        seoKeywords: ["nettoyage vitres L'Escala", "nettoyage volets Costa Brava"],
      },
    ],
  },
  beforeAfterSection: {
    eyebrow: "Résultats visibles immédiatement",
    title: "Faites glisser pour voir la différence Ownet",
    dragHint: "Faites glisser la barre centrale ou utilisez les flèches du clavier",
    sliderAriaLabel: "Comparateur interactif avant et après nettoyage",
    ctaPrompt: "Je veux ce résultat pour mon bien",
    metricSuppliesTitle: "Matériel et produits inclus",
    metricHoursLabel: "Lundi au Samedi · Équipe locale",
    cases: [
      {
        id: "coastal",
        tabLabel: "Embruns & Baies Vitrées Vue Mer",
        locationTag: "Front de mer · L'Escala",
        title: "Baies vitrées panoramiques voilées par le sel marin",
        description:
          "Suppression complète du voile blanc salin, détartrage des vitrages coulissants, nettoyage des rails et remise en éclat du sol.",
        beforeLabel: "Avant · Sel marin & poussière",
        afterLabel: "Après · Vitre transparente",
        durationStat: "3.5 h · Équipe de 2",
        ecoStat: "Traitement professionnel anti-calcaire",
        beforeImg: "/images/ba-coastal-before.jpg",
        afterImg: "/images/ba-coastal-after.jpg",
        beforeAlt: "Salon vue mer à L'Escala avant nettoyage avec traces de sel sur les vitres",
        afterAlt: "Salon vue mer à L'Escala après nettoyage Ownet avec vitres cristallines",
      },
      {
        id: "obra",
        tabLabel: "Fin de Chantier & Rénovation",
        locationTag: "Sant Martí d'Empúries",
        title: "Cuisine et pièce de vie après rénovation complète",
        description:
          "Aspiration des poussières de plâtre, retrait des adhésifs de chantier, traces de mortier sur le sol et nettoyage des plans de travail.",
        beforeLabel: "Avant · Poussière travaux",
        afterLabel: "Après · Prêt à emménager",
        durationStat: "6 h · Équipe de 3",
        ecoStat: "Produits spécifiques fin de chantier",
        beforeImg: "/images/ba-obra-before.jpg",
        afterImg: "/images/ba-obra-after.jpg",
        beforeAlt: "Cuisine rénovée couverte de poussière blanche avant nettoyage",
        afterAlt: "Cuisine rénovée étincelante après nettoyage de fin de chantier Ownet",
      },
      {
        id: "turistico",
        tabLabel: "Rotation Location Saisonnière",
        locationTag: "Riells · L'Escala",
        title: "Préparation prête pour arrivées dès 17h00",
        description:
          "Après le départ des vacanciers à 11h00, le logement est prêt pour les arrivées à partir de 17h00 : literie impeccable, désinfection complète et fraîcheur.",
        beforeLabel: "Avant · Départ 11h00",
        afterLabel: "Après · Arrivées 17h00",
        durationStat: "2.5 h · Ponctualité garantie",
        ecoStat: "Hygiène complète des chambres",
        beforeImg: "/images/ba-turistico-before.jpg",
        afterImg: "/images/ba-turistico-after.jpg",
        beforeAlt: "Chambre d'appartement de vacances après le départ des locataires",
        afterAlt: "Chambre d'appartement prête pour les arrivées dès 17h00",
      },
    ],
  },
  gallerySection: {
    eyebrow: "Galerie de réalisations",
    title: "Nos dernières interventions à L'Escala et dans l'Empordà",
    subtitle:
      "Photos réelles ajoutées directement par notre équipe après nos prestations.",
    emptyState:
      "De nouvelles photos de nos chantiers seront ajoutées prochainement via notre panneau d'administration.",
  },
  processSection: {
    eyebrow: "Une organisation claire, directe et transparente",
    title: "Comment nous organisons chaque prestation",
    subtitle:
      "Un contact direct, clair et sans surprise du premier message jusqu'à la remise du bien.",
    valueCard: {
      badge: "Visite préalable gratuite",
      title: "Forfait fixe ou à l'heure ? On évalue ensemble",
      subtitle:
        "Nous visitons toujours votre bien avant de donner un prix afin de vous recommander la formule la plus juste :",
      modes: [
        {
          id: "fixed",
          tabLabel: "Forfait fixe",
          title: "Prix ferme avant de commencer",
          description:
            "Après évaluation de l'état réel et de la surface, nous convenons d'un tarif fixe qui ne change pas à la livraison.",
          idealFor: "Idéal pour Fin de Chantier, remises en état et locations saisonnières",
        },
        {
          id: "hourly",
          tabLabel: "À l'heure",
          title: "Souplesse selon le temps réel",
          description:
            "Pour cibler des zones précises ou un entretien ponctuel, nous facturons uniquement les heures réellement effectuées.",
          idealFor: "Idéal pour maisons, bureaux et entretiens périodiques",
        },
      ],
      promises: [
        "Matériel et produits professionnels adaptés à chaque surface inclus",
        "Du lundi au samedi de 09:00 à 18:00 · Réponse en 24h",
        "Contact direct et familial en Espagnol et Catalan",
      ],
      ctaLabel: "Demander une visite préalable gratuite",
    },
    steps: [
      {
        step: "01",
        statusPill: "24h",
        title: "Écrivez-nous ou appelez-nous",
        description:
          "Indiquez votre bien, la commune et le service souhaité dans le formulaire ou par téléphone. Nous répondons en 24h.",
        detail: "Échanges téléphoniques en Espagnol et Catalan.",
      },
      {
        step: "02",
        statusPill: "Visite sur place",
        title: "Visite préalable avant tout devis",
        description:
          "Avant de fixer un tarif, nous visitons toujours le logement ou le local pour évaluer son état réel. Nous convenons ensemble d'une formule à l'heure (variable selon le temps réel) ou d'un forfait fixe (le prix convenu ne change pas).",
        detail: "Tarification transparente : à l'heure ou au forfait fixe.",
      },
      {
        step: "03",
        statusPill: "Matériel inclus",
        title: "Intervention avec produits professionnels",
        description:
          "Notre équipe apporte l'ensemble du matériel et des produits professionnels adaptés à chaque surface.",
        detail: "Rien à acheter ni à stocker sur place.",
      },
      {
        step: "04",
        statusPill: "Remise propre",
        title: "Logement prêt à vivre ou à louer",
        description:
          "Nous laissons chaque pièce prête à être occupée ou, pour les locations saisonnières (L'Escala, Sant Martí, Torroella, Sant Pere), prête pour les arrivées dès 17h00.",
        detail: "Entretien périodique possible selon vos besoins.",
      },
    ],
  },
  zonesSection: {
    eyebrow: "Couverture locale · L'Escala et environs",
    title: "Où nous intervenons et quels services sont disponibles",
    subtitle:
      "Basés Carrer de Naintré à L'Escala, nous distinguons les communes avec service complet et locations saisonnières de celles dédiées uniquement à la Fin de Chantier.",
    hoverPinHint: "Cliquez sur une commune pour consulter les services disponibles",
    hqBadge: "Siège Ownet",
    responsePrefix: "Accès env. :",
    neighborhoodsPrefix: "Quartiers couverts :",
    bookInZoneCta: "Réserver dans ce secteur",
    viewZonePageCta: "Voir la fiche secteur",
    onlyFinDeObraBadge: "Fin de Chantier uniquement",
    touristAllowedBadge: "Tous services + Locations saisonnières",
    onlyFinDeObraNote:
      "Dans cette commune, nous réalisons exclusivement le nettoyage de Fin de Chantier et Rénovation (pas de rotations touristiques).",
    touristAllowedNote:
      "Couverture complète : locations saisonnières (arrivées dès 17h00), maisons, bureaux, vitres et fin de chantier.",
    spainCoverageNote:
      "Locations saisonnières uniquement à L'Escala, Sant Martí d'Empúries, Torroella de Montgrí et Sant Pere Pescador. Fin de chantier aussi à Roses, Empuriabrava, Castelló, Figueres et Girona.",
  },
  reviewsSection: {
    eyebrow: "Avis vérifiés de clients",
    title: "Ce que disent nos clients sur Google et sur le site",
    subtitle:
      "Note de 5.0 étoiles sur Google Maps. Vous avez fait appel à Ownet ? Ajoutez votre avis.",
    pauseLabel: "Mettre en pause les avis",
    playLabel: "Reprendre le défilement des avis",
    googleBadge: "Avis Google",
    writeReviewBtn: "Ajouter un avis",
    modalTitle: "Partagez votre expérience avec Ownet",
    modalSubtitle:
      "Partagez votre expérience avec notre équipe à L'Escala et sur la Costa Brava.",
    nameLabel: "Votre nom",
    townLabel: "Commune",
    serviceLabel: "Service réalisé",
    ratingLabel: "Note",
    commentLabel: "Votre commentaire",
    submitReviewBtn: "Envoyer l'avis",
    submittingBtn: "Envoi...",
    reviewPendingSuccess:
      "Merci beaucoup pour votre note ! Votre avis a bien été envoyé.",
    closeBtn: "Fermer",
    items: [...REAL_GOOGLE_REVIEWS],
  },
  bookingSection: {
    eyebrow: "Réservez une visite ou demandez un devis gratuit",
    title: "Parlons de votre bien : réponse en 24h",
    subtitle:
      "Complétez ce formulaire et nous vous recontactons en 24h pour organiser la visite préalable gratuite.",
    directEmailLabel: "E-mail direct",
    directPhoneLabel: "Téléphone direct (ES / CA)",
    hoursLabel: "Lundi au Samedi · 09:00 – 18:00",
    guaranteeTitle: "Notre méthode Ownet",
    guaranteePoints: [
      "Réponse garantie en 24h",
      "Visite préalable sur place avant devis (à l'heure ou forfait fixe)",
      "Matériel et produits professionnels adaptés inclus",
      "Accueil téléphonique et en personne en Espagnol et Catalan (formulaire web traduit en 5 langues)",
    ],
    zoneRestrictionAlert:
      "Information secteur : à Roses, Empuriabrava, Castelló d'Empúries, Figueres et Girona, nous réalisons uniquement le nettoyage Fin de Chantier. Rotations touristiques uniquement à L'Escala, Sant Martí d'Empúries, Torroella de Montgrí et Sant Pere Pescador.",
    form: {
      step1Legend: "1. Quel service souhaitez-vous ?",
      step2Legend: "2. Coordonnées et détails de la demande",
      nameLabel: "Nom complet",
      namePlaceholder: "Ex. Claire Moreau",
      emailLabel: "Votre adresse e-mail",
      emailPlaceholder: "nom@email.fr",
      phoneLabel: "Téléphone ou WhatsApp",
      phonePlaceholder: "+33 6 00 00 00 00",
      townLabel: "Commune / Quartier",
      townPlaceholder: "Ex. L'Escala, Sant Martí, Torroella, Sant Pere...",
      dateLabel: "Date souhaitée (approx.)",
      frequencyLabel: "Fréquence souhaitée",
      frequencies: [
        { value: "Ponctuel / Avant séjour", label: "Ponctuel / Avant mon arrivée" },
        { value: "Régulier (Hebdo / Quinzaine)", label: "Régulier (hebdomadaire / bimensuel)" },
        { value: "Location saisonnière", label: "Rotations location saisonnière" },
        { value: "Bureau ou commerce", label: "Entretien bureau ou local" },
      ],
      sizeLabel: "Surface approximative",
      sizes: [
        { value: "Appartement (< 70 m²)", label: "Appartement / Studio (< 70 m²)" },
        { value: "Logement (70 - 130 m²)", label: "Appartement ou maison (70 – 130 m²)" },
        { value: "Villa (> 130 m²)", label: "Grande maison ou villa (> 130 m²)" },
        { value: "Bureau, local ou chantier", label: "Bureau, local ou fin de chantier" },
      ],
      messageLabel: "Précisions utiles",
      messagePlaceholder:
        "Ex. Nombre de salles d'eau, baies vitrées, nature des travaux...",
      submitBtn: "Envoyer ma demande de devis",
      submittingBtn: "Envoi en cours...",
      mailtoFallbackBtn: "Ouvrir directement dans ma messagerie",
      whatsappBtn: "Envoyer aussi par WhatsApp",
      privacyNote:
        "Vos coordonnées servent uniquement à répondre à votre demande et planifier la visite.",
      successTitle: "Demande envoyée à Ownet !",
      successBody:
        "Votre message a bien été transmis. Nous vous répondrons en 24h pour organiser la visite préalable.",
      errorTitle: "Votre message est prêt à être envoyé",
      errorBody:
        "Cliquez ci-dessous pour envoyer directement votre demande via votre messagerie ou par WhatsApp.",
      validationRequired: "Veuillez renseigner ce champ afin que nous puissions vous répondre.",
      validationEmail: "Veuillez saisir une adresse e-mail valide.",
    },
  },
  faqSection: {
    eyebrow: "Questions fréquentes",
    title: "Tout savoir avant de réserver",
    subtitle:
      "Les réponses aux questions les plus fréquentes sur nos tarifs, nos secteurs et nos prestations.",
    contactCard: {
      title: "Une autre question sur votre bien ?",
      body: "Nous répondons par téléphone en Espagnol et Catalan du lundi au samedi (09:00 – 18:00) ou par écrit via le formulaire.",
      ctaBook: "Demander une visite",
      ctaCall: "Appeler",
    },
    items: [
      {
        question: "Comment établissez-vous vos tarifs ?",
        answer:
          "Nous effectuons toujours une visite préalable sur place pour évaluer l'état réel du bien. Nous convenons ensuite d'une intervention à l'heure (variable selon le temps nécessaire) ou d'un devis fixe (le montant convenu ne change pas).",
      },
      {
        question: "Dans quelles villes faites-vous les locations saisonnières vs Fin de chantier ?",
        answer:
          "Les locations saisonnières (arrivées dès 17h00), maisons, bureaux et vitres sont assurés à L'Escala, Sant Martí d'Empúries, Torroella de Montgrí et Sant Pere Pescador. À Roses, Empuriabrava, Castelló, Figueres et Girona, nous réalisons uniquement le nettoyage Fin de Chantier.",
      },
      {
        question: "Apportez-vous vos propres produits et équipements ?",
        answer:
          "Oui. Nous apportons des produits professionnels adaptés à chaque surface ainsi que le matériel nécessaire.",
      },
      {
        question: "Quels sont vos horaires et langues parlées ?",
        answer:
          "Du lundi au samedi de 09:00 à 18:00, avec réponse e-mail en 24h. L'accueil téléphonique et en personne est assuré en Espagnol et Catalan ; le formulaire web est disponible en 5 langues.",
      },
      {
        question: "Comment traitez-vous le sel marin sur les baies vitrées ?",
        answer:
          "Nous utilisons des produits professionnels anticalcaires spécifiques qui dissolvent les embruns salins sans abîmer les huisseries en aluminium.",
      },
    ],
  },
  footer: {
    tagline:
      "Entreprise familiale de nettoyage professionnel à L'Escala, Alt Empordà et Costa Brava.",
    servicesHeading: "Services à L'Escala",
    zonesHeading: "Secteurs d'intervention",
    contactHeading: "Contact direct",
    languagesHeading: "Langues web",
    rights: "Tous droits réservés.",
    seoFootnote:
      "Ownet · Entreprise de nettoyage à L'Escala (Carrer de Naintré, 98-100, 17130, Girona) · Locations saisonnières, maisons, bureaux, vitres et fin de chantier.",
  },
};
