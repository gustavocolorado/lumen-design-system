/* Sample figures shared by the previews and the uses of the chart. */
import type { BarDatum } from "../components/organisms";

export const months: BarDatum[] = [
  { label: "jun", fullLabel: "junio 2026", value: 1856000 },
  { label: "jul", fullLabel: "julio 2026", value: 1320000 },
  { label: "ago", fullLabel: "agosto 2026", value: 1510000 },
  { label: "sep", fullLabel: "septiembre 2026", value: 1180000 },
  { label: "oct", fullLabel: "octubre 2026", value: 1146000 },
  { label: "nov", fullLabel: "noviembre 2026", value: 1284560 },
];

export const thousands = (value: number) => `$${Math.round(value / 1000).toLocaleString("es-MX")}K`;
