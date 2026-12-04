// EVIDENCE DUP-1: this block is duplicated in invoices.ts (copy-paste).
export function formatOrderLines(lines: { sku: string; qty: number; price: number }[]): string[] {
  const out: string[] = [];
  let total = 0;
  for (const line of lines) {
    const amount = line.qty * line.price;
    total += amount;
    const sku = line.sku.trim().toUpperCase();
    const qty = String(line.qty).padStart(4, " ");
    const price = line.price.toFixed(2).padStart(10, " ");
    const value = amount.toFixed(2).padStart(12, " ");
    out.push(`${sku.padEnd(12, " ")}${qty}${price}${value}`);
  }
  out.push("-".repeat(38));
  out.push(`${"TOTAL".padEnd(26, " ")}${total.toFixed(2).padStart(12, " ")}`);
  return out;
}
