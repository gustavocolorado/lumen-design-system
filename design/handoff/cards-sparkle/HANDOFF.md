# Handoff: Cards principales con destellos Clara → Prism

Este archivo y `insight-cards-reference.html` son el punto de partida para integrar la propuesta visual en el repo de Prism con Claude Code.

## Cómo usarlo

1. Copia esta carpeta al repo del kit como `design/handoff/cards-sparkle/`.
2. Crea una rama: `git checkout -b feat/card-insight-sparkle`.
3. Abre Claude Code en la raíz del repo y pega el prompt de abajo.
4. Revisa la propuesta de tokens **antes** de que escriba código: el prompt le pide detenerse ahí.

## Prompt para Claude Code

```
Lee README.md, KIT.md, brand/brand.md, tokens/tokens.json y components/ (sobre todo Banner y la variante Clara Intelligence).
Luego lee design/handoff/cards-sparkle/HANDOFF.md y abre insight-cards-reference.html como referencia visual.

Objetivo: llevar el look de esas cards a Prism a través de tokens y componentes, no con estilos sueltos.

Paso 1 (detente al terminar y espera mi validación):
- Mapea cada color, radio, espaciado y sombra de la referencia al token semántico existente más cercano en tokens.json.
- Lista lo que NO tenga equivalente como "token nuevo propuesto", con valor light y dark, justificación y contraste WCAG 2.2 AA calculado.
- No modifiques el logo ni la paleta de marca. Si la estrella de cuatro puntas choca con algo en brand/brand.md, dímelo.

Paso 2 (solo después de que yo apruebe):
- Agrega los tokens aprobados a tokens/tokens.json siguiendo la estructura primitive → semantic.
- Crea o extiende el componente Card con la variante "insight" (rejilla, halo, destellos, esquina recortada con acción) y documenta su spec en components/ como las demás.
- Respeta prefers-reduced-motion, foco visible, áreas táctiles ≥ 24px y roles accesibles.
- Escribe la nota de PR en design/handoff/cards-sparkle/PR_NOTE.md usando la plantilla de HANDOFF.md.
```

## Qué contiene la referencia

| Card | Elementos |
|---|---|
| Clara Intelligence | Chip con estrella, carrusel de 4 insights, texto principal, esquina recortada con flecha |
| Saldo disponible | Monto, metadato, botón primario "Pagar" y secundario "Movimientos" |
| Tarjetas corporativas | Tag de estado, monto usado contra límite, barra de progreso |

Los montos son placeholders (`[SALDO]`, `[GASTO]`, `[LÍMITE]`, `[N]`): sustitúyelos con los datos ficticios de `data/`.

## Valores crudos en la referencia (para mapear a tokens)

| Uso | Valor | Candidato en Prism |
|---|---|---|
| Fondo de página | `#070B1F` | `bg.canvas` (dark) |
| Superficie de card | `#0C1230` | `bg.surface` (dark) |
| Borde de card | `rgba(201,212,255,.08)` | `border.subtle` |
| Texto principal | `#FFFFFF` | `fg.highEmphasis` |
| Texto secundario | `#A9B4D6` (~8.6:1 sobre la card, estimado a mano) | `fg.lowEmphasis` |
| Acción primaria | `#1F76FF` | `claraBlue.500` (verificar) |
| Acento IA | `#9B8CFF` / `#542FF5` | color de Clara Intelligence en Banner |
| Foco | `#9B8CFF`, 2px, offset 3px | `border.focus` |
| Radio de card | 24px | `radius.xl` o nuevo |
| Radio de chip / botón | 12px / 16px | radios existentes |

## Tokens nuevos probables (requieren validación)

| Token | Valor dark | Por qué |
|---|---|---|
| `effect.grid.line` | `rgba(155,140,255,.10)`, celda 32px | Textura de la variante insight; múltiplo de la rejilla de 4px |
| `effect.glow.strong` / `.soft` | `#3D4BFF` al 75% / 32% | Halo de marca; un solo token evita degradados sueltos |
| `effect.sparkle.color` | `#D6DEFF` | Destellos decorativos (`aria-hidden`), no portan información |
| `motion.sparkle` | 4.8s ease-in-out, infinito | Parpadeo lento; se desactiva con `prefers-reduced-motion` |
| `motion.glow` | 14s ease-in-out, alterno | Deriva del halo; mismo criterio de movimiento reducido |

Falta definir los valores light. Lo más probable es que la rejilla y el halo bajen de opacidad o desaparezcan en light.

## Plantilla de nota de PR

```
## Qué cambia
- Variante `insight` en Card: rejilla, halo, destellos y acción en esquina recortada.

## Tokens nuevos
| Token | Light | Dark | Justificación | Contraste |

## Tokens reutilizados
- ...

## Accesibilidad
- Contraste comprobado con: ...
- Teclado: carrusel y acción navegables con Tab, foco visible.
- Movimiento: animaciones off con prefers-reduced-motion.

## Qué recorté / pendientes
- ...
```
