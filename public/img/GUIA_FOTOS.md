# Guía de Imágenes (`/public/img`) — Academia Preuniversitaria Flores

Ya dejamos cargados el **logo oficial**, los **afiches oficiales** y las **6 fotos reales de sedes** extraídas de tu carpeta `academia/`.
Cuando tengas tus propias fotos de aulas, alumnos en clase o simulacros, solo reemplaza o agrega los archivos manteniendo estos nombres y tamaños recomendados (en formato `.webp` o `.jpg`):

| Archivo | Sección donde aparece | Tamaño recomendado | Estado actual |
|---|---|---|---|
| `logo-flores.png` / `.webp` | Navbar, Hero, Formulario, Footer | `512 × 512 px` (transparente) | Extraído del afiche oficial |
| `icon-192.png` / `icon-512.png` | Ícono PWA (instalar en celular) | `192×192` y `512×512 px` | Extraído del afiche oficial |
| `hero-1.webp` (o `.jpg`) | Fondo Hero slide 1 + CTA final | `1920 × 1080 px` (16:9) | Cargado con vista inicial (reemplazar por foto real de aula/alumnos) |
| `hero-2.webp` (o `.jpg`) | Fondo Hero slide 2 | `1920 × 1080 px` (16:9) | Cargado con vista inicial (reemplazar por foto real) |
| `hero-3.webp` (o `.jpg`) | Fondo Hero slide 3 | `1920 × 1080 px` (16:9) | Cargado con vista inicial (reemplazar por foto real) |
| `ingresantes-2027.webp` | Plana de Ingresantes + Open Graph | `1400 × 1986 px` | Afiche oficial `afiche_pre_parte1.png` optimizado |
| `docentes-2027.webp` | Galería institucional | `1400 × 1986 px` | Afiche oficial `afichre pre_parte2.png` optimizado |
| `vacacional-2027.webp` | Galería institucional | `1400 × 1986 px` | Afiche oficial `Afiche Vacacional divertido_parte1.png` |
| `escolar-2027.webp` | Galería institucional | `1400 × 1986 px` | Afiche oficial `Afiche vacacional divertido_parte2.png` |
| `sede-av-cusco.webp` | Sede Av. Cusco | `800 × 600 px` (4:3) | Foto real recortada del afiche |
| `sede-mariano-bellido.webp` | Sede Jr. Mariano Bellido 119 | `800 × 600 px` (4:3) | Foto real recortada del afiche |
| `sede-jr-sol.webp` | Sede Jr. Sol 481 | `800 × 600 px` (4:3) | Foto real recortada del afiche |
| `sede-quinones.webp` | Sede IEP José Abelardo Quiñones | `800 × 600 px` (4:3) | Foto real recortada del afiche |
| `sede-san-ramon.webp` | Sede IEP San Ramón | `800 × 600 px` (4:3) | Foto real recortada del afiche |
| `sede-milagros.webp` | Sede IEP Señor de los Milagros | `800 × 600 px` (4:3) | Foto real recortada del afiche |

### Fotos adicionales que puedes agregar en cualquier momento
- `aula-1.webp`, `aula-2.webp`, `simulacro-1.webp` (`1200 × 800 px`): Agrégalas en `public/img/` y regístralas en el arreglo `gallery` dentro de `src/config/siteConfig.ts`.
- `testimonio-1.webp` (`400 × 400 px`): Agrégala junto con el testimonio real en `testimonials` dentro de `src/config/siteConfig.ts` (la sección aparecerá automáticamente).
- **Fase 2 (Video de fondo):** Coloca tu video liviano (< 8 MB, MP4 H.264) en `public/video/hero-flores.mp4` y cambia `enableHeroVideo: true` en `src/config/siteConfig.ts`.
