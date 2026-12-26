# AGENTS.md — Ownet Web (`ownet-web`)

Fuente única de verdad del proyecto para ahorrar tokens y contexto en futuras sesiones.

## 1. Stack y comandos
- **Framework**: Astro 5 SSG (`trailingSlash: "always"`), React 19 Islands, TypeScript, Tailwind CSS v4 (`@theme` en `src/styles/globals.css`).
- **UI y movimiento**: `@base-ui/react`, `lucide-react`, GSAP 3.15 (`@gsap/react` + `ScrollTrigger`), CSS Scroll-Driven Animations y `@view-transition { navigation: auto }`.
- **Datos**: `@supabase/supabase-js` (`src/lib/supabase.ts`) para galería WebP, casos Antes/Después y moderación de reseñas.
- **i18n**: 5 idiomas (`es` en `/`, `ca` en `/ca/`, `fr` en `/fr/`, `en` en `/en/`, `de` en `/de/`). Contrato en `src/i18n/types.ts`.
- **Comandos**: `pnpm dev`, `pnpm build`, `pnpm preview`.
- **SOLO `pnpm`**: Prohibido usar `npm`, `npx` o `yarn`. Ejecutar siempre con `COREPACK_ENABLE_DOWNLOAD_PROMPT=0 pnpm <cmd>` (`pnpm@10.5.2`).

## 2. Verdad de negocio (`src/data/business.ts`)
- **Marca**: Ownet — empresa familiar de limpieza en L'Escala, Alt Empordà y Costa Brava.
- **Sede**: Carrer de Naintré, 98-100, 17130 L'Escala, Girona.
- **Contacto**: `+34 634 92 09 23` · `ownet.contacto@gmail.com` · Instagram: `@ownetoff` (`https://www.instagram.com/ownetoff/`) · Horario Lun–Sáb `09:00 – 18:00` · Respuesta en `24h`.
- **Logotipo**: `OwnetLogo` (`src/components/ui/logo.tsx`) estrictamente `#163300` (`forest`) o `#FFFFFF` (`white`). Nunca verde lima dentro del isotipo (Tomo 2 M8: evolucionar sin perder la marca).
- **Cobertura real (nunca contradecir)**:
  - **Todos los servicios + cambios turísticos (entradas desde 17:00h)**: `L'Escala`, `Sant Martí d'Empúries`, `Torroella de Montgrí`, `Sant Pere Pescador`.
  - **Solo Final de Obra y Reformas**: `Empuriabrava & Castelló d'Empúries`, `Roses`, `Figueres`, `Girona`.
- **Precios**: siempre visita previa gratuita para acordar **presupuesto fijo cerrado** o **por horas**. Material profesional incluido.

## 3. URLs y pantallas
| Ruta | Archivo | Notas |
| --- | --- | --- |
| `/` y `/[lang]/` | `src/pages/index.astro`, `src/pages/[lang]/index.astro` -> `HomeLanding.astro` | Landing completa rediseñada con estética cálida y familiar. |
| `/servicios/[slug]/` | `src/pages/servicios/[slug].astro` | 5 páginas SEO por servicio con flujo de 3 pasos y formulario preseleccionado. |
| `/zonas/[slug]/` | `src/pages/zonas/[slug].astro` | 8 páginas SEO por municipio respetando restricción Fin de Obra. |
| `/admin/` | `src/pages/admin/index.astro` + `AdminDashboard.tsx` | Panel privado (`noindex`): fotos WebP, Antes/Después, reseñas y activos SVG de marca. |

## 4. Sistema visual cálido (60-30-10 · WCAG 2.2 AA/AAA)
- **60 % Neutros cálidos mediterráneos**:
  - `--color-canvas: #FAF6F0` (lino cálido principal)
  - `--color-surface: #FFFDF9` (crema elevada)
  - `--color-stone: #F1EBE0` (avena para bandas alternas)
  - `--color-stone-deep: #E4DBC9`
- **30 % Estructura orgánica**:
  - `--color-wise-forest: #163300` (identidad Ownet, texto principal de alto contraste, footer)
  - `--color-wise-forest-soft: #214408`
  - `--color-ink: #1B2418`, `--color-muted: #535C4F`
  - `--color-border-subtle: #DDD3C2`, `--color-border-field: #8B7E6A` (contraste >= 3,1:1 en inputs)
