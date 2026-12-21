import type { PastelTone, ServiceId } from "@/data/business";

export type Locale = "es" | "ca" | "fr" | "en" | "de";

export interface ServiceTranslation {
  id: ServiceId;
  badge: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  frequencyLabel: string;
  idealFor: string;
  tasks: string[];
  seoKeywords: string[];
}

export interface BeforeAfterCase {
  id: "coastal" | "obra" | "turistico";
  tabLabel: string;
  locationTag: string;
  title: string;
  description: string;
  beforeLabel: string;
  afterLabel: string;
  durationStat: string;
  ecoStat: string;
  beforeImg: string;
  afterImg: string;
  beforeAlt: string;
  afterAlt: string;
}

export interface ProcessStepItem {
  step: string;
  statusPill: string;
  title: string;
  description: string;
  detail: string;
}

export interface ClientReviewItem {
  id?: string;
  name: string;
  handle: string;
  role: string;
  town: string;
  serviceTag: string;
  date: string;
  quote: string;
  highlight: string;
  verifiedLabel: string;
  rating?: number;
  source?: "google" | "web";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Dictionary {
  locale: Locale;
  localeLabel: string;
  ogLocale: string;
  seo: {
    title: string;
    description: string;
    keywords: string;
  };
  intro: {
    tagline: string;
    location: string;
    skip: string;
  };
  nav: {
    locationLabel: string;
    locationValue: string;
    services: string;
    beforeAfter: string;
    process: string;
    zones: string;
    reviews: string;
    faq: string;
    bookNow: string;
    callNow: string;
    adminLabel: string;
    skipToContent: string;
    languageMenuLabel: string;
  };
  dock: {
    home: string;
    services: string;
    beforeAfter: string;
    gallery: string;
    process: string;
    zones: string;
    reviews: string;
    faq: string;
    more: string;
    book: string;
  };
  social: {
    instagramLabel: string;
    googleMapsCta: string;
    addReviewPrompt: string;
  };
  hero: {
    eyebrow: string;
    locationChipLabel: string;
    headlinePart1: string;
    headlineAccent: string;
    headlinePart2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    emailHint: string;
    trustBadges: {
      ratingLabel: string;
      ecoLabel: string;
      responseLabel: string;
      localLabel: string;
    };
    quickBooker: {
      headerTitle: string;
      headerStatus: string;
      selectServiceLabel: string;
      frequencyLabel: string;
      frequencies: { id: "once" | "weekly" | "tourist"; label: string }[];
      townLabel: string;
      hoursLabel: string;
      hoursUnit: string;
      ctaContinue: string;
      instantReplyNote: string;
      zoneRestrictionNote: string;
      onlyFinDeObraTag: string;
    };
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      turistico: string;
      hogar: string;
      empresas: string;
    };
    previewTriggerLabel: string;
    previewHeading: string;
    bookServiceCta: string;
    viewDetailLabel: string;
    items: ServiceTranslation[];
  };
  beforeAfterSection: {
    eyebrow: string;
    title: string;
    dragHint: string;
    sliderAriaLabel: string;
    ctaPrompt: string;
    metricSuppliesTitle: string;
    metricHoursLabel: string;
    cases: BeforeAfterCase[];
  };
  gallerySection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    emptyState: string;
  };
  processSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    valueCard: {
      badge: string;
      title: string;
      subtitle: string;
      modes: {
        id: "fixed" | "hourly";
        tabLabel: string;
        title: string;
        description: string;
        idealFor: string;
      }[];
      promises: string[];
      ctaLabel: string;
    };
    steps: ProcessStepItem[];
  };
  zonesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    hoverPinHint: string;
    hqBadge: string;
    responsePrefix: string;
    neighborhoodsPrefix: string;
    bookInZoneCta: string;
    viewZonePageCta: string;
    onlyFinDeObraBadge: string;
    touristAllowedBadge: string;
    onlyFinDeObraNote: string;
    touristAllowedNote: string;
    spainCoverageNote: string;
  };
  reviewsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pauseLabel: string;
    playLabel: string;
    googleBadge: string;
    writeReviewBtn: string;
    modalTitle: string;
    modalSubtitle: string;
    nameLabel: string;
    townLabel: string;
    serviceLabel: string;
    ratingLabel: string;
    commentLabel: string;
    submitReviewBtn: string;
    submittingBtn: string;
    reviewPendingSuccess: string;
    closeBtn: string;
    items: ClientReviewItem[];
  };
  bookingSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directEmailLabel: string;
    directPhoneLabel: string;
    hoursLabel: string;
    guaranteeTitle: string;
    guaranteePoints: string[];
    zoneRestrictionAlert: string;
    form: {
      step1Legend: string;
      step2Legend: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      townLabel: string;
      townPlaceholder: string;
      dateLabel: string;
      frequencyLabel: string;
      frequencies: { value: string; label: string }[];
      sizeLabel: string;
      sizes: { value: string; label: string }[];
      messageLabel: string;
      messagePlaceholder: string;
      submitBtn: string;
      submittingBtn: string;
      mailtoFallbackBtn: string;
      whatsappBtn: string;
      privacyNote: string;
      successTitle: string;
      successBody: string;
      errorTitle: string;
      errorBody: string;
      validationRequired: string;
      validationEmail: string;
    };
  };
  faqSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    contactCard: {
      title: string;
      body: string;
      ctaBook: string;
      ctaCall: string;
    };
    items: FaqItem[];
  };
  footer: {
    tagline: string;
    servicesHeading: string;
    zonesHeading: string;
    contactHeading: string;
    languagesHeading: string;
    rights: string;
    seoFootnote: string;
  };
}

export type ToneStyleMap = Record<PastelTone, string>;
