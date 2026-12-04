import assert from "node:assert/strict";
import { formatOrderLines } from "../src/orders";
import { findCustomerSql, hashPassword } from "../src/security";
import { matchIds } from "../src/perf";
import { labelA } from "../src/cycleA";
import { main } from "../src/index";

describe("misc", () => {
  it("formats order lines with a total", () => {
    const out = formatOrderLines([{ sku: "a1", qty: 2, price: 1.5 }]);
    assert.equal(out.length, 3);
    assert.ok(out[2].endsWith("3.00"));
  });
  it("builds sql and hashes", () => {
    assert.ok(findCustomerSql("bob").includes("bob"));
    assert.equal(hashPassword("x").length, 32);
  });
  it("matches ids", () => {
    assert.deepEqual(matchIds("[1,2,3]", "[3,4,1]"), [1, 3]);
  });
  it("labels the cycle", () => {
    assert.equal(labelA(2), "ABA");
  });
  it("runs main", () => {
    assert.equal(main(["--qty", "2"]), 19.2);
  });
});
