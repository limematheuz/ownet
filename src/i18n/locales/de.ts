import { REAL_GOOGLE_REVIEWS } from "../google-reviews";
import type { Dictionary } from "../types";

export const de: Dictionary = {
  locale: "de",
  localeLabel: "Deutsch",
  ogLocale: "de_DE",
  seo: {
    title:
      "Reinigungsfirma in L'Escala & Costa Brava, Spanien | Ownet Reinigungsservice",
    description:
      "Ownet: professionelle Reinigungsfirma in L'Escala, Sant Martí d'Empúries, Torroella de Montgrí und Sant Pere Pescador. Bauendreinigung auch in Roses, Empuriabrava, Castelló, Figueres und Girona.",
    keywords:
      "Reinigungsfirma L'Escala, Reinigungsservice Costa Brava Spanien, Ferienwohnung Reinigung L'Escala, Bauendreinigung Roses Empuriabrava Figueres Girona, Fensterreinigung L'Escala, Ownet",
  },
  intro: {
    tagline: "Spürbare Sauberkeit vom ersten Moment an",
    location: "L'Escala · Alt Empordà · Costa Brava",
    skip: "Intro überspringen",
  },
  nav: {
    locationLabel: "Einsatzgebiet",
    locationValue: "L'Escala & Costa Brava",
    services: "Leistungen",
    beforeAfter: "Vorher / Nachher",
    process: "Ablauf",
    zones: "Regionen",
    reviews: "Bewertungen",
    faq: "FAQ",
    bookNow: "Termin buchen",
    callNow: "Anrufen",
    adminLabel: "Admin",
    skipToContent: "Zum Hauptinhalt springen",
    languageMenuLabel: "Sprache wechseln",
  },
  dock: {
    home: "Start",
    services: "Leistungen",
    beforeAfter: "Ergebnis",
    gallery: "Galerie",
    process: "Ablauf",
    zones: "Regionen",
    reviews: "Bewertungen",
    faq: "FAQ",
    more: "Mehr",
    book: "Buchen",
  },
  social: {
    instagramLabel: "Folgen Sie uns auf Instagram",
    googleMapsCta: "Auf Google Maps ansehen",
    addReviewPrompt:
      "Kennen Sie unsere Arbeit bereits? Fügen Sie Ihre Bewertung direkt hier hinzu",
  },
  hero: {
    eyebrow: "Reinigungsfirma in L'Escala, Alt Empordà & Costa Brava",
    locationChipLabel: "Sitz: Carrer de Naintré, L'Escala",
    headlinePart1: "Welche",
    headlineAccent: "Reinigung",
    headlinePart2: "braucht Ihre Immobilie heute?",
    subtitle:
      "Ferienwohnungen, Privathaushalte, Büros, Fenster und Bauendreinigung. Gästewechsel in L'Escala, Sant Martí d'Empúries, Torroella de Montgrí und Sant Pere Pescador. Bauendreinigung auch in Roses, Empuriabrava, Castelló, Figueres und Girona.",
    primaryCta: "Termin oder Angebot anfordern",
    secondaryCta: "Vorher / Nachher ansehen",
    emailHint: "Kostenlose Vor-Ort-Besichtigung · Antwort in 24 Std.",
    trustBadges: {
      ratingLabel: "5.0/5 Google-Bewertungen",
      ecoLabel: "Material & Mittel inklusive",
      responseLabel: "Antwort in 24 Std.",
      localLabel: "Öffnungszeiten 09:00 – 18:00",
    },
    quickBooker: {
      headerTitle: "Schnellanfrage · Kostenlos",
      headerStatus: "Montag bis Samstag · 09:00 – 18:00",
      selectServiceLabel: "1. Reinigungsart wählen",
      frequencyLabel: "2. Rhythmus",
      frequencies: [
        { id: "tourist", label: "Gästewechsel" },
        { id: "weekly", label: "Regelmäßig" },
        { id: "once", label: "Einmalig / Grundreinigung" },
      ],
      townLabel: "3. Ort",
      hoursLabel: "Geschätzte Dauer",
      hoursUnit: "Stunden",
      ctaContinue: "Unverbindlich anfragen",
      instantReplyNote: "Antwort in 24 Std. zur Besichtigungsabsprache",
      zoneRestrictionNote:
        "In Roses, Empuriabrava, Castelló, Figueres & Girona bieten wir ausschließlich Bauendreinigung an. Gästewechsel in L'Escala, Sant Martí, Torroella & Sant Pere Pescador.",
      onlyFinDeObraTag: "Nur Bauendreinigung",
    },
  },
  servicesSection: {
    eyebrow: "Unsere Reinigungsleistungen",
    title: "Maßgeschneiderte Sauberkeit für Ihre Immobilie in Spanien",
    subtitle:
      "Fahren Sie über eine Leistungskarte für unsere Checkliste oder wählen Sie einen Service direkt zur Anfrage aus.",
    filters: {
      all: "Alle Leistungen",
      turistico: "Ferienobjekte & Glas",
      hogar: "Haus & Bauendreinigung",
      empresas: "Büros & Gewerbe",
    },
    previewTriggerLabel: "Checkliste ansehen",
    previewHeading: "Enthaltene Leistungen",
    bookServiceCta: "Diesen Service anfragen",
    viewDetailLabel: "Leistungsdetails",
    items: [
      {
        id: "turisticos",
        badge: "Ferienvermietung Spezial",
        title: "Ferienwohnungen & Gästewechsel",
        shortDesc:
          "Zuverlässiger Wechsel zwischen Abreise und Anreise: Betten beziehen, Bad- & Küchendesinfektion sowie Meldung bei Schäden.",
        fullDesc:
          "Ausschließlich in L'Escala, Sant Martí d'Empúries, Torroella de Montgrí und Sant Pere Pescador – pünktlich für Gästeanreisen ab 17:00 Uhr.",
        frequencyLabel: "Pro Buchung / Saison",
        idealFor:
          "L'Escala, Sant Martí d'Empúries, Torroella de Montgrí & Sant Pere Pescador",
        tasks: [
          "Sorgfältiges Beziehen der Betten & Wäschevorbereitung",
          "Gründliche Desinfektion von Bädern, Duschen und Küche",
          "Lüften und Vorbereitung für Anreisen ab 17:00 Uhr",
          "Sofortige Info an Eigentümer bei festgestellten Schäden",
        ],
        seoKeywords: ["Ferienwohnung Reinigung L'Escala", "Gästewechsel Costa Brava"],
      },
      {
        id: "hogares",
        badge: "Privat & Zweitwohnsitz",
        title: "Ferienhäuser, Villen & Privathaushalte",
        shortDesc:
          "Kommen Sie in ein frisch gelüftetes, blitzsauberes Haus oder genießen Sie regelmäßige Pflege.",
        fullDesc:
          "Saisonvorbereitung oder laufende Unterhaltsreinigung in L'Escala, Sant Martí, Torroella und Sant Pere Pescador.",
        frequencyLabel: "Wöchentlich · Monatlich · Vor Anreise",
        idealFor: "Zweitwohnsitze, Ferienvillen & Familien",
        tasks: [
          "Tiefenreinigung von Schlafzimmern, Wohnräumen & Terrassen",
          "Küchenentfettung inkl. Backofen, Dunstabzug & Geräten",
          "Professionelle Produkte passend für jede Oberfläche",
          "Öffnen und Vorbereitung vor Ihrem Urlaub",
        ],
        seoKeywords: ["Ferienhaus Reinigung Costa Brava", "Hausreinigung L'Escala"],
      },
      {
        id: "oficinas",
        badge: "Büro & Einzelhandel",
        title: "Büros, Praxen & Geschäftsräume",
        shortDesc:
          "Reinigung abgestimmt auf Ihre Öffnungszeiten für ein hygienisches Arbeitsumfeld.",
        fullDesc:
          "Tägliche oder wöchentliche Reinigung für Geschäfte, Kanzleien, Praxen und Büros in L'Escala und Umgebung.",
        frequencyLabel: "Täglich · Wöchentlich",
        idealFor: "Geschäfte, Büros, Praxen & Agenturen",
        tasks: [
          "Hygienische Reinigung von Schreibtischen und Verkaufstheken",
          "Regelmäßige Sanitär- und Sozialraumreinigung",
          "Materialgerechte Bodenpflege (Parkett, Naturstein, Fliesen)",
          "Streifenfreie Schaufenster vor Ladenöffnung",
        ],
        seoKeywords: ["Büroreinigung L'Escala", "Geschäftsreinigung Empordà"],
      },
      {
        id: "fin-de-obra",
        badge: "Erweiterte Abdeckung",
        title: "Bauendreinigung & Renovierungsreinigung",
        shortDesc:
          "Restlose Entfernung von feinem Gipsstaub, Farbspritzern, Silikon und Zementschleier ohne Kratzer auf neuen Oberflächen.",
        fullDesc:
          "Feinreinigung nach Umbau oder Sanierung in L'Escala, Sant Martí, Torroella, Sant Pere Pescador, Roses, Empuriabrava, Castelló, Figueres und Girona.",
        frequencyLabel: "Schlüsselfertige Intensivreinigung",
        idealFor: "Eigentümer, Architekten, Bauträger & Makler",
        tasks: [
          "Industrieabsaugung von Feinstaub an Wänden, Decken & Schienen",
          "Schonendes Entfernen von Farb-, Kleber-, Zement- & Silikonresten",
          "Grundreinigung neuer Fliesen, Fugen und Badarmaturen",
          "Komplettreinigung von Rahmen, Rollläden und Fensterfronten",
        ],
        seoKeywords: [
          "Bauendreinigung Costa Brava",
          "Bauendreinigung Roses Empuriabrava Figueres Girona",
        ],
      },
      {
        id: "cristales",
        badge: "Anti-Meersalz Pflege",
        title: "Fenster, Panoramaglas & Rollläden",
        shortDesc:
          "Freier Meerblick ohne Grauschleier: wir beseitigen Meersalzablagerungen, Kalk und Sand aus Glasfronten und Rollläden.",
        fullDesc:
          "Direkt am Meer in L'Escala reinigen wir Glasfronten, Glasgeländer und Rollläden streifenfrei.",
        frequencyLabel: "Einmalig oder regelmäßig",
        idealFor: "Meerblick-Wohnungen, Villen, Terrassen & Schaufenster",
        tasks: [
          "Entfernung von Meersalzfilm und Sandregen-Spuren",
          "Reinigung von Laufschienen, Alurahmen & Fliegengittern",
          "Gründliches Waschen von Rollladenlamellen innen & außen",
          "Glasbrüstungen auf Terrassen und Schaufenster",
        ],
        seoKeywords: ["Fensterreinigung L'Escala", "Rollladenreinigung Costa Brava"],
      },
    ],
  },
  beforeAfterSection: {
    eyebrow: "Sichtbare Ergebnisse in Echtzeit",
    title: "Ziehen Sie den Regler für den Ownet-Vergleich",
    dragHint: "Mittlere Leiste ziehen oder Pfeiltasten verwenden",
    sliderAriaLabel: "Interaktiver Vorher-Nachher-Vergleichsregler",
    ctaPrompt: "Dieses Ergebnis für meine Immobilie anfragen",
    metricSuppliesTitle: "Material & Mittel inklusive",
    metricHoursLabel: "Montag bis Samstag · Lokales Team",
    cases: [
      {
        id: "coastal",
        tabLabel: "Meersalz & Meerblick-Glasfront",
        locationTag: "Meerespromenade · L'Escala",
        title: "Panoramaschiebetüren mit weißem Meersalzschleier",
        description:
          "Vollständige Lösung von Salz- und Kalkbelägen auf großen Glasflächen, Sandentfernung aus den Schienen und frischer Glanz auf dem Steinboden.",
        beforeLabel: "Vorher · Meersalz & Staub",
        afterLabel: "Nachher · Kristallklares Glas",
        durationStat: "3.5 Std. · 2er-Team",
        ecoStat: "Professioneller Kalk- & Salzlöser",
        beforeImg: "/images/ba-coastal-before.jpg",
        afterImg: "/images/ba-coastal-after.jpg",
        beforeAlt: "Wohnzimmer am Meer in L'Escala mit Salzschleier auf den Fenstern vor der Reinigung",
        afterAlt: "Wohnzimmer am Meer in L'Escala mit glasklaren Fenstern nach der Reinigung durch Ownet",
      },
      {
        id: "obra",
        tabLabel: "Bauendreinigung nach Umbau",
        locationTag: "Sant Martí d'Empúries",
        title: "Küche und Wohnbereich nach Komplettsanierung",
        description:
          "Beseitigung von feinem weißen Baustaub, Abklebebandresten, Mörtelspuren am Boden und gründliche Reinigung aller Arbeitsflächen.",
        beforeLabel: "Vorher · feiner Baustaub",
        afterLabel: "Nachher · Bezugsfertig",
        durationStat: "6 Std. · 3er-Team",
        ecoStat: "Spezialmittel für Bauendreinigung",
        beforeImg: "/images/ba-obra-before.jpg",
        afterImg: "/images/ba-obra-after.jpg",
        beforeAlt: "Frisch renovierte Küche voller Baustaub vor der Endreinigung",
        afterAlt: "Strahlend saubere Küche nach der Bauendreinigung durch Ownet",
      },
      {
        id: "turistico",
        tabLabel: "Ferienwohnung Gästewechsel",
        locationTag: "Riells · L'Escala",
        title: "Bereit für Gästeanreisen ab 17:00 Uhr",
        description:
          "Nach Abreise um 11:00 Uhr bereiten wir die Wohnung makellos für Anreisen ab 17:00 Uhr vor.",
        beforeLabel: "Vorher · Abreise 11:00",
        afterLabel: "Nachher · Anreise 17:00",
        durationStat: "2.5 Std. · Pünktlich",
        ecoStat: "Vollständige Raumhygiene",
        beforeImg: "/images/ba-turistico-before.jpg",
        afterImg: "/images/ba-turistico-after.jpg",
        beforeAlt: "Schlafzimmer einer Ferienwohnung nach Abreise der Gäste",
        afterAlt: "Schlafzimmer einer Ferienwohnung bereit für 17:00 Uhr Anreise",
      },
    ],
  },
  gallerySection: {
    eyebrow: "Bildergalerie echter Einsätze",
    title: "Aktuelle Reinigungen in L'Escala & im Empordà",
    subtitle:
      "Echte Fotos direkt von unserem Team nach abgeschlossenen Aufträgen.",
    emptyState:
      "Neue Einsatzfotos erscheinen hier in Kürze über unser Admin-Panel.",
  },
  processSection: {
    eyebrow: "Klar, persönlich & ohne Überraschungen",
    title: "So organisieren wir jeden Einsatz",
    subtitle:
      "Direkter, ehrlicher Kontakt von der ersten Anfrage bis zur Übergabe.",
    valueCard: {
      badge: "Kostenlose Besichtigung",
      title: "Festpreis oder nach Stunden? Gemeinsam geklärt",
      subtitle:
        "Vor jedem Angebot besichtigen wir Ihre Immobilie persönlich, um die fairste Option zu empfehlen:",
      modes: [
        {
          id: "fixed",
          tabLabel: "Festpreis",
          title: "Verbindlicher Preis vorab",
          description:
            "Nach Prüfung von Zustand und Größe vereinbaren wir einen Festpreis, der sich nach Abschluss nicht mehr ändert.",
          idealFor: "Ideal für Bauendreinigung, Grundreinigung & Gästewechsel",
        },
        {
          id: "hourly",
          tabLabel: "Nach Stunden",
          title: "Flexibel nach realem Aufwand",
          description:
            "Für gezielte Bereiche oder kleinere Einsätze rechnen wir genau die tatsächlich geleisteten Stunden ab.",
          idealFor: "Ideal für Haushalte, Büros & laufende Pflege",
        },
      ],
      promises: [
        "Auf jede Oberfläche abgestimmte Profi-Produkte & Geräte inklusive",
        "Montag bis Samstag, 09:00 – 18:00 · Antwort in 24 Std.",
        "Direkter Familienbetrieb auf Spanisch & Katalanisch",
      ],
      ctaLabel: "Kostenlose Besichtigung anfragen",
    },
    steps: [
      {
        step: "01",
        statusPill: "24 Std.",
        title: "Anfrage senden oder anrufen",
        description:
          "Wählen Sie Reinigungsart und Ort im Formular oder rufen Sie uns an. Wir antworten in 24 Std.",
        detail: "Telefonischer Kontakt auf Spanisch und Katalanisch.",
      },
      {
        step: "02",
        statusPill: "Vor-Ort-Besuch",
        title: "Persönliche Besichtigung vor dem Angebot",
        description:
          "Vor einem Endpreis besichtigen wir die Immobilie immer vor Ort. Gemeinsam klären wir, ob nach Stunden (variabel je nach Aufwand) oder zum festen Pauschalpreis (unverändert) abgerechnet wird.",
        detail: "Volle Klarheit zwischen Stunden- und Festpreis.",
      },
      {
        step: "03",
        statusPill: "Material inklusive",
        title: "Reinigung mit eigenem Profi-Equipment",
        description:
          "Unser Team bringt sämtliche auf die Oberflächen abgestimmten Profi-Produkte und Geräte selbst mit.",
        detail: "Sie müssen nichts einkaufen oder lagern.",
      },
      {
        step: "04",
        statusPill: "Saubere Übergabe",
        title: "Bereit zum Wohnen oder für Gäste",
        description:
          "Jedes Objekt wird bezugsfertig übergeben – bei Gästewechseln (L'Escala, Sant Martí, Torroella, Sant Pere) pünktlich ab 17:00 Uhr.",
        detail: "Regelmäßige Pflegetermine nach Wunsch möglich.",
      },
    ],
  },
  zonesSection: {
    eyebrow: "Einsatzgebiet · L'Escala & Umgebung",
    title: "Wo wir arbeiten und welche Leistungen gelten",
    subtitle:
      "Von Carrer de Naintré (L'Escala) aus bieten wir Komplettservice inkl. Gästewechsel im nahen Umkreis sowie Bauendreinigung in weiteren Städten.",
    hoverPinHint: "Klicken Sie auf einen Ort für verfügbare Leistungen & Anfahrtszeit",
    hqBadge: "Ownet Zentrale",
    responsePrefix: "Anfahrt ca.:",
    neighborhoodsPrefix: "Ortsteile:",
    bookInZoneCta: "In diesem Ort anfragen",
    viewZonePageCta: "Ortsinfos ansehen",
    onlyFinDeObraBadge: "Nur Bauendreinigung",
    touristAllowedBadge: "Alle Leistungen + Gästewechsel",
    onlyFinDeObraNote:
      "In diesem Ort bieten wir ausschließlich Bauendreinigung & Renovierungsreinigung an (keine Gästewechsel).",
    touristAllowedNote:
      "Komplettservice: Gästewechsel (ab 17:00 Uhr), Privathaushalte, Büros, Fenster & Bauendreinigung.",
    spainCoverageNote:
      "Gästewechsel nur in L'Escala, Sant Martí d'Empúries, Torroella de Montgrí & Sant Pere Pescador. Bauendreinigung auch in Roses, Empuriabrava, Castelló, Figueres & Girona.",
  },
  reviewsSection: {
    eyebrow: "Echte Kundenbewertungen",
    title: "Was unsere Kunden auf Google & der Website sagen",
    subtitle:
      "5.0 Sterne auf Google Maps. Waren Sie mit Ownet zufrieden? Hinterlassen Sie Ihre Bewertung.",
    pauseLabel: "Bewertungen pausieren",
    playLabel: "Bewertungen fortsetzen",
    googleBadge: "Google-Bewertung",
    writeReviewBtn: "Bewertung schreiben",
    modalTitle: "Teilen Sie Ihre Erfahrung mit Ownet",
    modalSubtitle:
      "Teilen Sie Ihre Erfahrung mit unserem Team in L'Escala und an der Costa Brava.",
    nameLabel: "Ihr Name",
    townLabel: "Ort",
    serviceLabel: "Leistung",
    ratingLabel: "Bewertung",
    commentLabel: "Ihr Kommentar",
    submitReviewBtn: "Bewertung absenden",
    submittingBtn: "Wird gesendet...",
    reviewPendingSuccess:
      "Vielen Dank für Ihre Bewertung! Ihr Kommentar wurde gesendet.",
    closeBtn: "Schließen",
    items: [...REAL_GOOGLE_REVIEWS],
  },
  bookingSection: {
    eyebrow: "Besichtigung oder kostenloses Angebot anfordern",
    title: "Schreiben Sie uns – Antwort in 24 Std.",
    subtitle:
      "Füllen Sie das Formular aus – wir melden uns in 24 Std. für eine kostenlose Besichtigung.",
    directEmailLabel: "Direkte E-Mail",
    directPhoneLabel: "Direktkontakt (ES / CA)",
    hoursLabel: "Montag bis Samstag · 09:00 – 18:00",
    guaranteeTitle: "So arbeitet Ownet",
    guaranteePoints: [
      "Garantierte Antwort in 24 Std.",
      "Vor-Ort-Besichtigung vor dem Angebot (Stunden- oder Festpreis)",
      "Professionelle Produkte passend zur Oberfläche inklusive",
      "Telefonische und persönliche Betreuung auf Spanisch & Katalanisch (Website & Formular in 5 Sprachen)",
    ],
    zoneRestrictionAlert:
      "Einsatzhinweis: In Roses, Empuriabrava, Castelló d'Empúries, Figueres & Girona bieten wir ausschließlich Bauendreinigung an. Gästewechsel nur in L'Escala, Sant Martí d'Empúries, Torroella de Montgrí & Sant Pere Pescador.",
    form: {
      step1Legend: "1. Welche Reinigung benötigen Sie?",
      step2Legend: "2. Terminwunsch & Kontaktdaten",
      nameLabel: "Vollständiger Name",
      namePlaceholder: "z. B. Sabine Hoffmann",
      emailLabel: "Ihre E-Mail-Adresse",
      emailPlaceholder: "name@email.de",
      phoneLabel: "Telefon oder WhatsApp",
      phonePlaceholder: "+49 170 0000000",
      townLabel: "Ort / Wohngebiet",
      townPlaceholder: "z. B. L'Escala, Sant Martí, Torroella, Sant Pere...",
      dateLabel: "Wunschtermin (ca.)",
      frequencyLabel: "Gewünschter Rhythmus",
      frequencies: [
        { value: "Einmalig / Vor Anreise", label: "Einmalig / Vor Urlaubsanreise" },
        { value: "Wöchentlich / 14-tägig", label: "Regelmäßig (wöchentlich / 14-tägig)" },
        { value: "Ferienvermietung Wechsel", label: "Gästewechsel Ferienwohnung" },
        { value: "Büro / Gewerbe", label: "Büro- oder Geschäftsreinigung" },
      ],
      sizeLabel: "Ungefähre Objektgröße",
      sizes: [
        { value: "Wohnung (< 70 m²)", label: "Apartment / Studio (< 70 m²)" },
        { value: "Haus/Wohnung (70 - 130 m²)", label: "Wohnung oder Haus (70 – 130 m²)" },
        { value: "Villa (> 130 m²)", label: "Großes Haus oder Villa (> 130 m²)" },
        { value: "Büro, Laden oder Bau", label: "Büro, Laden oder Bauendreinigung" },
      ],
      messageLabel: "Hilfreiche Hinweise",
      messagePlaceholder:
        "z. B. Anzahl Bäder, große Glasfronten, Art der Renovierung...",
      submitBtn: "Anfrage absenden",
      submittingBtn: "Wird gesendet...",
      mailtoFallbackBtn: "Direkt in meinem E-Mail-Programm öffnen",
      whatsappBtn: "Auch per WhatsApp senden",
      privacyNote:
        "Ihre Angaben werden ausschließlich zur Beantwortung Ihrer Anfrage und Terminabstimmung verwendet.",
      successTitle: "Anfrage erfolgreich an Ownet gesendet!",
      successBody:
        "Wir haben Ihre Nachricht erhalten und melden uns in 24 Std.",
      errorTitle: "Direkte E-Mail bereit zum Absenden",
      errorBody:
        "Klicken Sie unten, um Ihre ausgefüllte Anfrage direkt über Ihr E-Mail-Programm oder per WhatsApp zu senden.",
      validationRequired: "Bitte füllen Sie dieses Feld aus, damit wir Ihnen antworten können.",
      validationEmail: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    },
  },
  faqSection: {
    eyebrow: "Häufige Fragen",
    title: "Alles Wichtige vorab geklärt",
    subtitle:
      "Antworten zu Preisen, Einsatzorten und Ablauf rund um L'Escala.",
    contactCard: {
      title: "Haben Sie eine weitere Frage zu Ihrer Immobilie?",
      body: "Telefonische Beratung auf Spanisch & Katalanisch (Mo – Sa, 09:00 – 18:00) oder schriftlich über das Anfrageformular.",
      ctaBook: "Besichtigung anfragen",
      ctaCall: "Jetzt anrufen",
    },
    items: [
      {
        question: "Wie wird der Preis berechnet?",
        answer:
          "Wir besichtigen das Objekt immer persönlich vorab. Danach legen wir fest, ob nach Stunden (variabel je nach Zeitbedarf) oder als fester Pauschalpreis (bleibt unverändert) abgerechnet wird.",
      },
      {
        question: "Wo bieten Sie Gästewechsel vs. Bauendreinigung an?",
        answer:
          "Alle Leistungen inkl. Gästewechsel (ab 17:00 Uhr) gelten für L'Escala, Sant Martí d'Empúries, Torroella de Montgrí und Sant Pere Pescador. In Roses, Empuriabrava, Castelló, Figueres und Girona führen wir ausschließlich Bauendreinigung durch.",
      },
      {
        question: "Bringen Sie Reinigungsmittel und Geräte selbst mit?",
        answer:
          "Ja. Unser Team bringt professionelle Produkte passend zu jeder Oberfläche sowie alle benötigten Geräte mit.",
      },
      {
        question: "Wie sind Ihre Zeiten und Sprachen?",
        answer:
          "Montag bis Samstag von 09:00 bis 18:00 Uhr, E-Mail-Antwort in 24 Std. Telefonische und persönliche Betreuung erfolgt auf Spanisch und Katalanisch; das Webformular ist in 5 Sprachen verfügbar.",
      },
      {
        question: "Wie entfernen Sie Meersalz von Terrassenfenstern?",
        answer:
          "Mit professionellen Entkalkern, die Meersalzbeläge schonend lösen, ohne Aluminiumrahmen anzugreifen.",
      },
    ],
  },
  footer: {
    tagline:
      "Familiengeführte professionelle Reinigungsfirma in L'Escala, Alt Empordà & Costa Brava.",
    servicesHeading: "Leistungen in L'Escala",
    zonesHeading: "Einsatzorte",
    contactHeading: "Direktkontakt",
    languagesHeading: "Website-Sprachen",
    rights: "Alle Rechte vorbehalten.",
    seoFootnote:
      "Ownet · Reinigungsfirma in L'Escala (Carrer de Naintré, 98-100, 17130, Girona) · Ferienwohnungen, Häuser, Büros, Fenster & Bauendreinigung.",
  },
};
