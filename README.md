# Ownet — Empresa de Limpieza en L'Escala, Alt Empordà y Costa Brava

Rediseño completo desde cero de **[ownet.es](https://www.ownet.es)** construido con **Astro 5 (Islands Architecture)** + **React 19** + **TypeScript** + **Tailwind CSS v4** + **GSAP (`@gsap/react` + `ScrollTrigger`)** + **Coss UI (`@base-ui/react` PreviewCard)** + **Cult UI (`CutoutCard`)** + **Magic UI (`VerifiedReviewCard`)** + **Aceternity UI (`InfiniteReviewGrid`)**.

## Arquitectura Limpia de Archivos

```text
src/
├── components/
│   ├── seo/          # SeoHead.astro (Canonical, hreflang 5 idiomas, OpenGraph, Schema.org CleaningService + LocalBusiness + FAQPage)
│   ├── sections/     # Secciones modulares (IntroSplash, Navbar, HeroSection, ServicesSection, BeforeAfterSection, ProcessSection, ZonesMapSection, ReviewsSection, FaqSection, BookingSection, Footer)
│   └── ui/           # Primitivas reutilizables (OwnetLogo, PreviewCard, ServiceCutoutCard, BeforeAfterSlider, VerifiedReviewCard, InfiniteReviewGrid, ZoneMarquee, FloatingDock)
├── data/
│   └── business.ts   # Fuente única de verdad (teléfono real +34 634 92 09 23, ownet.contacto@gmail.com, coordenadas 17130 L'Escala, zonas SEO)
├── i18n/
│   ├── types.ts      # Contrato tipado estricto para los 5 idiomas
│   ├── index.ts      # Helpers de rutas e internacionalización
│   └── locales/      # es.ts, ca.ts, fr.ts, en.ts, de.ts
├── layouts/
│   └── BaseLayout.astro
├── lib/
│   └── utils.ts
├── pages/
│   ├── index.astro             # Español (/)
│   ├── [lang]/index.astro      # Català (/ca/), Français (/fr/), English (/en/), Deutsch (/de/)
│   ├── servicios/[slug].astro  # 6 landing pages SEO por servicio en L'Escala y Costa Brava
│   └── zonas/[slug].astro      # 8 landing pages SEO por municipio (L'Escala y alrededores)
└── styles/
    └── globals.css             # Tokens Wise (#9FE870 + #163300) + Dribbble Warm Organic Pastels
```

## Desarrollo y Compilación

```bash
pnpm install
pnpm dev      # Servidor local
pnpm build    # Generación estática SSG + sitemap-index.xml
pnpm preview  # Previsualización de producción
```
# ownet
# owet
# ownet
