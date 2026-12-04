export interface Db {
  query(sql: string): Promise<{ id: number; total: number }[]>;
}

// EVIDENCE PERF-3: N+1 query pattern (one query per order inside a loop).
export async function orderTotals(db: Db, orderIds: number[]): Promise<number[]> {
  const totals: number[] = [];
  for (const id of orderIds) {
    const rows = await db.query("SELECT id, total FROM orders WHERE id = " + id);
    totals.push(rows[0]?.total ?? 0);
  }
  return totals;
}

// EVIDENCE PERF-4: large allocation inside a loop.
export function buffers(count: number): number {
  let size = 0;
  for (let i = 0; i < count; i++) {
    const chunk = new Array(1_000_000).fill(i);
    size += chunk.length;
  }
  return size;
}

// EVIDENCE PERF-5: shared mutable state updated from concurrent async calls (race condition risk).
let counter = 0;
export async function incrementMany(n: number): Promise<number> {
  await Promise.all(
    Array.from({ length: n }, async () => {
      const current = counter;
      await new Promise((r) => setTimeout(r, 1));
      counter = current + 1;
    }),
  );
  return counter;
}
