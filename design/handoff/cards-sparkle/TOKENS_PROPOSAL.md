# Cards con destellos → Prism · Paso 1: mapeo de tokens

Estado: **esperando validación**. No se ha tocado `tokens.json` ni ningún componente para esta propuesta.
Contraste calculado con la fórmula de WCAG 2.2 sobre los valores dark actuales de Prism (ya en navy, commit `b189fbf`).

## 1. Valores de la referencia → tokens existentes

| Uso | Referencia | Token Prism (dark) | Valor | Contraste |
|---|---|---|---|---|
| Fondo de página | `#070B1F` | `bg.base` | `claraBlue.950` #000D24 | — |
| Superficie de card | `#0C1230` | `bg.surface` | `navy.800` #0D182D | — |
| Borde de card | `rgba(201,212,255,.08)` | `border.subtle` | `navy.700` #19253E | decorativo |
| Texto principal | `#FFFFFF` | `fg.highEmphasis` | white | 17.71:1 |
| Texto secundario | `#A9B4D6` | `fg.mediumEmphasis` | `navy.100` #CFD0D3 | 11.48:1 |
| Puntos inactivos del carrusel | `#7C86AD` | `fg.lowEmphasis` | `navy.300` #8A919E | 5.59:1 (≥3:1 UI) |
| Acción primaria "Pagar" | `#1F76FF` + texto blanco | `primary.base` + `fg.onPrimary` | verde spring + navy | 12.4:1 (la referencia da **4.12:1 y falla AA**) |
| Acción secundaria "Movimientos" | borde blanco 18% | `Button variant="secondary"` | `border.control` navy.300 | 5.59:1 |
| Acento IA (chip, estrella) | `#9B8CFF` / `#542FF5` | `intelligence.border` / `intelligence.fg` | verde spring #86EA63 | 11.78:1 |
| Foco | `#9B8CFF`, 2px, offset 3px | `border.focus` | `claraBlue.400` #5C98F4, 2px | 6.12:1 |
| Radio de card | 24px | `radius.card` | 24 | — |
| Radio de chip | 12px | `radius.control` | 12 | — |
| Radio del botón de esquina | 16px | `radius.xl` (escala) | 16 | — |
| Barra de progreso | `#1F76FF → #9B8CFF` | `gradient.intelligence`, o `chart.bar` si no es IA | — | decorativo; el monto va en texto |
| Tag verde "[N] activas" | tinte 14% + `#7FE3AE` | ver tag nuevo abajo | — | 5.84:1 |

## 2. Tokens nuevos propuestos

| Token | Light | Dark | Por qué | Contraste |
|---|---|---|---|---|
| `effect.grid.line` | `claraBlue.500` al 6% | `brand.skyBlue` al 10% | Textura de la variante insight, en celda de 32px (`space.8`, múltiplo de 4). En azul de marca, no en lila | decorativo (1.22:1), `aria-hidden` |
| `effect.glow.strong` / `.soft` | `claraBlue.200` al 45% / 18% | `claraBlue.450` al 75% / 32% | Halo de marca; un solo token en lugar de degradados sueltos. En la referencia es `#3D4BFF`, cercano al azul de Clara | decorativo |
| `effect.sparkle` | `claraBlue.300` | `claraBlue.100` #DBE9FE | Destellos decorativos, sin información | 14.42:1, `aria-hidden` |
| `motion.effect.sparkle` | 4800 ms ease-in-out, infinito | igual | Parpadeo lento; apagado con `prefers-reduced-motion` | — |
| `motion.effect.drift` | 14000 ms ease-in-out, alterno | igual | Deriva del halo; mismo criterio | — |
| `tag.glass.{critical,success,info,neutral}` (fondo) | — (en claro se usa el Tag actual) | color 400 del estado al 16% sobre la card | **El tag rojo que pediste:** un tag translúcido que se funde con la card oscura, como el verde de la referencia | crítico `red.400` 5.32:1 · éxito `green.400` 5.84:1 · info `cyan.400` 5.85:1 |

## 3. Choques con la marca y con decisiones ya tomadas

1. **La estrella de cuatro puntas.** El path de la referencia es la estrella del logo de Clara. `brand.md` dice que el logo no se redibuja. Usarla como destello decorativo, repetida y animando su escala, se lee como redibujar o fragmentar el logo. **Propuesta:** usar un destello genérico (`Sparkle` de lucide, de una sola estrella) y dejar la chispa de IA solo en el chip "Clara Intelligence".
2. **"Pagar" en azul.** Choca con la pirámide de énfasis (la única acción alta es verde) y además falla AA (4.12:1). **Propuesta:** `primary`.
3. **Acento IA lila.** Ya movimos Clara Intelligence a la luz amarillo → azul y al verde spring. **Propuesta:** chip y estrella con los tokens `intelligence.*` actuales.
4. **Esquina recortada.** La referencia la simula pintando un cuadro del color de la página encima de la card. Eso se rompe sobre cualquier otro fondo, por ejemplo en modo claro. **Propuesta:** recortar de verdad con `mask` en la card, para que se vea lo que hay detrás.
5. **Layout de Home.** El brief pide el antes/después de `home.png` **sin cambiar el layout**. La referencia propone otra fila (una card ancha de IA y dos cards). Ver opciones abajo.
6. **Modo claro.** La referencia solo existe en oscuro.

## 4. Cómo entraría en Home (decisión pendiente)

- **Opción A (recomendada, respeta el brief):** el layout no cambia. El aviso de IA pasa a ser la card **insight** (ancho completo, con carrusel: "clasificó 128 gastos", "6 sugerencias por confirmar", "gasto +12% vs. octubre", "Papelería Lumbre vence 08 nov"). Las 3 StatCard toman la variante insight:
  - **Saldo disponible:** `$485,320.18`, "Cuenta Clara •• 4417", con "Pagar" y "Movimientos".
  - **Gasto de noviembre:** `$1,284,560.40` y el **tag rojo glass "+12% vs. octubre"** arriba a la derecha.
  - **Línea de crédito:** `$380,000.00` usados de `$500,000.00`, con barra de progreso (76%) y `$120,000.00` disponibles.
- **Opción B (igual a la referencia):** card insight de IA ancha + Saldo + Línea de crédito en una sola fila. Cambia el layout de Home y rompe el antes/después del brief.
- **Modo claro:** las cards insight se quedan en una zona oscura (`ThemeScope`), igual que hoy el aviso de IA. Así son el "30% navy" de la página. Alternativa: que sigan el tema y en claro bajen la rejilla y el halo, con los valores light de la tabla.
