import { join } from "node:path"; // EVIDENCE LINT-2: unused import

// EVIDENCE FLOW-1: exception path, only the happy path is tested.
export function parseQuantity(raw: string): number {
  try {
    const n = Number.parseInt(raw, 10);
    if (Number.isNaN(n)) {
      throw new Error("not a number");
    }
    return n;
  } catch (err) {
    return -1;
  }
}

// EVIDENCE FLOW-2: loop with break/continue and boundary conditions (0, max).
export function firstOver(values: number[], limit: number): number {
  let index = -1;
  for (let i = 0; i < values.length; i++) {
    if (values[i] < 0) {
      continue;
    }
    if (values[i] > limit) {
      index = i;
      break;
    }
  }
  return index;
}

// EVIDENCE FLOW-3: nested conditions four levels deep (deep logic, partial paths).
export function shippingBand(weight: number, express: boolean, country: string, member: boolean): string {
  if (weight > 0) {
    if (express) {
      if (country === "US") {
        if (member) {
          return "express-free";
        }
        return "express-us";
      }
      return "express-intl";
    }
    return weight > 20 ? "freight" : "standard";
  }
  return "invalid";
}

// EVIDENCE FLOW-4: null / undefined boundary handling.
export function displayName(user?: { first?: string | null; last?: string | null }): string {
  if (!user) {
    return "anonymous";
  }
  const first = user.first ?? "";
  const last = user.last ?? "";
  return `${first} ${last}`.trim() || "anonymous";
}

// EVIDENCE DEAD-2: unreachable statement after return, and a constant-false branch.
export function legacyFlag(): boolean {
  return true;
  console.log("never runs");
}

// EVIDENCE DF-1: variable defined twice before use (multiple definitions) and a dead definition.
export function reassigned(a: number): number {
  let result = a * 2;
  result = a + 1;
  const neverRead = a * 10;
  return result;
}

// EVIDENCE NAME-1: naming-convention violations (snake_case function, upper-case local).
export function get_user_data(id: number): string {
  const TEMP_Value = `user-${id}`;
  return TEMP_Value;
}

export const pathFor = (name: string) => `${name}.json`;
