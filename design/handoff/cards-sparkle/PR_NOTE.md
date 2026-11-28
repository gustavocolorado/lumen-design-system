## Qué cambia
- Variante `insight` en Card: rejilla, halo, destellos y una acción en la esquina, recortada de verdad (`clip-path`).
- `IntelligenceCard` (nuevo organismo): chip de Clara Intelligence, carrusel de insights sin autoplay y acción de esquina.
- `StatCard` acepta `insight`, `aside`, `footer`, `actions` y `valueSuffix`.
- `Tag variant="glass"`: el tag rojo translúcido "+12% vs. octubre".
- `ProgressBar` (nuevo átomo).
- Home, opción A: se conserva el layout de `home.png`. El aviso de IA pasa a ser la card insight y las 3 cifras toman la variante insight, en una zona oscura (`ThemeScope`) en ambos modos.
- Spec nueva en `components/card.md`.

## Tokens nuevos
| Token | Light | Dark | Justificación | Contraste |
|---|---|---|---|---|
| `effect.gridLine` | claraBlue.500 al 6% | skyBlue al 10% | Textura de la variante insight, en celdas de 32px (`space.8`) | decorativo, `aria-hidden` |
| `effect.glowStrong` | claraBlue.200 al 45% | claraBlue.450 al 75% | Halo de marca, sin degradados sueltos | decorativo |
| `effect.glowSoft` | claraBlue.200 al 18% | claraBlue.450 al 32% | Halo de las cards secundarias | decorativo |
| `effect.sparkle` | claraBlue.300 | claraBlue.100 | Destellos sin información | 14.4:1 (dark), `aria-hidden` |
| `motion.effect.sparkle` | 4800 ms | igual | Parpadeo lento; se apaga con movimiento reducido | — |
| `motion.effect.drift` | 14000 ms | igual | Deriva del halo; mismo criterio | — |
| `glass.critical` | red.500 al 8% | red.400 al 16% | El tag rojo sobre la card insight | `fg.critical` 5.32:1 |
| `glass.success` | green.500 al 10% | green.400 al 16% | Igual, éxito | 5.84:1 |
| `glass.info` | cyan.500 al 12% | cyan.400 al 16% | Igual, info | 5.85:1 |
| `glass.neutral` | neutral al 10% | navy.100 al 12% | Igual, neutral | — |

En el mismo PR: el modo oscuro pasa de la familia neutral a la navy, para combinar con la barra lateral (commit aparte).

## Tokens reutilizados
- `bg.base` (claraBlue.950) y `bg.surface` (navy.800) en lugar de `#070B1F` y `#0C1230`.
- `fg.highEmphasis`, `fg.mediumEmphasis` (`#A9B4D6` → navy.100, 11.5:1) y `fg.lowEmphasis` para los puntos (5.6:1).
- `border.focus` (claraBlue.400, 6.1:1) en lugar del foco lila.
- `radius.card` (24), `radius.control` (12) y `radius.xl` (16, botón de esquina).
- `intelligence.border` y `intelligence.fg` (verde spring) para el chip, en lugar del lila.
- `selection.base` para la barra de progreso (par nuevo contra `bg.highlight`).

## Accesibilidad
- Contraste comprobado con `scripts/check-contrast.mjs`: 164/164, más los cálculos de la tabla para los valores translúcidos.
- Teclado: puntos del carrusel (24 × 24) y acción de esquina (60 × 60) navegables con Tab, con foco visible, `aria-current` en el insight actual y `aria-live` cortés en el texto.
- Movimiento: halo y destellos se apagan con `prefers-reduced-motion`.
- axe pasa en el catálogo, que incluye las nuevas piezas.

## Qué recorté / pendientes
- **"Pagar" en azul (#1F76FF) con texto blanco** da 4.12:1 y falla AA, además de duplicar la acción alta de la página. Las acciones de la card quedaron en énfasis medio y bajo ("Agregar fondos", "Ver movimientos").
- **La estrella de cuatro puntas del logo** se cambió por un destello genérico, para no redibujar el logo como decoración.
- **El acento lila** se cambió por los tokens actuales de Clara Intelligence.
- **El borde de 8% de la card** se quitó: con el recorte real de la esquina no sigue el contorno, y la card se distingue por tono.
- **La opción B** (cambiar el layout de Home como en la referencia) se descartó porque rompe el antes/después del brief.
