# Media manifest — nuevos assets procesados (2026-11-27)

Todos los archivos están en `images/media/`. Originales respaldados en `images/originals/`.

## Convención
- `<slug>.webp` → versión media (máx 800 px ancho) para cards, thumbs, mobile.
- `<slug>-lg.webp` → versión grande (máx 1600 px ancho) para hero, lightbox, fondo.
- `<slug>.mp4` + `<slug>.webm` → video sin audio, máx 1280 px ancho.
- `<slug>-poster.webp` → frame estático para `poster=""` o fallback.

## Fotos ceremoniales (6)

| Slug | Descripción | Uso sugerido |
|---|---|---|
| `altar-orishas-trono` | Trono completo con 6 Orishas vestidos (tejidos de colores, lentejuelas), piso cubierto de frutas, cortinajes amarillo/verde/granate. Horizontal, muy impactante. | **Hero candidate alterno**, sección "Iniciaciones", intro del templo |
| `altar-frutas-tambor` | Altar con frutas, manos tocando tambor en primer plano, cortina plateada con pompones. Vertical. | Sección "Toque de cajón y güiro", "Entrega de santos" |
| `elegua-cowries` | Sopera ritual con cowries, varas de palma y arco iris de cuentas sobre pared de madera. Vertical. | Sección "Consulta con caracol", "Eleggua" |
| `ana-tambor-mascara` | Máscara tallada en madera oscura sobre tambor Añá con flecos de rafia. Muy místico. | Sección "Toque de tambor", hero de sección |
| `ana-ara-imale-detalle` | Detalle de persona con tambor Añá, hierbas verdes, mandil bordado en oro "AÑÁ ARÁ IMALÉ". Vertical. | Card de "Toque de tambor", galería |
| `tambores-pared` | 4 tambores batá colgados sobre pared blanca. Composición minimalista. | Separador de sección, fondo sutil |

## Babalawo / ceremonias humanas (2)

| Slug | Descripción | Uso sugerido |
|---|---|---|
| `babalawo-altar-girasoles` | Babalawo sonriente junto a altar con girasoles y platos con granos (consulta/ebbó). Vertical. | Sección "Consultas", "Nosotros", testimonios |
| `babalawo-interior` | Babalawo sentado, relajado, junto a sopera y cortinaje blanco bordado. Vertical. | Sección "Nosotros", "Agendar" |

## La Habana — raíces (3)

| Slug | Descripción | Uso sugerido |
|---|---|---|
| `habana-carro-azul` | Carro clásico azul frente al Capitolio de La Habana. Postal clásica. Vertical, muy editorial. | **Sección "Nuestras raíces"** / viaje a Cuba |
| `habana-carretera` | Vista desde interior de carro clásico (verde), carretera cubana con río y palmeras al fondo. | Hero de sección "Raíces", textura de fondo |
| `habana-capitolio-selfie` | Selfie del babalawo frente al Capitolio con palmeras. | Thumbnail, mosaico, testimonio-tipo |

## Videos (4 — 3 originales + 1 hero loop)

| Slug | Duración | Peso mp4/webm | Descripción |
|---|---|---|---|
| `hero-loop` | 14 s (loop) | 1.9 MB / 3.0 MB | **Recorte del toque Añá** optimizado para loop de hero. Muestra tambores batá, cocos, mandiles bordados. Sin audio. |
| `toque-ana-ceremonia` | 45 s | 8.6 MB / 11.4 MB | Ceremonia completa de toque Añá. Horizontal. Para sección de "Toque de tambor". |
| `tambor-ana-camino` | 13 s | 2.7 MB / 3.1 MB | Persona caminando con tambor Añá envuelto en hierbas. Horizontal. Ritual previo. |
| `tambor-palo` | 21 s | 2.9 MB / 3.5 MB | Toque de palo (vertical). Manos tatuadas golpeando con varas. Ideal mobile. |

Cada video tiene además:
- `<slug>-poster.webp` (frame estático)
- `hero-poster.webp` (1920 px) + `hero-poster-sm.webp` (900 px, mobile fallback)

## Ejemplo de uso HTML

```html
<!-- Hero con video loop -->
<video autoplay muted loop playsinline
       poster="images/media/hero-poster.webp"
       class="hero-video">
  <source src="images/media/hero-loop.webm" type="video/webm">
  <source src="images/media/hero-loop.mp4" type="video/mp4">
</video>

<!-- Imagen responsive -->
<picture>
  <source srcset="images/media/altar-orishas-trono-lg.webp" media="(min-width: 768px)">
  <img src="images/media/altar-orishas-trono.webp" alt="Trono de Orishas" loading="lazy">
</picture>
```

## Tamaño total
~40 MB en `images/media/` (incluye videos completos). Si quieres podar, el único video indispensable es `hero-loop`; los demás se cargan bajo demanda en su sección.