- **10 % Acentos focales (Von Restorff L9 / F4)**:
  - `--color-wise-bright: #9FE870` (siempre con texto `#163300`, contraste > 10:1)
  - `--color-terracotta: #C86D44`, `--color-terracotta-soft: #F8EAE1` (calidez familiar)
- **Tipografía**:
  - Titulares: `Bricolage Grotesque` + palabras clave en cursiva con `Fraunces` (`--font-serif`).
  - Lectura e interfaz: `Plus Jakarta Sans` (`16px` mínimo en campos de formulario, `1.55` interlineado, `max-w-[65ch]`).
  - Cifras/horas: `tabular-nums`. Evitar `font-mono` en etiquetas cotidianas.
- **Radios anidados (Tomo 2 U9)**: `R_exterior = R_interior + padding` (ej. tarjeta `28px`, foto `18px` con `10px` padding).
- **Objetivos táctiles (Fitts L1 / U10)**: mínimo `44×44px` con `>= 8px` de separación.

## 5. Principios UX aplicados (Guías UX/UI/IA)
- **Navbar y Dock**: cápsula `rounded-full` transparente estilo Verdant (`backdrop-blur-2xl`), mismo fondo cristal en dropdowns, mínimo `92–104px` por item desktop, icono arriba y texto abajo, `LayoutGrid` para Servicios, activo blanco (`bg-white text-wise-forest`), hover lima, `Reservar` siempre lima (`#9FE870`). ScrollSpy determinista (`src/lib/use-active-section.ts`, excluye `#reservar`/footer). Móvil: solo barra inferior.
- **Iconos y accesibilidad**: prohibidos `Sparkles` y `SprayCan`. Radios/inputs ocultos siempre con `sr-only`.
- **Traducciones 5 idiomas**: textos compartidos de UI en `src/i18n/ui-strings.ts` (`es`, `ca`, `fr`, `en`, `de`) junto con `src/i18n/locales/*.ts`.
- **Mapa por distancia**: solo 2 verdes + 1 terracota (`#C86D44`): L'Escala HQ verde oscuro (`#163300`), cercanos verde claro (`#D4F0BA` + texto `#163300`, línea `#4E9A25`), lejanos solo Fin de Obra en terracota existente (`#C86D44`). Líneas SVG y tarjetas laterales siguen el mismo patrón.
- **N1 Visibilidad del estado**: `StatusFeedbackBar` global (`ownet:status`) con toast + barra de progreso de scroll + progreso en verde (`from-wise-leaf to-wise-bright`) en el asistente y confirmación.
- **P4/P5 Carga cognitiva y divulgación progresiva**: hero despejado con barra horizontal inferior (sin tapar la foto del equipo ni llenar de badges), `Antes y Después` con selector vertical de casos (sin métricas 2×2 duplicadas), servicios y galería en carrusel compacto sin filtros superfluos, FAQ exclusiva y formulario dividido en 3 pasos claros.
- **L11 Zeigarnik / L13 Pico-final / L20 Postel**: borrador en `localStorage` (`ownet_booking_draft_v1`), píldora para retomar, confirmación 3 pasos y normalización de teléfono.

## 6. Eventos y claves cliente
- `ownet:prefill-booking` — rellena servicio, pueblo, frecuencia, horas y paso en `BookingSection` desde Hero, Servicios o Mapa.
- `ownet:status` — `{ message: string; tone?: "ok" | "info" | "warn"; undoLabel?: string; onUndo?: () => void }` dispara el toast global.
- `ownet:draft-change` — sincroniza la píldora Zeigarnik con el borrador en `localStorage` (`ownet_booking_draft_v1`).

## 7. Hero y multimedia
- Foto hero a pantalla completa (`min-h-svh`, ancho y alto completos con scrim forest): `public/images/hero-equipo-limpieza.jpg` (persona trabajando en limpieza de hogar luminoso).
- Galería: carrusel horizontal compacto sin filtros, óptimo en móvil sin scroll vertical largo.
- Resto de imágenes: `public/images/services/*`, `public/images/ba-*` (respetadas y compatibles con Supabase).

## 8. Regla para futuras sesiones
Leer primero este `AGENTS.md` y editar solo los módulos implicados. No duplicar tokens fuera de `src/styles/globals.css`. No tocar la lógica de autenticación, compresión WebP ni consultas Supabase salvo que se pida explícitamente.
