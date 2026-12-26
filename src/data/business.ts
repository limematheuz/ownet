export const BUSINESS = {
  name: "Ownet",
  legalName: "Ownet Servicios de Limpieza Profesional",
  siteUrl: "https://www.ownet.es",
  email: "ownet.contacto@gmail.com",
  formSubmitEndpoint: "https://formsubmit.co/ajax/ownet.contacto@gmail.com",
  phoneDisplay: "+34 634 92 09 23",
  phoneHref: "tel:+34634920923",
  whatsappNumber: "34634920923",
  whatsappHref: "https://wa.me/34634920923",
  hoursDisplay: "09:00 – 18:00",
  openingHoursSchema: "Mo-Sa 09:00-18:00",
  instagramUrl:
    (import.meta.env.PUBLIC_INSTAGRAM_URL as string | undefined) ||
    "https://www.instagram.com/ownetoff/",
  instagramHandle: "@ownetoff",
  googleMapsUrl:
    "https://www.google.com/maps/place/Ownet+servicios+de+limpieza+%2F+Ownet+serveis+de+neteja+a+l'Empord%C3%A0/@42.1143201,3.1430011,17z/data=!4m8!3m7!1s0x12ba592bc60f1529:0x547e73eb1a109402!8m2!3d42.1143201!4d3.1430011!9m1!1b1",
  hq: {
    addressStreet: "Carrer de Naintré, 98-100",
    town: "L'Escala",
    postalCode: "17130",
    comarca: "Alt Empordà",
    province: "Girona",
    region: "Cataluña",
    country: "ES",
    countryName: "España",
    lat: 42.1143201,
    lng: 3.1430011,
  },
  stats: {
    rating: "5.0",
    reviewCount: 10,
    responseHours: "24h",
    suppliesStat: "Incluido",
  },
} as const;

export type ServiceId =
  | "turisticos"
  | "hogares"
  | "oficinas"
  | "fin-de-obra"
  | "cristales";

export type PastelTone = "sage" | "rose" | "taupe" | "coral" | "olive";

export interface ZoneSEOItem {
  slug: string;
  name: string;
  comarca: string;
  distanceKm: number;
  responseTime: string;
  mapX: number;
  mapY: number;
  allowsTouristTurnovers: boolean;
  onlyFinDeObra: boolean;
  highlightServices: ServiceId[];
  neighborhoods: string[];
}

