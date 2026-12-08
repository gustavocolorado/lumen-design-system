/*
 * Search over the sheets, without a library: match by name, other names, intent and properties, forgive typing
 * mistakes, and say why each result is there.
 */
import { synonyms, topics, type Sheet } from "./sheets";

export type Match = {
  sheet: Sheet;
  score: number;
  /** Why it came up, such as: Also called "chip". Empty when the name itself matched. */
  reason: string;
  /** Only found by correcting the spelling: shown as a suggestion. */
  approximate: boolean;
};

/** Words that say nothing about a component, in both languages. */
const filler = new Set(
  "a al algo an and como con de del el en es for la las lo los mi mostrar o of on one or para por que quiero necesito se show the to un una unos y something i need want".split(" "),
);

export const normalize = (text: string) =>
  text
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

const words = (text: string) => normalize(text).split(/[^a-z0-9]+/).filter(Boolean);

/** Edit distance, with a swap of two neighbor letters counting as one mistake. */
function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

/** 1 for the same word, less for a start of word or a misspelling, 0 for no match. */
function likeness(query: string, word: string): number {
  if (query === word || query === `${word}s` || word === `${query}s`) return 1;
  if (query.length >= 3 && word.startsWith(query)) return 0.8;
  if (query.length < 4) return 0;
  const allowed = query.length >= 7 ? 2 : 1;
  return Math.abs(query.length - word.length) <= allowed && distance(query, word) <= allowed ? 0.5 : 0;
}

/** The word and the other ways of writing it. */
const ways = (term: string) => synonyms.find((group) => group.includes(term)) ?? [term];

type Source = { weight: number; text: string; reason: string };

function sources(sheet: Sheet): Source[] {
  return [
    { weight: 100, text: `${sheet.name} ${normalize(sheet.name).replace(/ /g, "")}`, reason: "" },
    ...sheet.aliases.map((a) => ({ weight: 80, text: a, reason: `Also called “${a}”` })),
    ...sheet.intents.map((i) => ({ weight: 60, text: i, reason: `For “${i}”` })),
    { weight: 30, text: `${sheet.summary} ${sheet.useWhen}`, reason: "Mentioned in its description" },
    ...sheet.props.map((p) => ({ weight: 20, text: [p.name, p.figma, ...(p.options ?? [])].join(" "), reason: `Has the property ${p.name}` })),
  ];
}

export function search(all: Sheet[], query: string): Match[] {
  const typed = words(query);
  const terms = typed.filter((w) => !filler.has(w));
  const wanted = terms.length ? terms : typed;
  if (!wanted.length) return all.map((sheet) => ({ sheet, score: 0, reason: "", approximate: false }));
  const whole = typed.join(" ");

  const matches = all
    .flatMap((sheet): Match[] => {
      const list = sources(sheet).map((s) => ({ ...s, words: words(s.text), phrase: words(s.text).join(" ") }));
      let score = 0;
      let matched = 0;
      let sure = 0;
      let best = { score: 0, reason: "" };
      for (const term of wanted) {
        let top = { score: 0, quality: 0, reason: "" };
        for (const source of list) {
          const quality = Math.max(0, ...ways(term).flatMap((way) => source.words.map((w) => likeness(way, w))));
          if (source.weight * quality > top.score) top = { score: source.weight * quality, quality, reason: source.reason };
        }
        if (!top.score) continue;
        matched++;
        if (top.quality >= 0.8) sure++;
        score += top.score;
        if (top.score > best.score) best = top;
      }
      // A long sentence only needs half of its words to point at a component.
      if (matched < Math.ceil(wanted.length / 2)) return [];
      // The exact name or other name, typed whole, wins over scattered words.
      const exact = list.find((s) => s.weight >= 60 && ways(whole).includes(s.phrase));
      if (exact) {
        score += exact.weight * 5;
        best = { score, reason: exact.reason };
      }
      return [{ sheet, score: score * (matched / wanted.length), reason: best.reason, approximate: !exact && sure === 0 }];
    })
    .sort((a, b) => b.score - a.score || a.sheet.name.localeCompare(b.sheet.name));

  // Guesses only help when nothing matched for sure: next to a real result they are noise.
  const sure = matches.filter((m) => !m.approximate);
  const direct = sure.length ? sure : matches;
  return withTopic(all, direct, wanted, whole, query.trim());
}

/**
 * A search made only of a topic's words ("datos", "dashboard") brings the topic's components in their order of
 * usefulness. A component called exactly that still goes first, and other direct matches stay after the topic.
 */
function withTopic(all: Sheet[], direct: Match[], wanted: string[], whole: string, asked: string): Match[] {
  const topic = topics.find((t) => {
    const known = t.words.flatMap(words);
    return wanted.every((term) => known.some((w) => likeness(term, w) >= 0.8));
  });
  if (!topic) return direct;

  const exact = direct.filter((m) => [m.sheet.name, ...m.sheet.aliases].some((a) => words(a).join(" ") === whole));
  const related = topic.components.flatMap((name): Match[] => {
    const sheet = all.find((s) => s.name === name);
    if (!sheet || exact.some((m) => m.sheet === sheet)) return [];
    return [{ sheet, score: 0, reason: `Related to “${asked}”`, approximate: false }];
  });
  const rest = direct.filter((m) => !m.approximate && !exact.includes(m) && !topic.components.includes(m.sheet.name));
  return [...exact, ...related, ...rest];
}

/** Names without a sheet that the query points at, so the search never suggests that they don't exist. */
export function named(names: string[], query: string): string[] {
  const whole = words(query).join("");
  if (whole.length < 3) return [];
  return names.filter((name) => words(name).join("").startsWith(whole));
}
