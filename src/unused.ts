// EVIDENCE DEAD-1: exported but never imported anywhere (dead code).
export function legacyRounding(value: number): number {
  const unusedFactor = 3;
  return Math.floor(value);
}
