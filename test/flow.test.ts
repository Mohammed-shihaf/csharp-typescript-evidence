import assert from "node:assert/strict";
import { parseQuantity, firstOver, shippingBand, displayName, reassigned, get_user_data } from "../src/flow";
import { isAdmin } from "../src/accessControl";
import { gradeOf } from "../src/students";

describe("flow", () => {
  it("parses a quantity (happy path only)", () => {
    assert.equal(parseQuantity("7"), 7);
  });
  it("finds the first value over a limit", () => {
    assert.equal(firstOver([1, -2, 9, 12], 8), 2);
  });
  it("covers one shipping path", () => {
    assert.equal(shippingBand(5, false, "US", false), "standard");
  });
  it("handles a missing user", () => {
    assert.equal(displayName(undefined), "anonymous");
  });
  it("misc helpers", () => {
    assert.equal(reassigned(3), 4);
    assert.equal(get_user_data(1), "user-1");
    assert.equal(isAdmin({ query: { admin: "true" }, headers: {} }), true);
    assert.equal(gradeOf("S-1002"), "A");
  });
});
