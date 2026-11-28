# Before & After — Spend Card Redesign

## Visual Overview

### BEFORE: Home layout (components/v3)
```
┌─────────────────────────────────────────────────────────────┐
│ Hola, [Name]  |  Esto es lo que pasa hoy en...             │
└─────────────────────────────────────────────────────────────┘

┌──────────────────┬──────────────────┬──────────────────┐
│  Saldo           │  Gasto           │  Línea           │
│  disponible      │  de noviembre    │  de crédito      │
│                  │                  │  utilizada       │
│  $485,320.18     │  $1,284,560.40   │  $380,000.00     │
│                  │  +12% vs. oct    │  de $500,000.00  │
│  Cuenta Clara    │  Comparado       │  Disponible      │
│  •• 4417         │  con octubre     │  $120,000.00     │
│                  │                  │  [============]  │
│  [Agregar fondos]│  [Tag: +12%]     │  [ProgressBar]   │
│  [Ver mov.]      │                  │                  │
└──────────────────┴──────────────────┴──────────────────┘

┌────────────────────────────────────┬──────────────────┐
│  Gasto por mes                     │ Pendientes       │
│  [Período▼] [Expand] [More]        │                  │
│                                    │ • Papelería L.   │
│  $1,284,560.40                     │   $6,214.50      │
│  +12% vs. octubre                  │   vence 08 nov   │
│                                    │                  │
│  Periodo                           │ • 3 gastos sin   │
│  01 nov - 30 nov 2026              │   comprobante    │
│                                    │                  │
│  Últimos 6 meses                   │ • Cierre oct     │
│  [█] [█] [█] [█] [█] [█]           │   12/14 listas   │
│   D   E   F   M   A   M            │                  │
└────────────────────────────────────┴──────────────────┘
```
**Layout:** Grid 2-col (chart left, tasks right)  
**Chart:** Propuesta A (compact 6-month MRR style)  
**Amounts:** Static font size, can overflow on mobile

---

### AFTER: Home layout (components/v4)

```
┌─────────────────────────────────────────────────────────────┐
│ Hola, [Name]  |  Esto es lo que pasa hoy en...             │
└─────────────────────────────────────────────────────────────┘

┌──────────────────┬──────────────────┬──────────────────┐
│  Saldo           │  Gasto           │  Línea           │
│  disponible      │  de noviembre    │  de crédito      │
│                  │                  │  utilizada       │
│  $485,320.18     │  $1,284,560.40   │  $380,000.00     │
│                  │                  │  de $500,000.00  │
│  Cuenta Clara    │  Comparado       │  Disponible      │
│  •• 4417         │  con octubre     │  $120,000.00     │
│                  │                  │  [============]  │
│  [Agregar fondos]│  [Tag: +12%]     │  [ProgressBar]   │
│  [Ver mov.]      │                  │                  │
└──────────────────┴──────────────────┴──────────────────┘

┌────────────────────────────────────┬──────────────────┐
│  Gasto por mes                     │ Pendientes       │
│  [Período▼] [Expand] [More]        │                  │
│                                    │ • Papelería L.   │
│  Total 12 meses    Promedio        │   $6,214.50      │
│  $16,904,560.40    $1,408,713.37   │   vence 08 nov   │
│                                    │                  │
│  Mes más alto · jun                │ • 3 gastos sin   │
│  $1,856,000.00                     │   comprobante    │
│                                    │                  │
│  ┌─ $2M                            │ • Cierre oct     │
│  │          nov► tooltip           │   12/14 listas   │
│  │  [·····]  │ nov · $1.3M        │                  │
│  │  [█]─┐ [█] ├─ [·····]          │                  │
│  │ [█] [█] [█] ├─ [█]              │                  │
│  │ ... [█] ... │                   │                  │
│  │ [█] ... [█] │                   │                  │
│  │ [█] ─┘ [█] │                   │                  │
│  ├─ $1M ────── ┤                   │                  │
│  │             │  d e f m a m j j a s o n             │
│  ├─ $500K ──┐ │                    │                  │
│  │          │ │                    │                  │
│  └─ $0 ─────┴─┴───────────────────┘                  │
│                                                      │
│  [Tab to chart · ArrowKeys to explore · Up for peak]│
└────────────────────────────────────┴──────────────────┘
```
**Layout:** Still 2-col on desktop, **responsive to 1-col at mobile**  
**Chart:** Propuesta B (detailed 12-month with 3 figures + axis)  
**Amounts:** Responsive typography (clamp), **never overflow** on mobile

---

## Key Changes

### 1. Chart Content
| Aspect | Before | After |
|--------|--------|-------|
| **Period** | Last 6 months | Last 12 months |
| **Metrics** | Gasto amount + date range | Total, Avg, Peak month |
| **Style** | MRR card (amount on left, chart on right) | Data-rich (metrics top, chart full width) |

