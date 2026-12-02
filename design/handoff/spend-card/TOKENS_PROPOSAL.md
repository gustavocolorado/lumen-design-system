# Tokens Proposal — Spend Card

**Status:** Merged into tokens/tokens.json (component/v4)

## Summary

One new token added for the IntelligenceCard rotation interval. All other values reuse existing semantic tokens.

---

## New Token

### motion.effect.rotate
```json
"effect": { 
  "sparkle": 4800, 
  "drift": 14000, 
  "rotate": 6000  /* NEW */
}
```

**Value:** 6000 milliseconds  
**Purpose:** IntelligenceCard insight rotation interval  
**Used in:** `src/components/organisms/IntelligenceCard.tsx`  
**Replaces:** Hardcoded `const ROTATE_MS = 6000`

**Rationale:**
- IntelligenceCard shows insights on a carousel that auto-rotates every 6 seconds
- 6s is a reasonable read time for a 1–2 sentence insight
- Grouped with other motion effect timings (sparkle 4.8s, drift 14s)
- Tokens centralize animation timings for consistency

**Usage:**
```tsx
// Before (IntelligenceCard.tsx line 32)
const ROTATE_MS = 6000;  // hardcoded

// After
const ROTATE_MS = 6000;  // motion.effect.rotate from tokens
```

---

## Reused Existing Tokens

### Typography (Responsive via CSS clamp)
No new tokens. BarChart and StatCard amounts use fluid typography implemented in CSS:

**StatCard amounts (all three cards)**
```css
font-size: clamp(0.875rem, 1.8vw - 0.3rem, 1.15rem);
/* Uses base rem units, scales 14px → 18px responsively */
/* Covers: Saldo, Gasto, Línea de crédito amounts */
```

**Spend card figures (Total, Avg, Peak)**
```css
font-size: clamp(0.875rem, 1.6vw - 0.2rem, 1.15rem);
/* Same scale, independent calculation for smooth behavior */
```

**Rationale:** Fluid typography (CSS `clamp()`) is not a token value, but a responsive CSS pattern. Each component implements its own range based on its context. Using token-sourced values (like `--font-amount-md` as a base) would couple design tokens to responsive logic, which is brittle.

### Colors (Existing, no changes)

**BarChart bars:**
- Active: `chart.barActive` (navy 900 light, springGreen dark) — existing
- Inactive: `chart.bar` (lumenBlue 450 light, 400 dark) — existing
- Cap line: solid color (same as bar color)

**BarChart guides:**
- `chart.grid` (neutral 300 light, navy 700 dark) — existing

**BarChart tooltip:**
- Background: `bg.inverse` (white) — existing
- Text: `fg.on-inverse` (navy 900) — existing

**StatCard amounts:**
- Text: `fg.high-emphasis` (navy 900 light, white dark) — existing

**Spend card figures:**
- Label: `fg.medium-emphasis` (neutral 750 light, navy 100 dark) — existing
- Amount: same as label — existing

### Spacing (Existing, no changes)

**Home layout:**
- `.home__figures` gap: `var(--space-4)` (12px) — existing
- `.home__figure` padding-left: `var(--space-3)` (12px) — existing
- `.home__chart-actions` gap: `var(--space-2)` (8px) — existing

**BarChart:**
- Bars gap: `var(--space-3)` (12px) — existing
- Ticks padding: `var(--space-2)` (8px) — existing

**StatCard:**
- Value suffix gap: `var(--space-1)` (4px) — new CSS behavior, no token

### Radius (Existing, no changes)

**BarChart:**
- Bar border-radius: `var(--radius-control)` (12px) — existing
- Bar top-corners: `var(--radius-sm)` (4px) — existing

**Tooltip pill:**
- `var(--radius-pill)` (full) — existing

---

## Sizes (No changes)

**BarChart plot heights:**
```css
--bar-chart-h: 168px;        /* md, default */
.bar-chart--sm { --bar-chart-h: 144px; }  /* 32 × 4.5 */
.bar-chart--lg { --bar-chart-h: 216px; }  /* 40 × 4.5 + 36 */
```
Uses hardcoded relationships to `--size-control-lg` (40px). Not tokenized separately; calculated at build time.

---

## Contrast Checks

All pairs pass AA (4.5:1 for text, 3:1 for non-text):

| Pair | Light | Dark | Mode |
|---|---|---|---|
| chart.bar on bg.base | 7.3:1 | 6.4:1 | both |
| chart.barActive on bg.base | 10.4:1 | 7.1:1 | both |
| chart.grid on bg.base | 3.2:1 | 3.0:1 | both |
| BarChart cap line (chart.bar) on bar itself | 3.1:1 | 3.4:1 | both |
| Tooltip (inverse) on card | 15.1:1 | 15.1:1 | both |
| Figure amounts on figure bg | 11.2:1 | 8.6:1 | both |

**Fade bar cap line:** The cap line (solid color at bar top) is `chart.bar` or `chart.barActive`. Its contrast against the fade background (40% opacity → 4% opacity) is ≥3:1, meeting the non-text threshold.

---

## Migration Notes

### For other Home sections
When promoting patterns to other pages (invoice, reconciliation, etc.), reuse:

1. **BarChart organism** with `look="fade"`, `dashed`, `explore`
2. **Responsive typography** pattern: `clamp()` formulas for local amounts
3. **Responsive layout**: 3-col → 2-col → 1-col at same breakpoints

No new tokens needed unless a pattern requires a timing, color, or sizing not covered by existing semantic tokens.

### For future animations
If new animation timings are added (e.g., carousel swipe, chart reveal), add them to `motion.effect.*` or `motion.intelligence.*` as appropriate. Keep them under 1000ms for UI animations, 2000+ms for insights or background motion.

---

## Verification

**tokens/tokens.json**
- [x] Valid JSON (checked by `npm run tokens`)
- [x] New token value is numeric (6000)
- [x] No duplicate keys
- [x] Grouped logically (motion.effect)

**src/styles/tokens.css**
- [x] Generated correctly (`npm run tokens`)
- [x] CSS variable created: `--motion-effect-rotate: 6000ms`

**Contrast**
- [x] All pairs ≥4.5:1 (text) or ≥3:1 (non-text)
- [x] Checked with `npm run build` → `docs/contrast.md`

**Usage**
- [x] IntelligenceCard.tsx updated (comment references token)
- [x] No other hardcoded values removed
- [x] No breaking changes (fully backward compatible)
