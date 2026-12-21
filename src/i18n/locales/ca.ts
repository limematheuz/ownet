import { REAL_GOOGLE_REVIEWS } from "../google-reviews";
import type { Dictionary } from "../types";

export const ca: Dictionary = {
  locale: "ca",
  localeLabel: "Català",
  ogLocale: "ca_ES",
  seo: {
    title:
      "Empresa de Neteja a L'Escala, Alt Empordà i Costa Brava | Ownet Serveis de Neteja",
    description:
      "Ownet: empresa professional de neteja a L'Escala i rodalies. Apartaments turístics, llars, oficines i vidres a L'Escala, Sant Martí d'Empúries, Torroella de Montgrí i Sant Pere Pescador. Final d'obra també a Roses, Empuriabrava, Castelló, Figueres i Girona.",
    keywords:
      "empresa de neteja a L'Escala, neteja L'Escala, serveis de neteja L'Escala, empresa de neteja Alt Empordà, neteja Costa Brava, neteja apartaments turístics L'Escala, neteja final d'obra Girona, neteja final d'obra Roses, neteja de vidres L'Escala, Ownet",
  },
  intro: {
    tagline: "Neteja professional que es nota només obrir la porta",
    location: "L'Escala · Alt Empordà · Costa Brava",
    skip: "Salta la intro",
  },
  nav: {
    locationLabel: "Zona activa",
    locationValue: "L'Escala i Costa Brava",
    services: "Serveis",
    beforeAfter: "Abans i Després",
    process: "Com treballem",
    zones: "Zones",
    reviews: "Opinions",
    faq: "Preguntes",
    bookNow: "Reservar cita",
    callNow: "Trucar",
    adminLabel: "Admin",
    skipToContent: "Salta al contingut principal",
    languageMenuLabel: "Canvia l'idioma",
  },
  dock: {
    home: "Inici",
    services: "Serveis",
    beforeAfter: "Resultats",
    gallery: "Galeria",
    process: "Procés",
    zones: "Zones",
    reviews: "Opinions",
    faq: "FAQ",
    more: "Més",
    book: "Reservar",
  },
  social: {
    instagramLabel: "Segueix-nos a Instagram",
    googleMapsCta: "Veure fitxa real a Google Maps",
    addReviewPrompt:
      "Ja coneixes la nostra feina? Afegeix la teva ressenya directament des del web",
  },
  hero: {
    eyebrow: "Empresa de neteja a L'Escala, Alt Empordà i Costa Brava",
    locationChipLabel: "Seu a Carrer de Naintré, L'Escala",
    headlinePart1: "Quin servei de",
    headlineAccent: "neteja",
    headlinePart2: "necessita avui el teu espai?",
    subtitle:
      "Cuidem apartaments turístics, segones residències, llars, locals i finals d'obra. Fem canvis turístics a L'Escala, Sant Martí d'Empúries, Torroella de Montgrí i Sant Pere Pescador, i final d'obra a Roses, Empuriabrava, Castelló, Figueres i Girona.",
    primaryCta: "Reservar cita o pressupost",
    secondaryCta: "Veure abans i després",
    emailHint: "Visita prèvia gratuïta · Resposta en 24h",
    trustBadges: {
      ratingLabel: "5.0/5 ressenyes a Google",
      ecoLabel: "Material i productes inclosos",
      responseLabel: "Resposta en 24h",
      localLabel: "Horari 09:00 – 18:00",
    },
    quickBooker: {
      headerTitle: "Reserva ràpida · Pressupost gratuït",
      headerStatus: "Dilluns a Dissabte · 09:00 – 18:00",
      selectServiceLabel: "1. Tria què necessites netejar",
      frequencyLabel: "2. Freqüència",
      frequencies: [
        { id: "tourist", label: "Canvi turístic" },
        { id: "weekly", label: "Periòdica" },
        { id: "once", label: "Puntual / A fons" },
      ],
      townLabel: "3. Població",
      hoursLabel: "Durada estimada",
      hoursUnit: "hores",
      ctaContinue: "Completar sol·licitud sense compromís",
      instantReplyNote: "Et responem en 24h per concretar la visita",
      zoneRestrictionNote:
        "A Roses, Empuriabrava, Castelló, Figueres i Girona fem exclusivament Final d'Obra. Canvis turístics a L'Escala, Sant Martí, Torroella i Sant Pere Pescador.",
      onlyFinDeObraTag: "Només Final d'Obra",
    },
  },
  servicesSection: {
    eyebrow: "Catàleg de serveis professionals",
    title: "Solucions de neteja a mida a L'Escala i l'Empordà",
    subtitle:
      "Passa el cursor per qualsevol servei per veure què inclou o selecciona'l per omplir directament la teva sol·licitud.",
    filters: {
      all: "Tots els serveis",
      turistico: "Turístic i Vidres",
      hogar: "Llar i Final d'Obra",
      empresas: "Oficines i Locals",
    },
    previewTriggerLabel: "Veure protocol inclòs",
    previewHeading: "Tasques incloses al servei",
    bookServiceCta: "Reservar aquest servei",
    viewDetailLabel: "Detall del servei",
    items: [
      {
        id: "turisticos",
        badge: "Especialitat Costa Brava",
        title: "Apartaments Turístics i Lloguer Vacacional",
        shortDesc:
          "Rotació impecable entre hostes: preparació de llits, desinfecció de cuina i banys, i avís al propietari si detectem algun desperfecte.",
        fullDesc:
          "Col·laborem amb propietaris i agències exclusivament a L'Escala, Sant Martí d'Empúries, Torroella de Montgrí i Sant Pere Pescador, deixant l'allotjament a punt per a entrades a partir de les 17:00h.",
        frequencyLabel: "Per reserva / Temporada",
        idealFor:
          "L'Escala, Sant Martí d'Empúries, Torroella de Montgrí i Sant Pere Pescador",
        tasks: [
          "Canvi i preparació de llits amb acabat hoteler",
          "Desinfecció completa de banys, mampares i cuina",
          "Ventilació i posada a punt per a entrades des de les 17:00h",
          "Avís al propietari si detectem algun desperfecte",
        ],
        seoKeywords: [
          "neteja apartaments turístics L'Escala",
          "neteja lloguer vacacional Costa Brava",
        ],
      },
      {
        id: "hogares",
        badge: "Residencial i 2a Residència",
        title: "Neteja de la Llar i Segones Residències",
        shortDesc:
          "La teva casa a L'Escala a punt abans que arribis o mantinguda periòdicament pel mateix equip de confiança.",
        fullDesc:
          "Servei flexible puntual o periòdic per a habitatges habituals, xalets a Montgó o cases d'estiueig a L'Escala, Sant Martí, Torroella i Sant Pere Pescador.",
        frequencyLabel: "Setmanal · Quinzenal · Puntual",
        idealFor: "Famílies i segones residències a la zona",
        tasks: [
          "Neteja a fons d'habitacions, menjadors i terrasses",
          "Desgreixatge de cuina, forn, campana i electrodomèstics",
          "Productes professionals adequats a cada superfície",
          "Posada a punt integral abans de temporada alta",
        ],
        seoKeywords: ["neteja a domicili L'Escala", "neteja segones residències"],
      },
      {
        id: "oficinas",
        badge: "Negocis i Comerços",
        title: "Oficines, Botigues i Locals Comercials",
        shortDesc:
          "Ens adaptem al teu horari comercial perquè el teu equip i clients trobin un espai net, saludable i endreçat.",
        fullDesc:
          "Manteniment diari o setmanal per a botigues, despatxos, clíniques i oficines a L'Escala i voltants sense interrompre la teva activitat.",
        frequencyLabel: "Diària · Alterna · Setmanal",
        idealFor: "Botigues, oficines, clíniques i despatxos",
        tasks: [
          "Higienització de taules de treball, taulells i pantalles",
          "Neteja i desinfecció periòdica de lavabos",
          "Tractament específic de terres (parquet, gres, microciment)",
          "Aparadors impecables abans d'obrir al públic",
        ],
        seoKeywords: ["neteja oficines L'Escala", "neteja locals Alt Empordà"],
      },
      {
        id: "fin-de-obra",
        badge: "Cobertura Ampliada",
        title: "Neteja Final d'Obra i Reformes",
        shortDesc:
          "Eliminem pols fina de guix, restes de pintura, silicona i ciment sense ratllar superfícies noves ni tancaments.",
        fullDesc:
          "Després d'una obra nova o reforma integral a L'Escala, Sant Martí, Torroella, Sant Pere Pescador, Roses, Empuriabrava, Castelló, Figueres o Girona, fem una neteja tècnica profunda per lliurar l'habitatge a punt per entrar-hi a viure.",
        frequencyLabel: "Servei intensiu clau en mà",
        idealFor: "Particulars, arquitectes, constructors i immobiliàries",
        tasks: [
          "Aspirat industrial de pols fina a parets, sostres i guies",
          "Retirada segura de restes de pintura, ciment i silicona",
          "Neteja profunda de juntes, rajoles i sanitaris nous",
          "Posada a punt completa de marcs, persianes i finestrals",
        ],
        seoKeywords: ["neteja final d'obra L'Escala", "neteja post reforma Girona"],
      },
      {
        id: "cristales",
        badge: "Especial Anti-Salnitre",
        title: "Vidres, Finestrals i Persianes",
        shortDesc:
          "Acabat transparent davant del mar: eliminem el salnitre marí, la calç i la sorra acumulada en vidres i persianes.",
        fullDesc:
          "Viure vora el Mediterrani requereix un tractament específic contra el salnitre. Deixem grans finestrals, baranes de vidre i persianes com nous.",
        frequencyLabel: "Puntual o manteniment periòdic",
        idealFor: "Àtics davant del mar, xalets, terrasses i aparadors",
        tasks: [
          "Eliminació de salnitre marí i marques de pluja",
          "Neteja de guies, perfils d'alumini i mosquiteres",
          "Rentat a fons de lames de persianes interiors i exteriors",
          "Baranes de vidre en terrasses i aparadors comercials",
        ],
        seoKeywords: ["neteja de vidres L'Escala", "neteja persianes Costa Brava"],
      },
    ],
  },
  beforeAfterSection: {
    eyebrow: "Resultats visibles a l'instant",
    title: "Arrossega i comprova la diferència Ownet",
    dragHint: "Arrossega la barra central o fes servir les fletxes del teclat",
    sliderAriaLabel: "Comparador interactiu abans i després de neteja",
    ctaPrompt: "Vull aquest resultat a la meva propietat",
    metricSuppliesTitle: "Material i productes inclosos",
    metricHoursLabel: "Dilluns a Dissabte · Equip local",
    cases: [
      {
        id: "coastal",
        tabLabel: "Salnitre i Vidres Davant del Mar",
        locationTag: "Passeig Marítim · L'Escala",
        title: "Finestral panoràmic amb salnitre marí i terrassa",
        description:
          "Eliminació total del tel blanquinós de salnitre, calç en vidres corredissos, sorra a les guies i recuperació de la brillantor del paviment.",
        beforeLabel: "Abans · Salnitre i pols",
        afterLabel: "Després · Vidre transparent",
        durationStat: "3.5 h · Equip de 2",
        ecoStat: "Tractament professional anti-calç",
        beforeImg: "/images/ba-coastal-before.jpg",
        afterImg: "/images/ba-coastal-after.jpg",
        beforeAlt:
          "Sala davant del mar a L'Escala abans de netejar amb salnitre als vidres",
        afterAlt:
          "Sala davant del mar a L'Escala després de la neteja d'Ownet amb vidres totalment transparents",
      },
      {
        id: "obra",
        tabLabel: "Final d'Obra i Reforma",
        locationTag: "Sant Martí d'Empúries",
        title: "Cuina i sala després d'una reforma integral",
        description:
          "Retirada de pols fina de guix, restes de cinta de pintor, taques de morter al terra i neteja profunda de taulells.",
        beforeLabel: "Abans · Pols d'obra",
        afterLabel: "Després · Llest per estrenar",
        durationStat: "6 h · Equip de 3",
        ecoStat: "Productes específics per a obra",
        beforeImg: "/images/ba-obra-before.jpg",
        afterImg: "/images/ba-obra-after.jpg",
        beforeAlt: "Cuina reformada coberta de pols blanca d'obra abans de netejar",
        afterAlt: "Cuina reformada a Sant Martí d'Empúries impecable després d'Ownet",
      },
      {
        id: "turistico",
        tabLabel: "Rotació Apartament Turístic",
        locationTag: "Riells · L'Escala",
        title: "Posada a punt per a entrades a partir de les 17:00h",
        description:
          "Després de la sortida d'hostes a les 11:00h, deixem l'apartament a punt per a entrades a partir de les 17:00h: roba de llit tensada, desinfecció total i ambient fresc.",
        beforeLabel: "Abans · Check-out 11:00h",
        afterLabel: "Després · Entrades 17:00h",
        durationStat: "2.5 h · Puntualitat garantida",
        ecoStat: "Higiene completa d'habitacions",
        beforeImg: "/images/ba-turistico-before.jpg",
        afterImg: "/images/ba-turistico-after.jpg",
        beforeAlt: "Dormitori turístic després de sortida d'hostes",
        afterAlt: "Dormitori turístic preparat per a entrades a partir de les 17:00h per Ownet",
      },
    ],
  },
  gallerySection: {
    eyebrow: "Galeria de treballs reals",
    title: "Últimes neteges realitzades a L'Escala i l'Empordà",
    subtitle:
      "Fotografies reals pujades directament pel nostre equip després de cada entrega.",
    emptyState:
      "Properament afegirem noves fotografies dels nostres darrers treballs des del panell de gestió.",
  },
  processSection: {
    eyebrow: "Mètode clar, proper i sense sorpreses",
    title: "Com organitzem cada servei pas a pas",
    subtitle:
      "Un tracte directe, clar i sense sorpreses des del primer contacte fins a l'entrega del teu espai.",
    valueCard: {
      badge: "Visita prèvia gratuïta",
      title: "Pressupost fix o per hores? Ho valorem amb tu",
      subtitle:
        "Sempre visitem el teu habitatge o local abans de donar preu per recomanar-te l'opció més justa:",
      modes: [
        {
          id: "fixed",
          tabLabel: "Pressupost fix",
          title: "Preu tancat abans de començar",
          description:
            "Després de veure l'estat i els metres reals de l'espai, acordem un import fix tancat que no canvia en acabar la feina.",
          idealFor: "Ideal per a Final d'Obra, posades a punt i canvis turístics",
        },
        {
          id: "hourly",
          tabLabel: "Per hores",
          title: "Flexibilitat segons el temps real",
          description:
            "Si prefereixes centrar-te en zones concretes o un manteniment puntual, facturem només les hores treballades per l'equip.",
          idealFor: "Ideal per a neteges de la llar, oficines i manteniments",
        },
      ],
      promises: [
        "Material i productes professionals adequats a cada superfície inclosos",
        "Horari de dilluns a dissabte de 09:00 a 18:00 · Resposta en 24h",
        "Tracte proper i directe en Català i Castellà sense intermediaris",
      ],
      ctaLabel: "Sol·licitar visita prèvia gratuïta",
    },
    steps: [
      {
        step: "01",
        statusPill: "24h",
        title: "Ens escrius o ens truques",
        description:
          "Indica el tipus d'espai, la població i el servei al formulari o truca'ns directament. Et responem en 24h.",
        detail: "Atenció telefònica directa en Català i Castellà.",
      },
      {
        step: "02",
        statusPill: "Visita presencial",
        title: "Visita prèvia per valorar el treball real",
        description:
          "Abans de donar un preu final, sempre visitem la casa o local per veure'n l'estat. Acordem si es treballa per hores (el preu varia segons el temps real) o amb pressupost fix tancat (no varia).",
        detail: "Transparència total abans de començar.",
      },
      {
        step: "03",
        statusPill: "Material inclòs",
        title: "Venim amb material professional",
        description:
          "El nostre equip propi porta productes professionals adequats a cada superfície i maquinària específica per a cada feina.",
        detail: "No has de comprar ni emmagatzemar res.",
      },
      {
        step: "04",
        statusPill: "Entrega neta",
        title: "Espai a punt per gaudir o rebre hostes",
        description:
          "Deixem l'habitatge llest per entrar-hi a viure o, en canvis turístics a L'Escala, Sant Martí, Torroella i Sant Pere, preparat per a entrades des de les 17:00h.",
        detail: "Possibilitat de manteniment periòdic segons calendari.",
      },
    ],
  },
  zonesSection: {
    eyebrow: "Cobertura local · L'Escala i rodalies",
    title: "On treballem i quins serveis oferim a cada zona",
    subtitle:
      "La nostra seu és a Carrer de Naintré (L'Escala). Diferenciem clarament les poblacions amb servei integral i canvis turístics de les que atenem exclusivament per a Final d'Obra.",
    hoverPinHint: "Clica a cada municipi per veure els serveis disponibles i el temps d'arribada",
    hqBadge: "Seu central Ownet",
    responsePrefix: "Arribada aprox.:",
    neighborhoodsPrefix: "Zones habituals:",
    bookInZoneCta: "Demanar cita en aquesta zona",
    viewZonePageCta: "Veure detalls de la zona",
    onlyFinDeObraBadge: "Només Final d'Obra i Reformes",
    touristAllowedBadge: "Tots els serveis + Canvis turístics",
    onlyFinDeObraNote:
      "En aquest municipi fem exclusivament neteja de Final d'Obra i Reformes (no fem canvis turístics).",
    touristAllowedNote:
      "Cobertura completa: canvis turístics (entrades des de 17:00h), llars, oficines, vidres i final d'obra.",
    spainCoverageNote:
      "Canvis turístics només a L'Escala, Sant Martí d'Empúries, Torroella de Montgrí i Sant Pere Pescador. Final d'obra també a Roses, Empuriabrava, Castelló, Figueres i Girona.",
  },
  reviewsSection: {
    eyebrow: "Ressenyes reals de clients",
    title: "Què en diuen els nostres clients a Google i la web",
    subtitle:
      "Valoració de 5.0 estrelles a Google Maps per clients reals de L'Escala i la Costa Brava. Has treballat amb nosaltres? Deixa la teva opinió.",
    pauseLabel: "Pausa el carrusel de ressenyes",
    playLabel: "Reprèn el carrusel de ressenyes",
    googleBadge: "Ressenya de Google",
    writeReviewBtn: "Afegir ressenya",
    modalTitle: "Comparteix la teva experiència amb Ownet",
    modalSubtitle:
      "Explica'ns la teva experiència amb el nostre equip a L'Escala i la Costa Brava.",
    nameLabel: "El teu nom",
    townLabel: "Població",
    serviceLabel: "Servei realitzat",
    ratingLabel: "Puntuació",
    commentLabel: "El teu comentari",
    submitReviewBtn: "Enviar ressenya",
    submittingBtn: "Enviant...",
    reviewPendingSuccess:
      "Moltes gràcies per la teva valoració! La teva ressenya s'ha enviat correctament.",
    closeBtn: "Tancar",
    items: [...REAL_GOOGLE_REVIEWS],
  },
  bookingSection: {
    eyebrow: "Reserva la teva visita o demana pressupost gratuït",
    title: "Parlem del teu espai: et responem en 24h",
    subtitle:
      "Omple el formulari i et contactarem en 24h per concretar la visita prèvia gratuïta i valorar el pressupost.",
    directEmailLabel: "Correu directe",
    directPhoneLabel: "Atenció directa (CA / ES)",
    hoursLabel: "Dilluns a Dissabte · 09:00 – 18:00",
    guaranteeTitle: "Així treballem a Ownet",
    guaranteePoints: [
      "Resposta garantida en 24h",
      "Visita prèvia abans de tancar pressupost (per hores o preu fix)",
      "Material i productes professionals adequats inclosos",
      "Atenció personal i telefònica en Català i Castellà (web i formulari disponibles en 5 idiomes)",
    ],
    zoneRestrictionAlert:
      "Avís de cobertura: a Roses, Empuriabrava, Castelló d'Empúries, Figueres i Girona fem exclusivament Final d'Obra. Els canvis turístics només a L'Escala, Sant Martí d'Empúries, Torroella de Montgrí i Sant Pere Pescador.",
    form: {
      step1Legend: "1. Quin servei necessites?",
      step2Legend: "2. Detalls de la sol·licitud i contacte",
      nameLabel: "Nom complet",
      namePlaceholder: "Ex. Marta Puig",
      emailLabel: "El teu correu electrònic",
      emailPlaceholder: "nom@correu.cat",
      phoneLabel: "Telèfon o WhatsApp",
      phonePlaceholder: "+34 600 000 000",
      townLabel: "Població / Zona",
      townPlaceholder: "Ex. L'Escala, Sant Martí, Torroella, Sant Pere...",
      dateLabel: "Data preferida (aprox.)",
      frequencyLabel: "Freqüència desitjada",
      frequencies: [
        { value: "Puntual / Una vegada", label: "Puntual / Una sola vegada" },
        { value: "Setmanal / Quinzenal", label: "Setmanal o quinzenal" },
        { value: "Canvi turístic", label: "Canvi apartaments turístics" },
        { value: "Oficina o local", label: "Manteniment oficina o local" },
      ],
      sizeLabel: "Mida aproximada de l'espai",
      sizes: [
        { value: "Apartament (< 70 m²)", label: "Apartament / Estudi (< 70 m²)" },
        { value: "Habitatge (70 - 130 m²)", label: "Pis o casa (70 – 130 m²)" },
        { value: "Casa / Vil·la (> 130 m²)", label: "Casa gran o vil·la (> 130 m²)" },
        { value: "Oficina, local o final d'obra", label: "Oficina, local o final d'obra" },
      ],
      messageLabel: "Explica'ns qualsevol detall útil",
      messagePlaceholder:
        "Ex. Nombre de banys, terrassa amb vidres, tipus d'obra feta...",
      submitBtn: "Enviar sol·licitud de pressupost",
      submittingBtn: "Enviant sol·licitud...",
      mailtoFallbackBtn: "Obrir directament a la meva app de correu",
      whatsappBtn: "Enviar també per WhatsApp",
      privacyNote:
        "Les teves dades només es fan servir per respondre la teva sol·licitud i concertar la visita prèvia.",
      successTitle: "Sol·licitud enviada a Ownet!",
      successBody:
        "Hem rebut les teves dades correctament. Et respondrem en 24h per coordinar la visita prèvia.",
      errorTitle: "Enviament directe pel teu correu a punt",
      errorBody:
        "Hem preparat el teu missatge complet. Fes clic a sota per enviar-lo des del teu correu o per WhatsApp.",
      validationRequired: "Si us plau, omple aquest camp per poder respondre't.",
      validationEmail: "Introdueix un correu electrònic vàlid.",
    },
  },
  faqSection: {
    eyebrow: "Preguntes freqüents",
    title: "Tot clar abans de començar",
    subtitle:
      "Resolem els dubtes més habituals sobre preus, zones i reserves a L'Escala i rodalies.",
    contactCard: {
      title: "Tens algun altre dubte sobre el teu espai?",
      body: "Atenció personal i telefònica en Català i Castellà de dilluns a dissabte (09:00 – 18:00) o per escrit a través del formulari.",
      ctaBook: "Demanar visita gratuïta",
      ctaCall: "Trucar ara",
    },
    items: [
      {
        question: "Com calculeu el preu d'un servei de neteja?",
        answer:
          "Sempre fem una visita prèvia presencial a l'immoble per valorar-ne l'estat real. Després acordem si es fa per hores (variable segons el temps) o amb pressupost fix tancat (no canvia).",
      },
      {
        question: "A quins pobles feu canvis turístics i on feu Final d'Obra?",
        answer:
          "Fem tots els serveis, inclosos canvis turístics (entrades a partir de les 17:00h), a L'Escala, Sant Martí d'Empúries, Torroella de Montgrí i Sant Pere Pescador. A Roses, Empuriabrava, Castelló, Figueres i Girona fem exclusivament Final d'Obra.",
      },
      {
        question: "Porteu vosaltres els productes i estris de neteja?",
        answer:
          "Sí. Venim amb productes professionals adequats a cada superfície i l'equipament necessari.",
      },
      {
        question: "Quin és el vostre horari i en quins idiomes ateneu?",
        answer:
          "Treballem de dilluns a dissabte de 09:00 a 18:00 i responem correus en 24h. L'atenció personal i telefònica és en Català i Castellà; el formulari web està disponible en 5 idiomes.",
      },
      {
        question: "Com elimineu el salnitre dels vidres davant del mar?",
        answer:
          "Fem servir tècniques professionals i productes específics desincrustants que dissolen el salnitre marí sense malmetre els perfils d'alumini.",
      },
    ],
  },
  footer: {
    tagline:
      "Empresa familiar de neteja professional a L'Escala, Alt Empordà i Costa Brava.",
    servicesHeading: "Serveis a L'Escala",
    zonesHeading: "Zones de cobertura",
    contactHeading: "Contacte directe",
    languagesHeading: "Idiomes web",
    rights: "Tots els drets reservats.",
    seoFootnote:
      "Ownet · Empresa de neteja a L'Escala (Carrer de Naintré, 98-100, 17130, Girona) · Apartaments turístics, llars, oficines, vidres i final d'obra.",
  },
};
