import type { ServiceId } from "@/data/business";
import type { Locale } from "./types";

export interface ServiceSpaceItem {
  tab: string;
  note: string;
}

export interface ServiceSpaceGroup {
  label: string;
  items: [ServiceSpaceItem, ServiceSpaceItem, ServiceSpaceItem];
}

export interface UiStrings {
  processStepPrefix: string;
  hero: {
    trustLine: string;
    shortSubtitle: string;
    secondaryCta: string;
    quickServiceLabel: string;
    quickTownLabel: string;
    quickCta: string;
  };
  services: {
    cardSpaces: Record<ServiceId, ServiceSpaceGroup>;
    addedToast: (title: string) => string;
  };
  beforeAfter: {
    casePrefix: string;
    toastPrefix: string;
    comparePreset: string;
  };
  gallery: {
    prevAria: string;
    nextAria: string;
    tapToZoomHint: string;
    closeLabel: string;
  };
  zones: {
    searchPlaceholder: string;
    searchClearAria: string;
    searchAria: string;
    noMatchText: (query: string) => string;
    regionBadge: string;
    hqPinLegend: string;
    nearLegend: string;
    farLegend: string;
    seaLine1: string;
    seaLine2: string;
    selectedToast: (name: string, onlyFinDeObra: boolean) => string;
    bookToast: (name: string) => string;
  };
  booking: {
    stepCounter: (step: number) => string;
    resetBtn: string;
    resetToast: string;
    undoBtn: string;
    wizardSteps: [
      { num: 1; label: string },
      { num: 2; label: string },
      { num: 3; label: string },
    ];
    changeToFinDeObraBtn: string;
    finDeObraAdjustedToast: string;
    continueToStep2: string;
    step2Heading: string;
    step2Hint: string;
    quickChipsLabel: string;
    chips: string[];
    backBtn: string;
    continueToStep3: string;
    step3Hint: string;
    changeBtn: string;
    phoneSavedPrefix: string;
    nextStepsHeading: string;
    nextSteps: [
      { n: string; title: string; desc: (service: string, town: string) => string },
      { n: string; title: string; desc: (service: string, town: string) => string },
      { n: string; title: string; desc: (service: string, town: string) => string },
    ];
    sendAnotherBtn: string;
    submittedToast: string;
    fallbackToast: string;
    offlineToast: string;
    detailsTagPrefix: string;
  };
  footer: {
    ctaTitlePart1: string;
    ctaTitleAccent: string;
    ctaSubtitle: string;
    ctaPrimaryBtn: string;
    monSat: string;
    adminBtn: string;
  };
  draftBar: {
    inProgressPrefix: string;
    of3: string;
    resumeBtn: string;
    dismissAria: string;
    dismissToast: string;
    closeToastAria: string;
  };
  nav: {
    navAria: string;
    mobileNavAria: string;
  };
}

