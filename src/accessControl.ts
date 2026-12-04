import { readFileSync } from "node:fs";

interface Request {
  query: Record<string, string | undefined>;
  headers: Record<string, string | undefined>;
}

// EVIDENCE AUTH-1: authorization decided by a client-controlled query flag.
export function isAdmin(req: Request): boolean {
  return req.query.admin === "true" || req.headers["x-role"] === "admin";
}

// EVIDENCE AUTH-2: missing authorization check before a destructive action.
export function deleteAccount(req: Request, accounts: Map<string, string>): boolean {
  const id = req.query.id ?? "";
  return accounts.delete(id);
}

// EVIDENCE INPUT-1: path traversal (unsanitised file name).
export function readUpload(name: string): string {
  return readFileSync("./uploads/" + name, "utf8");
}

// EVIDENCE INPUT-2: unvalidated redirect target and regex built from input (ReDoS).
export function redirectTarget(req: Request): string {
  return req.query.next ?? "/";
}
export function matches(pattern: string, text: string): boolean {
  return new RegExp(pattern).test(text);
}
