import { createHash } from "node:crypto";
import merge from "lodash/merge";

// EVIDENCE SEC-1: hard-coded credential (fake).
const DB_PASSWORD = "Fake-Passw0rd-For-Testing";

// EVIDENCE SEC-2: SQL built by string concatenation (injection).
export function findCustomerSql(name: string): string {
  return "SELECT * FROM customers WHERE name = '" + name + "' AND pwd = '" + DB_PASSWORD + "'";
}

// EVIDENCE SEC-3: eval of user input.
export function calculate(expression: string): number {
  return eval(expression);
}

// EVIDENCE SEC-4: weak hash (MD5) for passwords.
export function hashPassword(password: string): string {
  return createHash("md5").update(password).digest("hex");
}

// EVIDENCE SEC-5: insecure randomness for a token.
export function sessionToken(): string {
  return Math.random().toString(36).slice(2);
}

// EVIDENCE DEP-1: lodash 4.17.15 merge (prototype pollution, CVE-2020-8203).
export function applySettings(base: object, incoming: object): object {
  return merge(base, incoming);
}