const UI_STRINGS: Record<Locale, UiStrings> = {
  es: {
    processStepPrefix: "PASO",
    hero: {
      trustLine: "5,0 ★ en Google · Equipo local en L'Escala",
      shortSubtitle:
        "Cuidamos apartamentos turísticos, hogares, cristales y finales de obra en L'Escala y el Empordà con visita previa gratuita.",
      secondaryCta: "Ver servicios",
      quickServiceLabel: "Servicio",
      quickTownLabel: "Población",
      quickCta: "Empezar solicitud",
    },
    services: {
      cardSpaces: {
        turisticos: {
          label: "Por estancia",
          items: [
            { tab: "Dormitorios", note: "Textiles frescos, armarios revisados y bienvenida cuidada." },
            { tab: "Cocina", note: "Menaje, nevera vacía y electrodomésticos a punto." },
            { tab: "Baños y terraza", note: "Cristales sin gotas, reposición y exterior barrido." },
          ],
        },
        hogares: {
          label: "Por estancia",
          items: [
            { tab: "Salón y estar", note: "Madera cuidada, sofás aspirados y aire fresco." },
            { tab: "Cocina familiar", note: "Encimeras y frentes sin grasa con productos seguros." },
            { tab: "Baños y cuartos", note: "Grifería sin cal, espejos nítidos y orden diario." },
          ],
        },
        oficinas: {
          label: "Por zona",
          items: [
            { tab: "Recepción", note: "Entrada, mostrador y cristalera impecables al abrir." },
            { tab: "Puestos", note: "Mesas y puntos de contacto limpios sin mover documentos." },
            { tab: "Aseos y office", note: "Higiene continua, consumibles y ambiente fresco." },
          ],
        },
        "fin-de-obra": {
          label: "Por superficie",
          items: [
            { tab: "Suelos", note: "Retirada de lechada y polvo cuidando parquet o gres." },
            { tab: "Baños y cocina", note: "Adhesivos, silicona y juntas en sanitarios nuevos." },
            { tab: "Carpintería", note: "Marcos, puertas, enchufes y luces libres de yeso." },
          ],
        },
        cristales: {
          label: "Por elemento",
          items: [
            { tab: "Ventanales", note: "Acabado sin velo blanco de salitre ni marcas al sol." },
            { tab: "Guías y rieles", note: "Carriles aspirados sin arena para deslizar suave." },
            { tab: "Persianas", note: "Lamas lavadas cara a cara y barandillas nítidas." },
          ],
        },
      },
      addedToast: (title) => `${title} añadido a tu solicitud.`,
    },
    beforeAfter: {
      casePrefix: "Caso",
      toastPrefix: "Comparativa:",
      comparePreset: "Comparar",
    },
    gallery: {
      prevAria: "Foto anterior",
      nextAria: "Siguiente foto",
      tapToZoomHint: "Pulsa cualquier foto para ampliarla",
      closeLabel: "Cerrar",
    },
    zones: {
      searchPlaceholder: "Buscar pueblo o barrio...",
      searchClearAria: "Limpiar búsqueda",
      searchAria: "Buscar pueblo o barrio en el mapa",
      noMatchText: (q) =>
        `No encontramos "${q}". Prueba con L'Escala, Torroella, Roses o Girona.`,
      regionBadge: "Alt y Baix Empordà · Costa Brava",
      hqPinLegend: "L'Escala (Base · todos los servicios)",
      nearLegend: "Cerca (todos los servicios)",
      farLegend: "Más lejos (solo Fin de Obra)",
      seaLine1: "MAR",
      seaLine2: "MEDITERRÁNEO",
      selectedToast: (name, only) =>
        `${name}: ${only ? "Solo Fin de Obra" : "Todos los servicios disponibles"}.`,
      bookToast: (name) => `Zona seleccionada: ${name}. Te llevamos al paso 2.`,
    },
    booking: {
      stepCounter: (step) => `Paso ${step} de 3 · ~45 s`,
      resetBtn: "Reiniciar",
      resetToast: "Solicitud reiniciada.",
      undoBtn: "Deshacer",
      wizardSteps: [
        { num: 1, label: "Servicio y zona" },
        { num: 2, label: "Fecha y detalles" },
        { num: 3, label: "Tus datos" },
      ],
      changeToFinDeObraBtn: "Cambiar a Fin de Obra",
      finDeObraAdjustedToast: "Servicio ajustado a Final de Obra.",
      continueToStep2: "Continuar a fecha y detalles",
      step2Heading: "Fecha y detalles de tu casa",
      step2Hint: "Opcional, pero útil para preparar mejor la visita previa gratuita.",
      quickChipsLabel: "Detalles rápidos (pulsa para añadir)",
      chips: [
        "Mascota en casa",
        "Entrada 17:00h",
        "Cristales con salitre",
        "Segunda residencia",
        "Dejaré llaves",
      ],
      backBtn: "Volver",
      continueToStep3: "Último paso: tus datos",
      step3Hint: "Solo usamos tus datos para responderte sobre esta solicitud.",
      changeBtn: "Cambiar",
      phoneSavedPrefix: "✓ Guardado como",
      nextStepsHeading: "¿Qué ocurre a partir de ahora?",
      nextSteps: [
        {
          n: "1",
          title: "Recibimos tu solicitud",
          desc: (s, t) => `${s} en ${t}.`,
        },
        {
          n: "2",
          title: "Te respondemos en menos de 24h",
          desc: () => "Por teléfono, WhatsApp o email para acordar día.",
        },
        {
          n: "3",
          title: "Visita previa gratuita sin compromiso",
          desc: () => "Definimos presupuesto cerrado o por horas antes de empezar.",
        },
      ],
      sendAnotherBtn: "Enviar otra solicitud",
      submittedToast: "¡Solicitud enviada! Te responderemos en menos de 24h.",
      fallbackToast: "Puedes enviarla directamente por WhatsApp o email.",
      offlineToast: "Sin conexión con el servidor; usa WhatsApp o email directo.",
      detailsTagPrefix: "Etiquetas",
    },
    footer: {
      ctaTitlePart1: "¿Hablamos de tu casa en el",
      ctaTitleAccent: "Empordà",
      ctaSubtitle: "Visita previa gratuita y presupuesto claro en menos de 24h.",
      ctaPrimaryBtn: "Pedir visita gratis",
      monSat: "Lun – Sáb",
      adminBtn: "Panel Admin",
    },
    draftBar: {
      inProgressPrefix: "Solicitud en curso · Paso",
      of3: "de 3",
      resumeBtn: "Continuar",
      dismissAria: "Descartar borrador",
      dismissToast: "Borrador de solicitud descartado.",
      closeToastAria: "Cerrar aviso",
    },
    nav: {
      navAria: "Navegación principal",
      mobileNavAria: "Navegación rápida móvil",
    },
  },
  ca: {
    processStepPrefix: "PAS",
    hero: {
      trustLine: "5,0 ★ a Google · Equip local a L'Escala",
      shortSubtitle:
        "Cuidem apartaments turístics, llars, vidres i finals d'obra a L'Escala i l'Empordà amb visita prèvia gratuïta.",
      secondaryCta: "Veure serveis",
      quickServiceLabel: "Servei",
      quickTownLabel: "Població",
      quickCta: "Començar sol·licitud",
    },
    services: {
      cardSpaces: {
        turisticos: {
          label: "Per estança",
          items: [
            { tab: "Dormitoris", note: "Tèxtils frescos, armaris revisats i benvinguda cuidada." },
            { tab: "Cuina", note: "Parament, nevera buida i petits electrodomèstics a punt." },
            { tab: "Banys i terrassa", note: "Vidres sense gotes, reposició i exterior escombrat." },
          ],
        },
        hogares: {
          label: "Per estança",
          items: [
            { tab: "Saló i estar", note: "Fusta cuidada, sofàs aspirats i aire fresc." },
            { tab: "Cuina familiar", note: "Taulells i frontals sense greix amb productes segurs." },
            { tab: "Banys i cambres", note: "Aixetes sense calç, miralls nítids i ordre diari." },
          ],
        },
        oficinas: {
          label: "Per zona",
          items: [
            { tab: "Recepció", note: "Entrada, taulell i vidriera impecables en obrir." },
            { tab: "Llocs de feina", note: "Taules i punts de contacte nets sense moure papers." },
            { tab: "Lavabos i office", note: "Higiene contínua, consumibles i ambient fresc." },
          ],
        },
        "fin-de-obra": {
          label: "Per superfície",
          items: [
            { tab: "Terres", note: "Retirada de beurada i pols cuidant parquet o gres." },
            { tab: "Banys i cuina", note: "Adhesius, silicona i juntes en sanitaris nous." },
            { tab: "Fusteria", note: "Marcs, portes, endolls i llums lliures de guix." },
          ],
        },
        cristales: {
          label: "Per element",
          items: [
            { tab: "Finestrals", note: "Acabat sense vel blanc de salnitre ni marques al sol." },
            { tab: "Guies i rails", note: "Carrils aspirats sense sorra per lliscar suau." },
            { tab: "Persianes", note: "Lames rentades cara a cara i baranes nítides." },
          ],
        },
      },
      addedToast: (title) => `${title} afegit a la teva sol·licitud.`,
    },
    beforeAfter: {
      casePrefix: "Cas",
      toastPrefix: "Comparativa:",
      comparePreset: "Comparar",
    },
    gallery: {
      prevAria: "Foto anterior",
      nextAria: "Següent foto",
      tapToZoomHint: "Prem qualsevol foto per ampliar-la",
      closeLabel: "Tancar",
    },
    zones: {
      searchPlaceholder: "Cerca poble o barri...",
      searchClearAria: "Neteja la cerca",
      searchAria: "Cerca poble o barri al mapa",
      noMatchText: (q) =>
        `No hem trobat "${q}". Prova amb L'Escala, Torroella, Roses o Girona.`,
      regionBadge: "Alt i Baix Empordà · Costa Brava",
      hqPinLegend: "L'Escala (Base · tots els serveis)",
      nearLegend: "A prop (tots els serveis)",
      farLegend: "Més lluny (només Final d'Obra)",
      seaLine1: "MAR",
      seaLine2: "MEDITERRÀNIA",
      selectedToast: (name, only) =>
        `${name}: ${only ? "Només Final d'Obra" : "Tots els serveis disponibles"}.`,
      bookToast: (name) => `Zona seleccionada: ${name}. Et portem al pas 2.`,
    },
    booking: {
      stepCounter: (step) => `Pas ${step} de 3 · ~45 s`,
      resetBtn: "Reiniciar",
      resetToast: "Sol·licitud reiniciada.",
      undoBtn: "Desfer",
      wizardSteps: [
        { num: 1, label: "Servei i zona" },
        { num: 2, label: "Data i detalls" },
        { num: 3, label: "Les teves dades" },
      ],
      changeToFinDeObraBtn: "Canviar a Final d'Obra",
      finDeObraAdjustedToast: "Servei ajustat a Final d'Obra.",
      continueToStep2: "Continuar a data i detalls",
      step2Heading: "Data i detalls de casa teva",
      step2Hint: "Opcional, però útil per preparar millor la visita prèvia gratuïta.",
      quickChipsLabel: "Detalls ràpids (prem per afegir)",
      chips: [
        "Mascota a casa",
        "Entrada 17:00h",
        "Vidres amb salnitre",
        "Segona residència",
        "Deixaré claus",
      ],
      backBtn: "Tornar",
      continueToStep3: "Últim pas: les teves dades",
      step3Hint: "Només fem servir les teves dades per respondre a aquesta sol·licitud.",
      changeBtn: "Canviar",
      phoneSavedPrefix: "✓ Desat com",
      nextStepsHeading: "Què passa a partir d'ara?",
      nextSteps: [
        {
          n: "1",
          title: "Rebem la teva sol·licitud",
          desc: (s, t) => `${s} a ${t}.`,
        },
        {
          n: "2",
          title: "Et responem en menys de 24h",
          desc: () => "Per telèfon, WhatsApp o correu per acordar el dia.",
        },
        {
          n: "3",
          title: "Visita prèvia gratuïta sense compromís",
          desc: () => "Definim pressupost tancat o per hores abans de començar.",
        },
      ],
      sendAnotherBtn: "Enviar una altra sol·licitud",
      submittedToast: "Sol·licitud enviada! Et respondrem en menys de 24h.",
      fallbackToast: "Pots enviar-la directament per WhatsApp o correu.",
      offlineToast: "Sense connexió; fes servir WhatsApp o correu directe.",
      detailsTagPrefix: "Etiquetes",
    },
    footer: {
      ctaTitlePart1: "Parlem de casa teva a l'",
      ctaTitleAccent: "Empordà",
      ctaSubtitle: "Visita prèvia gratuïta i pressupost clar en menys de 24h.",
      ctaPrimaryBtn: "Demanar visita gratis",
      monSat: "Dll – Ds",
      adminBtn: "Panell Admin",
    },
    draftBar: {
      inProgressPrefix: "Sol·licitud en curs · Pas",
      of3: "de 3",
      resumeBtn: "Continuar",
      dismissAria: "Descartar esborrany",
      dismissToast: "Esborrany de sol·licitud descartat.",
      closeToastAria: "Tancar avís",
    },
    nav: {
      navAria: "Navegació principal",
      mobileNavAria: "Navegació ràpida mòbil",
    },
  },
  fr: {
    processStepPrefix: "ÉTAPE",
    hero: {
      trustLine: "5,0 ★ sur Google · Équipe locale à L'Escala",
      shortSubtitle:
        "Entretien de locations saisonnières, maisons, vitres et fins de chantier à L'Escala et dans l'Empordà avec visite gratuite.",
      secondaryCta: "Voir les services",
      quickServiceLabel: "Service",
      quickTownLabel: "Commune",
      quickCta: "Démarrer la demande",
    },
    services: {
      cardSpaces: {
        turisticos: {
          label: "Par pièce",
          items: [
            { tab: "Chambres", note: "Linge frais, placards vérifiés et accueil soigné." },
            { tab: "Cuisine", note: "Vaisselle, frigo vide et électroménager prêts." },
            { tab: "Bains & terrasse", note: "Vitres nettes, réassort et extérieur balayé." },
          ],
        },
        hogares: {
          label: "Par pièce",
          items: [
            { tab: "Salon", note: "Bois respecté, canapés aspirés et air frais." },
            { tab: "Cuisine", note: "Plans et façades dégraissés avec des produits sûrs." },
            { tab: "Bains & chambres", note: "Robinetterie sans calcaire, miroirs nets et ordre." },
          ],
        },
        oficinas: {
          label: "Par zone",
          items: [
            { tab: "Accueil", note: "Entrée, comptoir et vitrine impeccables à l'ouverture." },
            { tab: "Bureaux", note: "Postes et points de contact nettoyés sans déplacer vos dossiers." },
            { tab: "Sanitaires", note: "Hygiène continue, consommables et fraîcheur." },
          ],
        },
        "fin-de-obra": {
          label: "Par surface",
          items: [
            { tab: "Sols", note: "Retrait des voiles de ciment en protégeant parquet ou grès." },
            { tab: "Bains & cuisine", note: "Adhésifs, silicone et joints sur équipements neufs." },
            { tab: "Menuiseries", note: "Cadres, portes, prises et luminaires sans poussière." },
          ],
        },
        cristales: {
          label: "Par élément",
          items: [
            { tab: "Baies vitrées", note: "Finition sans voile de sel marin ni traces au soleil." },
            { tab: "Rails & guides", note: "Rails aspirés sans sable pour une ouverture fluide." },
            { tab: "Volets", note: "Lames lavées face par face et garde-corps nets." },
          ],
        },
      },
      addedToast: (title) => `${title} ajouté à votre demande.`,
    },
    beforeAfter: {
      casePrefix: "Cas",
      toastPrefix: "Comparatif :",
      comparePreset: "Comparer",
    },
    gallery: {
      prevAria: "Photo précédente",
      nextAria: "Photo suivante",
      tapToZoomHint: "Appuyez sur une photo pour l'agrandir",
      closeLabel: "Fermer",
    },
    zones: {
      searchPlaceholder: "Rechercher une commune...",
      searchClearAria: "Effacer la recherche",
      searchAria: "Rechercher une commune sur la carte",
      noMatchText: (q) =>
        `Aucun résultat pour "${q}". Essayez L'Escala, Torroella, Roses ou Girona.`,
      regionBadge: "Alt & Baix Empordà · Costa Brava",
      hqPinLegend: "L'Escala (Base · tous services)",
      nearLegend: "Proche (tous services)",
      farLegend: "Plus loin (Fin de chantier seul)",
      seaLine1: "MER",
      seaLine2: "MÉDITERRANÉE",
      selectedToast: (name, only) =>
        `${name} : ${only ? "Fin de chantier uniquement" : "Tous les services disponibles"}.`,
      bookToast: (name) => `Zone choisie : ${name}. Direction l'étape 2.`,
    },
    booking: {
      stepCounter: (step) => `Étape ${step} sur 3 · ~45 s`,
      resetBtn: "Réinitialiser",
      resetToast: "Demande réinitialisée.",
      undoBtn: "Annuler",
      wizardSteps: [
        { num: 1, label: "Service et zone" },
        { num: 2, label: "Date et détails" },
        { num: 3, label: "Vos coordonnées" },
      ],
      changeToFinDeObraBtn: "Passer en Fin de chantier",
      finDeObraAdjustedToast: "Service ajusté sur Fin de chantier.",
      continueToStep2: "Continuer vers la date et les détails",
      step2Heading: "Date et détails du logement",
      step2Hint: "Facultatif, mais utile pour préparer la visite gratuite.",
      quickChipsLabel: "Détails rapides (cliquez pour ajouter)",
      chips: [
        "Animal à la maison",
        "Arrivée 17h00",
        "Vitres avec sel marin",
        "Résidence secondaire",
        "Remise des clés",
      ],
      backBtn: "Retour",
      continueToStep3: "Dernière étape : vos coordonnées",
      step3Hint: "Vos données servent uniquement à répondre à cette demande.",
      changeBtn: "Modifier",
      phoneSavedPrefix: "✓ Enregistré :",
      nextStepsHeading: "Que se passe-t-il ensuite ?",
      nextSteps: [
        {
          n: "1",
          title: "Nous recevons votre demande",
          desc: (s, t) => `${s} à ${t}.`,
        },
        {
          n: "2",
          title: "Réponse sous moins de 24h",
          desc: () => "Par téléphone, WhatsApp ou e-mail pour convenir d'un jour.",
        },
        {
          n: "3",
          title: "Visite préalable gratuite sans engagement",
          desc: () => "Devis fixe ou à l'heure défini avant de commencer.",
        },
      ],
      sendAnotherBtn: "Envoyer une autre demande",
      submittedToast: "Demande envoyée ! Réponse sous 24h.",
      fallbackToast: "Vous pouvez envoyer via WhatsApp ou e-mail direct.",
      offlineToast: "Hors ligne ; utilisez WhatsApp ou e-mail direct.",
      detailsTagPrefix: "Tags",
    },
    footer: {
      ctaTitlePart1: "Parlons de votre maison dans l'",
      ctaTitleAccent: "Empordà",
      ctaSubtitle: "Visite préalable gratuite et devis clair en moins de 24h.",
      ctaPrimaryBtn: "Demander une visite",
      monSat: "Lun – Sam",
      adminBtn: "Espace Admin",
    },
    draftBar: {
      inProgressPrefix: "Demande en cours · Étape",
      of3: "sur 3",
      resumeBtn: "Continuer",
      dismissAria: "Supprimer le brouillon",
      dismissToast: "Brouillon supprimé.",
      closeToastAria: "Fermer la notification",
    },
    nav: {
      navAria: "Navigation principale",
      mobileNavAria: "Navigation rapide mobile",
    },
  },
  en: {
    processStepPrefix: "STEP",
    hero: {
      trustLine: "5.0 ★ on Google · Local team in L'Escala",
      shortSubtitle:
        "We care for holiday rentals, homes, windows, and post-renovation spaces in L'Escala and Empordà with a free prior visit.",
      secondaryCta: "View services",
      quickServiceLabel: "Service",
      quickTownLabel: "Town",
      quickCta: "Start request",
    },
    services: {
      cardSpaces: {
        turisticos: {
          label: "By room",
          items: [
            { tab: "Bedrooms", note: "Fresh linens, checked wardrobes, and warm welcome." },
            { tab: "Kitchen", note: "Tableware, empty fridge, and small appliances ready." },
            { tab: "Baths & terrace", note: "Spotless glass, restocked basics, and swept terrace." },
          ],
        },
        hogares: {
          label: "By room",
          items: [
            { tab: "Living area", note: "Cared-for wood, vacuumed sofas, and fresh air." },
            { tab: "Family kitchen", note: "Grease-free counters and fronts using safe products." },
            { tab: "Baths & rooms", note: "Limescale-free taps, crisp mirrors, and tidy spaces." },
          ],
        },
        oficinas: {
          label: "By zone",
          items: [
            { tab: "Reception", note: "Entrance, counter, and storefront spotless at opening." },
            { tab: "Workstations", note: "Desks and touchpoints sanitized without moving papers." },
            { tab: "Restrooms", note: "Consistent hygiene, restocked supplies, and fresh scent." },
          ],
        },
        "fin-de-obra": {
          label: "By surface",
          items: [
            { tab: "Floors", note: "Grout haze and fine dust removed safely from wood or tile." },
            { tab: "New baths & kitchen", note: "Factory stickers, silicone, and grout cleaned on new fixtures." },
            { tab: "Joinery & lights", note: "Frames, doors, switches, and lights free of plaster dust." },
          ],
        },
        cristales: {
          label: "By element",
          items: [
            { tab: "Seafront glass", note: "Clear finish with zero salt haze or glare marks." },
            { tab: "Tracks & screens", note: "Sand vacuumed from rails so doors glide smoothly." },
            { tab: "Shutters", note: "Slats washed both sides plus crystal-clear railings." },
          ],
        },
      },
      addedToast: (title) => `${title} added to your request.`,
    },
    beforeAfter: {
      casePrefix: "Case",
      toastPrefix: "Comparison:",
      comparePreset: "Compare",
    },
    gallery: {
      prevAria: "Previous photo",
      nextAria: "Next photo",
      tapToZoomHint: "Tap any photo to enlarge",
      closeLabel: "Close",
    },
    zones: {
      searchPlaceholder: "Search town or area...",
      searchClearAria: "Clear search",
      searchAria: "Search town or area on the map",
      noMatchText: (q) =>
        `No match for "${q}". Try L'Escala, Torroella, Roses or Girona.`,
      regionBadge: "Alt & Baix Empordà · Costa Brava",
      hqPinLegend: "L'Escala (HQ · all services)",
      nearLegend: "Nearby (all services)",
      farLegend: "Farther (Post-construction only)",
      seaLine1: "MEDITERRANEAN",
      seaLine2: "SEA",
      selectedToast: (name, only) =>
        `${name}: ${only ? "Post-construction only" : "All services available"}.`,
      bookToast: (name) => `Selected area: ${name}. Moving to step 2.`,
    },
    booking: {
      stepCounter: (step) => `Step ${step} of 3 · ~45 s`,
      resetBtn: "Reset",
      resetToast: "Request reset.",
      undoBtn: "Undo",
      wizardSteps: [
        { num: 1, label: "Service & area" },
        { num: 2, label: "Date & details" },
        { num: 3, label: "Your details" },
      ],
      changeToFinDeObraBtn: "Switch to Post-Construction",
      finDeObraAdjustedToast: "Service switched to Post-Construction.",
      continueToStep2: "Continue to date & details",
      step2Heading: "Date & property details",
      step2Hint: "Optional, but helps us prepare for the free on-site visit.",
      quickChipsLabel: "Quick details (tap to add)",
      chips: [
        "Pet at home",
        "Check-in 17:00h",
        "Salt-sprayed glass",
        "Second home",
        "Key drop-off",
      ],
      backBtn: "Back",
      continueToStep3: "Last step: your details",
      step3Hint: "We only use your details to reply to this inquiry.",
      changeBtn: "Edit",
      phoneSavedPrefix: "✓ Saved as",
      nextStepsHeading: "What happens next?",
      nextSteps: [
        {
          n: "1",
          title: "We receive your request",
          desc: (s, t) => `${s} in ${t}.`,
        },
        {
          n: "2",
          title: "We reply within 24 hours",
          desc: () => "By phone, WhatsApp, or email to arrange a visit.",
        },
        {
          n: "3",
          title: "Free no-obligation prior visit",
          desc: () => "We agree on a fixed quote or hourly rate before starting.",
        },
      ],
      sendAnotherBtn: "Send another request",
      submittedToast: "Request sent! We will reply within 24 hours.",
      fallbackToast: "You can send it directly via WhatsApp or email.",
      offlineToast: "No server connection; use WhatsApp or direct email.",
      detailsTagPrefix: "Tags",
    },
    footer: {
      ctaTitlePart1: "Let's talk about your home in",
      ctaTitleAccent: "Empordà",
      ctaSubtitle: "Free prior visit and clear quote in under 24 hours.",
      ctaPrimaryBtn: "Request free visit",
      monSat: "Mon – Sat",
      adminBtn: "Admin Panel",
    },
    draftBar: {
      inProgressPrefix: "Draft in progress · Step",
      of3: "of 3",
      resumeBtn: "Resume",
      dismissAria: "Discard draft",
      dismissToast: "Request draft discarded.",
      closeToastAria: "Close notice",
    },
    nav: {
      navAria: "Main navigation",
      mobileNavAria: "Mobile quick navigation",
    },
  },
  de: {
    processStepPrefix: "SCHRITT",
    hero: {
      trustLine: "5,0 ★ bei Google · Lokales Team in L'Escala",
      shortSubtitle:
        "Reinigung für Ferienwohnungen, Häuser, Fenster und Bauendreinigung in L'Escala und Empordà mit kostenloser Vorabbesichtigung.",
      secondaryCta: "Leistungen ansehen",
      quickServiceLabel: "Leistung",
      quickTownLabel: "Ort",
      quickCta: "Anfrage starten",
    },
    services: {
      cardSpaces: {
        turisticos: {
          label: "Nach Raum",
          items: [
            { tab: "Schlafzimmer", note: "Frische Textilien, geprüfte Schränke und warmer Empfang." },
            { tab: "Küche", note: "Geschirr, leerer Kühlschrank und Kleingeräte bereit." },
            { tab: "Bad & Terrasse", note: "Streifenfreies Glas, Extras und gefegte Terrasse." },
          ],
        },
        hogares: {
          label: "Nach Raum",
          items: [
            { tab: "Wohnbereich", note: "Gepflegtes Holz, gesaugte Sofas und frische Luft." },
            { tab: "Familienküche", note: "Fettfreie Flächen und Fronten mit sicheren Mitteln." },
            { tab: "Bäder & Zimmer", note: "Kalkfreie Armaturen, klare Spiegel und Ordnung." },
          ],
        },
        oficinas: {
          label: "Nach Bereich",
          items: [
            { tab: "Empfang", note: "Eingang, Tresen und Schaufenster sauber zur Öffnung." },
            { tab: "Arbeitsplätze", note: "Tische und Kontaktpunkte gereinigt ohne Akten zu verschieben." },
            { tab: "Sanitär & Küche", note: "Zuverlässige Hygiene, Verbrauchsmaterial und Frische." },
          ],
        },
        "fin-de-obra": {
          label: "Nach Fläche",
          items: [
            { tab: "Böden", note: "Zementschleier und Feinstaub schonend von Parkett und Fliesen entfernt." },
            { tab: "Neues Bad & Küche", note: "Schutzfolien, Silikon und Fugen an neuen Armaturen gereinigt." },
            { tab: "Türen & Licht", note: "Rahmen, Türen, Schalter und Leuchten frei von Gipsstaub." },
          ],
        },
        cristales: {
          label: "Nach Element",
          items: [
            { tab: "Panoramaglas", note: "Klare Sicht ohne Salzschleier oder Streifen im Sonnenlicht." },
            { tab: "Schienen", note: "Sandfrei gesaugte Führungsschienen für leichtes Gleiten." },
            { tab: "Rollläden", note: "Beidseitig gewaschene Lamellen und klare Glasgeländer." },
          ],
        },
      },
      addedToast: (title) => `${title} zur Anfrage hinzugefügt.`,
    },
    beforeAfter: {
      casePrefix: "Fall",
      toastPrefix: "Vergleich:",
      comparePreset: "Vergleich",
    },
    gallery: {
      prevAria: "Vorheriges Foto",
      nextAria: "Nächstes Foto",
      tapToZoomHint: "Foto antippen zum Vergrößern",
      closeLabel: "Schließen",
    },
    zones: {
      searchPlaceholder: "Ort oder Viertel suchen...",
      searchClearAria: "Suche löschen",
      searchAria: "Ort oder Viertel auf der Karte suchen",
      noMatchText: (q) =>
        `Kein Treffer für "${q}". Versuchen Sie L'Escala, Torroella, Roses oder Girona.`,
      regionBadge: "Alt & Baix Empordà · Costa Brava",
      hqPinLegend: "L'Escala (Basis · alle Leistungen)",
      nearLegend: "Nah (alle Leistungen)",
      farLegend: "Weiter (nur Bauendreinigung)",
      seaLine1: "MITTEL-",
      seaLine2: "MEER",
      selectedToast: (name, only) =>
        `${name}: ${only ? "Nur Bauendreinigung" : "Alle Leistungen verfügbar"}.`,
      bookToast: (name) => `Gebiet gewählt: ${name}. Weiter zu Schritt 2.`,
    },
    booking: {
      stepCounter: (step) => `Schritt ${step} von 3 · ~45 s`,
      resetBtn: "Zurücksetzen",
      resetToast: "Anfrage zurückgesetzt.",
      undoBtn: "Rückgängig",
      wizardSteps: [
        { num: 1, label: "Leistung & Ort" },
        { num: 2, label: "Datum & Details" },
        { num: 3, label: "Ihre Daten" },
      ],
      changeToFinDeObraBtn: "Zu Bauendreinigung wechseln",
      finDeObraAdjustedToast: "Leistung auf Bauendreinigung geändert.",
      continueToStep2: "Weiter zu Datum & Details",
      step2Heading: "Datum & Objektdaten",
      step2Hint: "Optional, hilft uns aber bei der kostenlosen Besichtigung.",
      quickChipsLabel: "Schnelldetails (tippen zum Hinzufügen)",
      chips: [
        "Haustier im Haus",
        "Check-in 17:00 Uhr",
        "Fenster mit Salz",
        "Zweitwohnsitz",
        "Schlüsselübergabe",
      ],
      backBtn: "Zurück",
      continueToStep3: "Letzter Schritt: Ihre Daten",
      step3Hint: "Wir nutzen Ihre Daten nur zur Beantwortung dieser Anfrage.",
      changeBtn: "Ändern",
      phoneSavedPrefix: "✓ Gespeichert als",
      nextStepsHeading: "Wie geht es weiter?",
      nextSteps: [
        {
          n: "1",
          title: "Wir erhalten Ihre Anfrage",
          desc: (s, t) => `${s} in ${t}.`,
        },
        {
          n: "2",
          title: "Antwort innerhalb von 24 Stunden",
          desc: () => "Per Telefon, WhatsApp oder E-Mail für den Termin.",
        },
        {
          n: "3",
          title: "Kostenlose Vorabbesichtigung",
          desc: () => "Festpreis oder Stundensatz vor Beginn vereinbart.",
        },
      ],
      sendAnotherBtn: "Weitere Anfrage senden",
      submittedToast: "Anfrage gesendet! Antwort in unter 24 Stunden.",
      fallbackToast: "Direkt per WhatsApp oder E-Mail senden.",
      offlineToast: "Keine Verbindung; bitte WhatsApp oder E-Mail nutzen.",
      detailsTagPrefix: "Details",
    },
    footer: {
      ctaTitlePart1: "Sprechen wir über Ihr Haus im",
      ctaTitleAccent: "Empordà",
      ctaSubtitle: "Kostenlose Vorabbesichtigung und klares Angebot in 24h.",
      ctaPrimaryBtn: "Besichtigung anfragen",
      monSat: "Mo – Sa",
      adminBtn: "Admin-Bereich",
    },
    draftBar: {
      inProgressPrefix: "Entwurf aktiv · Schritt",
      of3: "von 3",
      resumeBtn: "Fortsetzen",
      dismissAria: "Entwurf verwerfen",
      dismissToast: "Anfrage-Entwurf verworfen.",
      closeToastAria: "Hinweis schließen",
    },
    nav: {
      navAria: "Hauptnavigation",
      mobileNavAria: "Mobile Schnellnavigation",
    },
  },
};

export function getUiStrings(locale: Locale): UiStrings {
  return UI_STRINGS[locale] ?? UI_STRINGS.es;
}
