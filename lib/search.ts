import type { Place } from "../data/places";

// Understands everyday words in English and Spanish. It all runs in the
// browser, so nobody's search is ever sent or saved.
export const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’']/g, "");

const SKIP = new Set(
  "a an the i im me my we is are be to for in on at of or and with where can find get go need want looking some any place places somewhere spot spots something good near make night evening now open have has there can new that please help tengo puedo cerca madison tonight today weekend monday tuesday wednesday thursday friday saturday sunday lgbt lgbtq gay queer un una el la los las de del en para con quiero necesito busco donde lugar lugares algo que y o hoy noche"
    .split(" ")
);

const has = (re: RegExp) => (p: Place, t: string) => re.test(t);
const ids = (...x: string[]) => (p: Place) => x.includes(p.id);
type Test = (p: Place, text: string) => boolean;
const or = (...f: Test[]): Test => (p, t) => f.some((g) => g(p, t));

const IDEAS: { words: string; label: string; test: Test }[] = [
  { words: "sober dry nonalcoholic alcohol-free sobrio sobria", label: "sober", test: or(has(/sober|substance-free|al-anon/), (p) => p.kind === "Cafe" && p.id !== "cargo-coffee", ids("room-of-ones-own", "curious-crafter")) },
  { words: "quiet calm chill relaxed cozy study tranquilo tranquila calma estudiar", label: "quiet", test: or((p) => ["Cafe", "Bookstore", "Tea", "Bookstore bar", "Craft studio", "Arts space"].includes(p.kind), ids("gay-gray-beyond", "moms-bar")) },
  { words: "dance dancing club clubbing party bailar discoteca fiesta", label: "dancing", test: has(/danc|dj|nightclub|\bclub\b.*(floor|dj)/) },
  { words: "drink drinks bar bars beer cocktail pub cerveza trago tragos", label: "drinks", test: has(/\bbar\b|brew|tap|wine|pub|beer|drinks/) },
  { words: "coffee cafe tea cafeteria te", label: "coffee", test: (p, t) => p.need === "food" && /coffee|cafe|tea/.test(t) },
  { words: "eat food dinner lunch breakfast brunch hungry restaurant comer comida cena almuerzo desayuno restaurante", label: "food", test: (p, t) => p.need === "food" || /with food/.test(t) },
  { words: "vegan vegetarian vegano vegana vegetariano", label: "vegan", test: has(/vegan/) },
  { words: "date romantic cita romantico", label: "a date", test: or(ids("dvino", "square-wine", "heritage-tavern", "stageq", "leopolds", "giant-jones")) },
  { words: "lesbian lesbians sapphic dyke wlw lesbiana lesbianas women", label: "lesbian", test: has(/lesbian|dyke|queer women|woman owned/) },
  { words: "trans transgender transgenero nonbinary enby", label: "trans", test: has(/\btrans\b|transgender|gender-affirming|hormone|any gender/) },
  { words: "hormones hrt hormone testosterone estrogen gender-affirming hormonas", label: "hormones", test: has(/hormone/) },
  { words: "doctor clinic health medical medico doctora clinica salud", label: "health care", test: (p) => p.need === "health" },
  { words: "hiv sti std test tested testing prep pep vih its examen prueba pruebas", label: "HIV and STI care", test: has(/\bhiv\b|\bsti\b|\bprep\b|safer sex/) },
  { words: "condoms condom lube condones", label: "safer sex supplies", test: has(/safer sex/) },
  { words: "therapy therapist counseling counselor terapia psicologo", label: "counseling", test: has(/counsel/) },
  { words: "teen teens youth kid kids young school joven jovenes adolescente", label: "young people", test: has(/teen|youth|young people|students, gsa/) },
  { words: "student students campus uw college estudiante estudiantes universidad", label: "campus", test: has(/student|campus|uw.madison/) },
  { words: "elder elders older senior seniors 50+ mayor mayores", label: "50 and up", test: has(/elder|50\+/) },
  { words: "friends friend community meet people social group groups lonely amigos amigas comunidad conocer gente grupo", label: "meeting people", test: (p) => p.need === "people" && p.kind !== "Park" && p.kind !== "News" },
  { words: "sport sports hockey rugby softball exercise deporte deportes", label: "sports", test: (p) => p.kind === "Sports" },
  { words: "music concert concerts live musica concierto conciertos sing choir", label: "music", test: has(/music|concert|chorus|\bdj|open mic/) },
  { words: "drag queen show", label: "drag", test: has(/\bdrag\b/) },
  { words: "book books bookstore read reading libro libros libreria leer", label: "books", test: has(/book|library/) },
  { words: "art arts craft crafts theater theatre arte teatro", label: "art", test: has(/\bart|craft|theat|knit/) },
  { words: "gift gifts shop shopping store regalo regalos tienda comprar", label: "shopping", test: (p) => p.need === "shop" && p.kind !== "Theater" },
  { words: "pet dog cat perro gato mascota", label: "pets", test: has(/\bpet/) },
  { words: "church faith religion worship iglesia fe religion christian", label: "faith", test: (p) => p.need === "faith" },
  { words: "jewish synagogue judio sinagoga", label: "Jewish", test: has(/jewish|synagogue/) },
  { words: "legal law lawyer name-change abogado", label: "legal help", test: has(/legal/) },
  { words: "housing homeless shelter vivienda", label: "housing", test: has(/housing|homeless/) },
  { words: "volunteer volunteering help-out voluntario voluntariado", label: "volunteering", test: has(/volunteer/) },
  { words: "history historic historia", label: "history", test: has(/history|historic|archive/) },
];

const textOf = (p: Place) => norm(`${p.name} ${p.kind} ${p.about} ${p.why} ${p.address ?? ""}`);

export function search(places: Place[], q: string, tr: (s: string) => string = (s) => s): { list: Place[]; labels: string[]; loose: boolean } {
  const words = norm(q).replace(/\b(sin|no|without) alcohol\b/g, "sober").split(/[^a-z0-9+-]+/).filter((w) => w && !SKIP.has(w));
  if (!words.length) return { list: places, labels: [], loose: false };
  const labels: string[] = [];
  const tests: Test[] = [];
  for (const w of words) {
    const idea = IDEAS.find((i) => i.words.split(" ").includes(w));
    if (idea) {
      if (labels.includes(idea.label)) continue;
      labels.push(idea.label);
    }
    tests.push((p, t) => norm(p.name).includes(w) || (idea ? idea.test(p, t) : t.includes(w) || norm(`${tr(p.kind)} ${tr(p.about)}`).includes(w)));
  }
  const scored = places.map((p) => {
    const t = textOf(p);
    return { p, n: tests.filter((f) => f(p, t)).length };
  });
  const all = scored.filter((x) => x.n === tests.length).map((x) => x.p);
  if (all.length || tests.length === 1) return { list: all, labels, loose: false };
  const best = Math.max(...scored.map((x) => x.n));
  return { list: best ? scored.filter((x) => x.n === best).map((x) => x.p) : [], labels, loose: true };
}