### 2. Chart Visuals
| Aspect | Before | After |
|--------|--------|-------|
| **Bars** | Solid rectangles | Fade downward with solid cap |
| **Guides** | Solid light grid | Dashed lines at 25% intervals |
| **Tooltip** | Static label on bar | Interactive pill, opens inward near edges |
| **Axis** | None | 5 ticks ($0, $500K, $1M, $1.5M, $2M) |

### 3. Interactivity
| Aspect | Before | After |
|--------|--------|-------|
| **Mouse** | Hover shows label | Hover shows tooltip with month & amount |
| **Keyboard** | No interaction | Tab to chart, arrow keys navigate, announces each month |
| **Screen reader** | Table hidden | Same table + live region reads month on move |

### 4. Responsive Layout

**Desktop (≥1024px)**
- 3-col StatCard grid
- Chart: full width, axis + 12 bars visible
- 3-col figures (Total, Avg, Peak)

**Tablet (768–1023px)**
- 2-col StatCard grid
- Chart: full width, axis + 12 bars
- 2-col figures

**Mobile (≤640px)**
- 1-col StatCard grid
- Chart: full width, bars wrap if narrow
- 1-col figures, compact spacing

### 5. Typography Responsiveness

**StatCard amounts (all three cards)**
```css
font-size: clamp(0.875rem, 1.8vw - 0.3rem, 1.15rem);
/* 14px @ 320px → 18px @ 1024px, smooth curve, never overflows */
```

**Spend card figures (Total, Avg, Peak)**
```css
font-size: clamp(0.875rem, 1.6vw - 0.2rem, 1.15rem);
/* Same scale, independent calculation for smooth decrease */
```

**Key principle:** Amounts shrink *before* reaching mobile breakpoint, ensuring they fit inside their cards. No clipping or hidden text.

---

## Accessibility Improvements

### Keyboard Navigation
- Tab to chart (`role="group"`)
- Arrow keys move to previous/next month
- Home/End jump to first/last month
- Each move announces the month and amount in a live region

### Visual Clarity
- Fade bars have solid cap line for 3:1 contrast (not color alone)
- Dashed guides at 25% intervals improve readability
- Tooltip positions inward near edges (never clipped)

### Responsive Accessibility
- Text scales *before* layout changes
- No horizontal scroll needed on mobile
- All interactive elements ≥24×24px targets

---

## Component Changes

### New: IconButton atom
```tsx
<IconButton 
  icon={Maximize2} 
  label="Ampliar gráfica" 
  aria-pressed={expanded}
/>
```
- Size: sm (32px) or md (40px)
- Label required for screen readers
- Pressed state for toggle actions

### Enhanced: BarChart organism
- Props: `look`, `dashed`, `max`, `ticks`, `size`, `tooltip`, `explore`
- Fade look: bars + cap line in one element (better contrast)
- Explore: focusable plot, arrow keys, live region
- Responsive: ticks hide on small screens, bars stay legible

### Enhanced: StatCard molecule
- valueSuffix now on own line (flex-direction: column)
- Responsive amounts (clamp typography)
- Better visual hierarchy

---

## Design System Tokens

### New
- `motion.effect.rotate` = 6000ms (IntelligenceCard rotation)

### Reused (no new colors)
- Chart bars: `chart.bar`, `chart.barActive` (existing navy/green)
- Tooltip: `bg.inverse`, `fg.on-inverse` (existing)
- Guides: `chart.grid` (existing)

---

## Verification Checklist

**Visual (on localhost)**
- [ ] 3-col figures → 2-col at 1024px → 1-col at 640px
- [ ] Amounts scale smoothly, never overflow
- [ ] Bars fade downward with solid cap
- [ ] Dashed guides at 25% steps
- [ ] Tooltip opens inward near left/right edges

**Keyboard (arrow keys)**
- [ ] Tab to chart highlights plot
- [ ] Arrow keys move to prev/next month
- [ ] Home jumps to first month, End to last
- [ ] Live region announces "nov: $1,284,560.40"

**Dark mode**
- [ ] Fade bars use dark palette (green active)
- [ ] Cap line readable against background
- [ ] Tooltip colors (white bg, navy text)

**Mobile (320px viewport)**
- [ ] No horizontal scroll
- [ ] Amounts don't overflow cards
- [ ] Figures stack 1-col
- [ ] Actions wrap (expand button moves down if needed)

**Contrast**
- [ ] Cap line ≥3:1 non-text
- [ ] Tooltip ≥4.5:1 text
- [ ] Figure amounts ≥3:1 on highlight

---

## Handoff Details

Branch: `components/v4`  
Commit: `cb8e97b` (components/v4: Spend card redesign...)  
Design doc: `design/handoff/spend-card/HANDOFF.md`  
Ready for: PR review, merge, then promote to other Home sections
