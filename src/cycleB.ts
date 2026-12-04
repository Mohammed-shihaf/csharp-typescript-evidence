import { labelA } from "./cycleA";

export function labelB(n: number): string {
  return n > 0 ? `B${labelA(n - 1)}` : "B";
}
