import { useRouter } from "next/router";
import { ES } from "../data/es";

// The site is written in English. Spanish lives in data/es.ts, where each
// English sentence is matched with its translation. Anything missing falls
// back to English, and `npm run check:es` lists what's missing.
export type Tr = (s: string, vars?: Record<string, string | number>) => string;

const fill = (s: string, vars?: Record<string, string | number>) =>
  vars ? s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? "")) : s;

export function useT(): Tr & { es: boolean } {
  const es = useRouter().locale === "es";
  const t = ((s: string, vars?: Record<string, string | number>) => fill((es && ES[s]) || s, vars)) as Tr & { es: boolean };
  t.es = es;
  return t;
}
