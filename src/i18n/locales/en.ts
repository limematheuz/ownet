import { REAL_GOOGLE_REVIEWS } from "../google-reviews";
import type { Dictionary } from "../types";

export const en: Dictionary = {
  locale: "en",
  localeLabel: "English",
  ogLocale: "en_US",
  seo: {
    title:
      "Professional Cleaning Company in L'Escala & Costa Brava, Spain | Ownet Cleaning Services",
    description:
      "Ownet: professional cleaning services in L'Escala, Sant Martí d'Empúries, Torroella de Montgrí & Sant Pere Pescador. Post-renovation cleaning also in Roses, Empuriabrava, Castelló, Figueres & Girona.",
    keywords:
      "cleaning company L'Escala, cleaning services Costa Brava Spain, holiday rental cleaning L'Escala, post renovation cleaning Roses Empuriabrava Figueres Girona, window cleaning L'Escala, Ownet",
  },
  intro: {
    tagline: "Spotless Mediterranean spaces from the moment you step inside",
    location: "L'Escala · Alt Empordà · Costa Brava",
    skip: "Skip intro",
  },
  nav: {
    locationLabel: "Active Hub",
    locationValue: "L'Escala & Costa Brava",
    services: "Services",
    beforeAfter: "Before & After",
    process: "How It Works",
    zones: "Areas",
    reviews: "Reviews",
    faq: "FAQ",
    bookNow: "Book Now",
    callNow: "Call",
    adminLabel: "Admin",
    skipToContent: "Skip to main content",
    languageMenuLabel: "Switch language",
  },
  dock: {
    home: "Home",
    services: "Services",
    beforeAfter: "Results",
    gallery: "Gallery",
    process: "Process",
    zones: "Areas",
    reviews: "Reviews",
    faq: "FAQ",
    more: "More",
    book: "Book",
  },
  social: {
    instagramLabel: "Follow us on Instagram",
    googleMapsCta: "View on Google Maps",
    addReviewPrompt:
      "Already worked with us? Add your review directly from the website",
  },
  hero: {
    eyebrow: "Professional Cleaning Company in L'Escala, Alt Empordà & Costa Brava",
    locationChipLabel: "Based at Carrer de Naintré, L'Escala",
    headlinePart1: "What",
    headlineAccent: "cleaning",
    headlinePart2: "service does your property need?",
    subtitle:
      "Holiday rentals, homes, offices, windows, and post-renovation cleaning. Tourist turnovers in L'Escala, Sant Martí d'Empúries, Torroella de Montgrí, and Sant Pere Pescador. Post-build cleaning also in Roses, Empuriabrava, Castelló, Figueres, and Girona.",
    primaryCta: "Book visit or free quote",
    secondaryCta: "Explore Before & After",
    emailHint: "Free on-site visit · 24h response",
    trustBadges: {
      ratingLabel: "5.0/5 Google Reviews",
      ecoLabel: "Professional supplies included",
      responseLabel: "24h response",
      localLabel: "Hours 09:00 – 18:00",
    },
    quickBooker: {
      headerTitle: "Quick Request · Free Quote",
      headerStatus: "Monday to Saturday · 09:00 – 18:00",
      selectServiceLabel: "1. Select cleaning category",
      frequencyLabel: "2. Schedule",
      frequencies: [
        { id: "tourist", label: "Holiday turnover" },
        { id: "weekly", label: "Recurring" },
        { id: "once", label: "One-time / Deep" },
      ],
      townLabel: "3. Town / Area",
      hoursLabel: "Estimated duration",
      hoursUnit: "hours",
      ctaContinue: "Continue free request",
      instantReplyNote: "We reply in 24h to arrange an on-site visit",
      zoneRestrictionNote:
        "In Roses, Empuriabrava, Castelló, Figueres & Girona we offer Post-Renovation cleaning only. Holiday turnovers cover L'Escala, Sant Martí, Torroella & Sant Pere Pescador.",
      onlyFinDeObraTag: "Post-Build Only",
    },
  },
  servicesSection: {
    eyebrow: "Tailored Cleaning Solutions",
    title: "Every space cared for down to the finest detail",
    subtitle:
      "Hover over any service card to preview our included checklist, or select a service to pre-fill your request.",
    filters: {
      all: "All Services",
      turistico: "Holiday Rentals & Glass",
      hogar: "Homes & Post-Build",
      empresas: "Offices & Shops",
    },
    previewTriggerLabel: "Preview checklist",
    previewHeading: "Included cleaning protocol",
    bookServiceCta: "Book this service",
    viewDetailLabel: "Service details",
    items: [
      {
        id: "turisticos",
        badge: "Costa Brava Specialty",
        title: "Holiday Rentals & Tourist Apartments",
        shortDesc:
          "Seamless guest turnovers: bed making, full kitchen & bathroom sanitization, and owner notice if any damage is found.",
        fullDesc:
          "We partner with hosts and agencies exclusively in L'Escala, Sant Martí d'Empúries, Torroella de Montgrí, and Sant Pere Pescador, preparing homes for guest check-in from 17:00h.",
        frequencyLabel: "Per booking / Seasonal",
        idealFor:
          "L'Escala, Sant Martí d'Empúries, Torroella de Montgrí & Sant Pere Pescador",
        tasks: [
          "Hotel-standard bed preparation & linen staging",
          "Deep bathroom, shower glass & kitchen sanitization",
          "Ventilation and readiness for check-in from 17:00h",
          "Immediate alert to owners if any damage is spotted",
        ],
        seoKeywords: ["holiday rental cleaning L'Escala", "Airbnb cleaning L'Escala"],
      },
      {
        id: "hogares",
        badge: "Residential & Second Homes",
        title: "Home & Holiday Villa Cleaning",
        shortDesc:
          "Arrive in Spain to an aired, spotless home ready to enjoy, or keep your primary residence gleaming regularly.",
        fullDesc:
          "Flexible recurring or pre-arrival deep cleaning for apartments and villas in L'Escala, Sant Martí, Torroella, and Sant Pere Pescador.",
        frequencyLabel: "Weekly · Bi-weekly · Pre-arrival",
        idealFor: "Families & second-home owners",
        tasks: [
          "Thorough cleaning of bedrooms, living areas & terraces",
          "Kitchen degreasing, oven, hood & appliances",
          "Professional products tailored to each surface",
          "Seasonal opening & pre-summer refresh",
        ],
        seoKeywords: ["house cleaning L'Escala", "villa cleaning Costa Brava"],
      },
      {
        id: "oficinas",
        badge: "Commercial Spaces",
        title: "Offices, Shops & Local Businesses",
        shortDesc:
          "Scheduled around your opening hours so staff and customers step into a fresh, healthy, polished workplace.",
        fullDesc:
          "Daily or weekly upkeep for offices, clinics, boutiques, and shops in L'Escala and surrounding towns.",
        frequencyLabel: "Daily · Alternate · Weekly",
        idealFor: "Offices, clinics, retail stores & agencies",
        tasks: [
          "Workstation, counter & touchpoint sanitization",
          "Regular restroom & staff area hygiene",
          "Material-specific floor care (wood, tile, microcement)",
          "Streak-free shopfront glass before opening",
        ],
        seoKeywords: ["office cleaning L'Escala", "commercial cleaning Girona"],
      },
      {
        id: "fin-de-obra",
        badge: "Extended Coverage",
        title: "After-Builders & Renovation Cleaning",
        shortDesc:
          "Complete removal of fine plaster dust, paint splatters, silicone, and mortar haze without scratching new finishes.",
        fullDesc:
          "Turnkey technical deep clean after construction or remodeling in L'Escala, Sant Martí, Torroella, Sant Pere Pescador, Roses, Empuriabrava, Castelló, Figueres & Girona.",
        frequencyLabel: "Intensive turnkey service",
        idealFor: "Homeowners, architects, builders & realtors",
        tasks: [
          "Industrial vacuuming of fine dust on walls & tracks",
          "Safe removal of paint drops, cement, grout haze & silicone",
          "Detail scrubbing of new tiles, fixtures & cabinetry",
          "Full frame, shutter & sliding glass restoration",
        ],
        seoKeywords: [
          "after builders cleaning Costa Brava",
          "post renovation cleaning Roses Empuriabrava Figueres Girona",
        ],
      },
      {
        id: "cristales",
        badge: "Anti-Sea-Salt Treatment",
        title: "Windows, Panoramic Glass & Shutters",
        shortDesc:
          "Crystal-clear coastal views: we dissolve stubborn Mediterranean sea-salt spray, limescale, and sand from glass and blinds.",
        fullDesc:
          "Seafront properties near L'Escala suffer constant salt buildup. We restore large glass doors, glass railings, and roller shutters.",
        frequencyLabel: "One-off or regular upkeep",
        idealFor: "Seafront apartments, villas, terraces & storefronts",
        tasks: [
          "Sea-salt spray and sandy rain mark removal",
          "Sliding track, aluminum frame & fly-screen cleaning",
          "Deep washing of interior and exterior roller shutter slats",
          "Glass balcony balustrades & commercial windows",
        ],
        seoKeywords: ["window cleaning L'Escala", "shutter cleaning Costa Brava"],
      },
    ],
  },
  beforeAfterSection: {
    eyebrow: "Real Visible Transformations",
    title: "Drag to see the Ownet difference",
    dragHint: "Drag the center handle or use your keyboard arrow keys",
    sliderAriaLabel: "Interactive before and after cleaning comparison slider",
    ctaPrompt: "Get this result for my property",
    metricSuppliesTitle: "Professional supplies included",
    metricHoursLabel: "Monday to Saturday · Local team",
    cases: [
      {
        id: "coastal",
        tabLabel: "Sea-Salt Panoramic Glass",
        locationTag: "Seafront · L'Escala",
        title: "Sea-view sliding glass doors coated in marine salt haze",
        description:
          "Complete removal of white sea-salt film, mineral spots on panoramic glass, sand inside tracks, and dullness on terracotta flooring.",
        beforeLabel: "Before · Salt haze & dust",
        afterLabel: "After · Crystal-clear glass",
        durationStat: "3.5 h · Team of 2",
        ecoStat: "Professional anti-scale treatment",
        beforeImg: "/images/ba-coastal-before.jpg",
        afterImg: "/images/ba-coastal-after.jpg",
        beforeAlt: "Seafront living room in L'Escala with white sea salt haze on sliding doors before cleaning",
        afterAlt: "Seafront living room in L'Escala with crystal-clear glass doors after Ownet cleaning",
      },
      {
        id: "obra",
        tabLabel: "Post-Renovation Kitchen",
        locationTag: "Sant Martí d'Empúries",
        title: "Full kitchen & living space after major remodel",
        description:
          "Extraction of fine white plaster dust, painter's tape residue, mortar footprints on floors, and hygienic cleaning of quartz counters.",
        beforeLabel: "Before · Builder dust",
        afterLabel: "After · Move-in ready",
        durationStat: "6 h · Team of 3",
        ecoStat: "Specialized post-build products",
        beforeImg: "/images/ba-obra-before.jpg",
        afterImg: "/images/ba-obra-after.jpg",
        beforeAlt: "Renovated kitchen covered in fine white construction dust and tape before cleaning",
        afterAlt: "Spotless renovated kitchen in Sant Martí d'Empúries after Ownet deep cleaning",
      },
      {
        id: "turistico",
        tabLabel: "Holiday Rental Turnover",
        locationTag: "Riells · L'Escala",
        title: "Prepared for guest arrivals from 17:00h",
        description:
          "Following 11:00h check-out, the property is left crisp, sanitized, and ready for guest check-in from 17:00h.",
        beforeLabel: "Before · 11:00 Check-out",
        afterLabel: "After · 17:00 Check-in",
        durationStat: "2.5 h · Punctual turnover",
        ecoStat: "Complete room sanitization",
        beforeImg: "/images/ba-turistico-before.jpg",
        afterImg: "/images/ba-turistico-after.jpg",
        beforeAlt: "Holiday apartment bedroom after guest checkout with unmade linens",
        afterAlt: "Holiday apartment bedroom prepared for 17:00h check-in by Ownet",
      },
    ],
  },
  gallerySection: {
    eyebrow: "Real Work Gallery",
    title: "Recent cleanings across L'Escala & Empordà",
    subtitle:
      "Real photos uploaded directly by our team after completed projects.",
    emptyState:
      "New photos of our latest work will appear here soon from our admin dashboard.",
  },
  processSection: {
    eyebrow: "Clear, Direct & Transparent",
    title: "How we manage every job from start to finish",
    subtitle:
      "Straightforward, personal service with zero surprises from first inquiry to completion.",
    valueCard: {
      badge: "Free On-Site Visit",
      title: "Fixed quote or hourly rate? Decided together",
      subtitle:
        "We always visit your property before quoting so we can recommend the fairest option:",
      modes: [
        {
          id: "fixed",
          tabLabel: "Fixed quote",
          title: "Agreed price before we start",
          description:
            "After checking the property's real condition and size, we set a fixed quote that does not change when the job finishes.",
          idealFor: "Best for Post-Renovation, deep cleans & holiday turnovers",
        },
        {
          id: "hourly",
          tabLabel: "Hourly rate",
          title: "Flexible billing by actual time",
          description:
            "For targeted rooms or one-off upkeep, billing adjusts strictly to the hours our crew spends on site.",
          idealFor: "Best for regular home, office & light maintenance cleans",
        },
      ],
      promises: [
        "Professional surface-matched supplies and equipment included",
        "Monday to Saturday, 09:00 – 18:00 · 24h response",
        "Direct family-run service in Spanish and Catalan",
      ],
      ctaLabel: "Request a free on-site visit",
    },
    steps: [
      {
        step: "01",
        statusPill: "24h",
        title: "Send your inquiry or give us a call",
        description:
          "Pick your service, town, and details in the form or call us directly. We reply in 24h.",
        detail: "Direct phone service in Spanish and Catalan.",
      },
      {
        step: "02",
        statusPill: "On-site visit",
        title: "In-person inspection before quoting",
        description:
          "Before giving a final price, we always visit the home or premises to assess its condition. Together we agree on hourly billing (varies with time needed) or a fixed quote (the agreed price stays unchanged).",
        detail: "Full clarity on hourly vs fixed pricing.",
      },
      {
        step: "03",
        statusPill: "Supplies included",
        title: "We bring all professional supplies",
        description:
          "Our in-house crew brings professional cleaning products tailored to each surface and all required equipment.",
        detail: "Nothing for you to buy or store.",
      },
      {
        step: "04",
        statusPill: "Ready to use",
        title: "Clean space ready to enjoy or welcome guests",
        description:
          "We leave every room move-in ready—or ready for guest check-in from 17:00h in L'Escala, Sant Martí, Torroella, and Sant Pere.",
        detail: "Recurring schedules available on request.",
      },
    ],
  },
  zonesSection: {
    eyebrow: "Local Coverage · L'Escala & Surroundings",
    title: "Where we work and which services apply",
    subtitle:
      "Based at Carrer de Naintré (L'Escala). Depending on distance, some towns receive full service including holiday turnovers while farther towns are covered for Post-Renovation only.",
    hoverPinHint: "Click any town pin to view available services and arrival time",
    hqBadge: "Ownet HQ",
    responsePrefix: "Arrival time:",
    neighborhoodsPrefix: "Areas covered:",
    bookInZoneCta: "Book in this area",
    viewZonePageCta: "Area service guide",
    onlyFinDeObraBadge: "Post-Renovation Only",
    touristAllowedBadge: "All Services + Holiday Turnovers",
    onlyFinDeObraNote:
      "In this town we exclusively provide Post-Renovation / After-Builders cleaning (no holiday turnovers).",
    touristAllowedNote:
      "Full coverage: holiday turnovers (17:00h check-in), homes, offices, windows & post-build.",
    spainCoverageNote:
      "Holiday turnovers only in L'Escala, Sant Martí d'Empúries, Torroella de Montgrí & Sant Pere Pescador. Post-renovation also in Roses, Empuriabrava, Castelló, Figueres & Girona.",
  },
  reviewsSection: {
    eyebrow: "Real Client Reviews",
    title: "What our clients say on Google & our website",
    subtitle:
      "Rated 5.0 stars on Google Maps by clients across L'Escala and Costa Brava. Worked with us? Leave a review.",
    pauseLabel: "Pause reviews carousel",
    playLabel: "Resume reviews carousel",
    googleBadge: "Google Review",
    writeReviewBtn: "Add review",
    modalTitle: "Share your experience with Ownet",
    modalSubtitle:
      "Tell us about your experience with our team in L'Escala and Costa Brava.",
    nameLabel: "Your name",
    townLabel: "Town",
    serviceLabel: "Service received",
    ratingLabel: "Rating",
    commentLabel: "Your review",
    submitReviewBtn: "Submit review",
    submittingBtn: "Submitting...",
    reviewPendingSuccess:
      "Thank you for your feedback! Your review has been sent.",
    closeBtn: "Close",
    items: [...REAL_GOOGLE_REVIEWS],
  },
  bookingSection: {
    eyebrow: "Request an On-Site Visit or Free Quote",
    title: "Tell us about your space—reply in 24h",
    subtitle:
      "Complete the form and we will reply in 24h to schedule your free in-person visit.",
    directEmailLabel: "Direct email",
    directPhoneLabel: "Direct phone (ES / CA)",
    hoursLabel: "Monday to Saturday · 09:00 – 18:00",
    guaranteeTitle: "How Ownet works",
    guaranteePoints: [
      "Guaranteed 24h response",
      "In-person inspection prior to quoting (hourly or fixed price)",
      "Professional surface-matched supplies included",
      "Phone & in-person service in Spanish and Catalan (website & form available in 5 languages)",
    ],
    zoneRestrictionAlert:
      "Coverage notice: in Roses, Empuriabrava, Castelló d'Empúries, Figueres & Girona we perform Post-Renovation cleaning only. Holiday turnovers cover L'Escala, Sant Martí d'Empúries, Torroella de Montgrí & Sant Pere Pescador.",
    form: {
      step1Legend: "1. Which service do you need?",
      step2Legend: "2. Request & contact details",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Sarah Jenkins",
      emailLabel: "Your email address",
      emailPlaceholder: "name@email.com",
      phoneLabel: "Phone or WhatsApp",
      phonePlaceholder: "+44 7700 900000",
      townLabel: "Town / Area",
      townPlaceholder: "e.g. L'Escala, Sant Martí, Torroella, Sant Pere...",
      dateLabel: "Preferred date (approx.)",
      frequencyLabel: "Preferred schedule",
      frequencies: [
        { value: "One-time / Pre-arrival", label: "One-time / Pre-arrival deep clean" },
        { value: "Weekly / Bi-weekly", label: "Weekly or bi-weekly" },
        { value: "Holiday rental turnovers", label: "Holiday rental guest turnovers" },
        { value: "Office / Commercial", label: "Office or shop maintenance" },
      ],
      sizeLabel: "Approximate property size",
      sizes: [
        { value: "Apartment (< 70 m²)", label: "Apartment / Studio (< 70 m²)" },
        { value: "Home (70 - 130 m²)", label: "Apartment or house (70 – 130 m²)" },
        { value: "Villa (> 130 m²)", label: "Large house or villa (> 130 m²)" },
        { value: "Office / Shop / Post-Build", label: "Office, shop or post-build" },
      ],
      messageLabel: "Helpful details",
      messagePlaceholder:
        "e.g. Number of bathrooms, terrace glass doors, renovation scope...",
      submitBtn: "Send quote request",
      submittingBtn: "Sending request...",
      mailtoFallbackBtn: "Open directly in my email app",
      whatsappBtn: "Also send via WhatsApp",
      privacyNote:
        "Your details are only used to reply to your inquiry and schedule the visit.",
      successTitle: "Request sent to Ownet!",
      successBody:
        "We have received your request and will reply in 24h to arrange your visit.",
      errorTitle: "Direct email message ready",
      errorBody:
        "Click below to send your pre-filled request via your mail app or WhatsApp.",
      validationRequired: "Please complete this field so we can get back to you.",
      validationEmail: "Please enter a valid email address.",
    },
  },
  faqSection: {
    eyebrow: "Frequently Asked Questions",
    title: "Everything clear before we start",
    subtitle:
      "Common questions on pricing, coverage areas, and bookings in L'Escala and surrounding towns.",
    contactCard: {
      title: "Have another question about your property?",
      body: "Speak directly with our team in Spanish or Catalan (Mon – Sat, 09:00 – 18:00) or write to us using the booking form.",
      ctaBook: "Request free visit",
      ctaCall: "Call now",
    },
    items: [
      {
        question: "How do you calculate pricing?",
        answer:
          "We always perform an in-person inspection first to assess the space. We then agree whether the job will be billed hourly (varies with actual time) or as a fixed quote (the agreed price does not change).",
      },
      {
        question: "Where do you offer holiday turnovers vs Post-Renovation cleaning?",
        answer:
          "All services including holiday turnovers (check-ins from 17:00h) are offered in L'Escala, Sant Martí d'Empúries, Torroella de Montgrí, and Sant Pere Pescador. In Roses, Empuriabrava, Castelló, Figueres, and Girona we provide Post-Renovation cleaning exclusively.",
      },
      {
        question: "Do you bring your own cleaning products and equipment?",
        answer:
          "Yes. We bring professional products matched to each surface along with the necessary equipment.",
      },
      {
        question: "What are your hours and spoken languages?",
        answer:
          "Monday to Saturday from 09:00 to 18:00, replying to emails in 24h. Phone and in-person support are in Spanish and Catalan; the web form is available in 5 languages.",
      },
      {
        question: "How do you remove sea-salt residue from coastal windows?",
        answer:
          "We apply specialized professional descaling products that dissolve marine salt and mineral buildup without harming aluminum frames.",
      },
    ],
  },
  footer: {
    tagline:
      "Family-owned professional cleaning company in L'Escala, Alt Empordà & Costa Brava.",
    servicesHeading: "L'Escala Services",
    zonesHeading: "Areas Served",
    contactHeading: "Direct Contact",
    languagesHeading: "Website Languages",
    rights: "All rights reserved.",
    seoFootnote:
      "Ownet · Cleaning Company in L'Escala (Carrer de Naintré, 98-100, 17130, Girona) · Holiday rentals, homes, offices, windows & post-renovation.",
  },
};
