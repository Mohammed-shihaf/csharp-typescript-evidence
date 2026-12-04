import { readFileSync } from "node:fs";

// EVIDENCE PERF-1: synchronous file I/O inside a loop (N reads per call).
// EVIDENCE CHURN-1: this performance module is changed in several commits.
export function loadAll(paths: string[]): string[] {
  const out: string[] = [];
  for (const p of paths) {
    out.push(readFileSync(p, "utf8"));
  }
  return out;
}

// EVIDENCE PERF-2: repeated JSON parse / array search inside nested loops (O(n^2)).
export function matchIds(rawA: string, rawB: string): number[] {
  const hits: number[] = [];
  for (const a of JSON.parse(rawA) as number[]) {
    for (const b of JSON.parse(rawB) as number[]) {
      if (a === b && !hits.includes(a)) {
        hits.push(a);
      }
    }
  }
  return hits;
}

// EVIDENCE PERF-6 (run 3): nested loop with array includes (O(n^3)).
export function commonTags(a: string[], b: string[]): string[] {
  const out: string[] = [];
  for (const x of a) {
    for (const y of b) {
      if (x === y && !out.includes(x)) {
        out.push(x);
      }
    }
  }
  return out;
}
