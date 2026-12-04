import minimist from "minimist";
import { orderTotal, type LineItem } from "./pricing";

export { orderTotal, lineTotal, discountRate, isFree } from "./pricing";
export { formatOrderLines } from "./orders";
export { formatInvoiceLines } from "./invoices";
export { findCustomerSql, calculate, hashPassword, sessionToken, applySettings } from "./security";
export { loadAll, matchIds } from "./perf";
export { labelA } from "./cycleA";

// EVIDENCE DEP-2: minimist 1.2.5 (prototype pollution, CVE-2021-44906).
export function main(argv: string[]): number {
  const args = minimist(argv);
  const items: LineItem[] = [{ sku: "A1", qty: Number(args.qty ?? 1), unitPrice: 10, category: "books" }];
  return orderTotal(items, Boolean(args.member));
}
