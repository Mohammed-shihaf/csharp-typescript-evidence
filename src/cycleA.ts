// EVIDENCE ARCH-1: circular dependency cycleA -> cycleB -> cycleA.
import { labelB } from "./cycleB";

export function labelA(n: number): string {
  return n > 0 ? `A${labelB(n - 1)}` : "A";
}
