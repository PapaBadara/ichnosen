// Palette catégorielle conforme à la charte Ichnosen (aucune teinte hors
// palette) : dégradé monochrome cuivre, ordre alterné foncé/clair pour rester
// distinguable entre voisins (barres groupées/empilées, treemap, sunburst).
export const SERIES = [
  "var(--series-1)",
  "var(--series-2)",
  "var(--series-3)",
  "var(--series-4)",
  "var(--series-5)",
  "var(--series-6)",
];

export const SERIES_HEX = ["#c5782d", "#3a2c1c", "#e6a355", "#6b4a26", "#d98f44", "#96612c"];

export const SEQUENTIAL_HEX = ["#3a2c1c", "#6b4a26", "#96612c", "#c5782d", "#e6a355"];

export function colorScaleFor(categories: string[]): Record<string, string> {
  const map: Record<string, string> = {};
  categories.forEach((c, i) => {
    map[c] = SERIES_HEX[i % SERIES_HEX.length];
  });
  return map;
}

/** Caps a category list to the validated 6-slot budget, folding the rest into "Autres". */
export function capCategories<T extends { label: string; value: number }>(
  items: T[],
  max = 6
): T[] {
  if (items.length <= max) return items;
  const sorted = [...items].sort((a, b) => b.value - a.value);
  const kept = sorted.slice(0, max - 1);
  const rest = sorted.slice(max - 1).reduce((sum, i) => sum + i.value, 0);
  return [...kept, { label: "Autres", value: rest } as T];
}