export const COVERAGE_ZONES: readonly ZoneSEOItem[] = [
  {
    slug: "limpieza-lescala",
    name: "L'Escala",
    comarca: "Alt Empordà · 17130",
    distanceKm: 0,
    responseTime: "15 min",
    mapX: 75,
    mapY: 63,
    allowsTouristTurnovers: true,
    onlyFinDeObra: false,
    highlightServices: [
      "turisticos",
      "hogares",
      "oficinas",
      "fin-de-obra",
      "cristales",
    ],
    neighborhoods: [
      "Riells",
      "Montgó",
      "Nucli Antic",
      "Cinc Claus",
      "Punta Montgó",
    ],
  },
  {
    slug: "limpieza-sant-marti-dempuries",
    name: "Sant Martí d'Empúries",
    comarca: "L'Escala · Costa Brava",
    distanceKm: 3,
    responseTime: "15 – 20 min",
    mapX: 64,
    mapY: 50,
    allowsTouristTurnovers: true,
    onlyFinDeObra: false,
    highlightServices: ["turisticos", "hogares", "cristales", "fin-de-obra"],
    neighborhoods: ["Sant Martí", "Les Dunes", "El Riuet", "Empúries"],
  },
  {
    slug: "limpieza-torroella-de-montgri-lestartit",
    name: "Torroella de Montgrí",
    comarca: "Baix Empordà",
    distanceKm: 13,
    responseTime: "20 – 25 min",
    mapX: 63,
    mapY: 81,
    allowsTouristTurnovers: true,
    onlyFinDeObra: false,
    highlightServices: [
      "turisticos",
      "hogares",
      "oficinas",
      "fin-de-obra",
      "cristales",
    ],
    neighborhoods: [
      "Torroella de Montgrí",
      "L'Estartit",
      "Bellcaire d'Empordà",
      "Ullà",
    ],
  },
  {
    slug: "limpieza-sant-pere-pescador-albons",
    name: "Sant Pere Pescador",
    comarca: "Alt Empordà",
    distanceKm: 10,
    responseTime: "15 – 20 min",
    mapX: 48,
    mapY: 39,
    allowsTouristTurnovers: true,
    onlyFinDeObra: false,
    highlightServices: ["turisticos", "hogares", "cristales", "fin-de-obra"],
    neighborhoods: ["Sant Pere Pescador", "Albons", "Viladamat", "Ventalló"],
  },
  {
    slug: "limpieza-empuriabrava-castello",
    name: "Empuriabrava & Castelló d'Empúries",
    comarca: "Alt Empordà · Solo Fin de Obra",
    distanceKm: 22,
    responseTime: "25 – 30 min",
    mapX: 60,
    mapY: 27,
    allowsTouristTurnovers: false,
    onlyFinDeObra: true,
    highlightServices: ["fin-de-obra"],
    neighborhoods: ["Empuriabrava", "Castelló d'Empúries", "Castelló Nou"],
  },
  {
    slug: "limpieza-roses",
    name: "Roses",
    comarca: "Alt Empordà · Solo Fin de Obra",
    distanceKm: 28,
    responseTime: "30 min",
    mapX: 82,
    mapY: 16,
    allowsTouristTurnovers: false,
    onlyFinDeObra: true,
    highlightServices: ["fin-de-obra"],
    neighborhoods: ["Roses", "Santa Margarida", "Canyelles", "Puig Rom"],
  },
  {
    slug: "limpieza-figueres-alt-emporda",
    name: "Figueres",
    comarca: "Alt Empordà · Solo Fin de Obra",
    distanceKm: 26,
    responseTime: "25 – 30 min",
    mapX: 28,
    mapY: 19,
    allowsTouristTurnovers: false,
    onlyFinDeObra: true,
    highlightServices: ["fin-de-obra"],
    neighborhoods: ["Figueres", "Vilafant", "Peralada"],
  },
  {
    slug: "limpieza-girona-costa-brava",
    name: "Girona",
    comarca: "Provincia de Girona · Solo Fin de Obra",
    distanceKm: 42,
    responseTime: "35 – 45 min",
    mapX: 22,
    mapY: 84,
    allowsTouristTurnovers: false,
    onlyFinDeObra: true,
    highlightServices: ["fin-de-obra"],
    neighborhoods: ["Girona", "Sarrià de Ter", "Salt", "Celrà"],
  },
] as const;

export const TOURIST_ZONE_NAMES = COVERAGE_ZONES.filter(
  (z) => z.allowsTouristTurnovers
).map((z) => z.name);

export const FIN_DE_OBRA_ONLY_ZONES = COVERAGE_ZONES.filter(
  (z) => z.onlyFinDeObra
).map((z) => z.name);

export function isZoneFinDeObraOnly(townName: string): boolean {
  const lower = townName.toLowerCase().trim();
  if (!lower) return false;
  return COVERAGE_ZONES.some(
    (z) =>
      z.onlyFinDeObra &&
      (lower.includes(z.name.toLowerCase().split("&")[0].trim()) ||
        z.neighborhoods.some((n) => lower.includes(n.toLowerCase())))
  );
}

export const SERVICE_META: Record<
  ServiceId,
  {
    slug: string;
    tone: PastelTone;
    category: "turistico" | "hogar" | "empresas";
    image: string;
  }
> = {
  turisticos: {
    slug: "limpieza-apartamentos-turisticos-lescala",
    tone: "sage",
    category: "turistico",
    image: "/images/services/turisticos.jpg",
  },
  hogares: {
    slug: "limpieza-hogares-segundas-residencias-lescala",
    tone: "rose",
    category: "hogar",
    image: "/images/services/hogares.jpg",
  },
  oficinas: {
    slug: "limpieza-oficinas-tiendas-locales-emporda",
    tone: "taupe",
    category: "empresas",
    image: "/images/services/oficinas.jpg",
  },
  "fin-de-obra": {
    slug: "limpieza-fin-de-obra-reformas-costa-brava",
    tone: "coral",
    category: "hogar",
    image: "/images/services/fin-de-obra.jpg",
  },
  cristales: {
    slug: "limpieza-cristales-salitre-persianas-lescala",
    tone: "olive",
    category: "turistico",
    image: "/images/services/cristales.jpg",
  },
};
