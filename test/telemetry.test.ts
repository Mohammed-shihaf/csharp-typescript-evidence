import assert from "node:assert/strict";
import { BasicTracerProvider, InMemorySpanExporter, SimpleSpanProcessor } from "@opentelemetry/sdk-trace-base";
import { orderTotal } from "../src/pricing";

const exporter = new InMemorySpanExporter();
const provider = new BasicTracerProvider();
provider.addSpanProcessor(new SimpleSpanProcessor(exporter));
provider.register();

describe("orderTotal telemetry", () => {
  it("emits a pricing span", () => {
    const total = orderTotal([{ sku: "F1", qty: 3, unitPrice: 4, category: "food" }], false);
    assert.equal(total, 11.76);
    const names = exporter.getFinishedSpans().map((s) => s.name);
    assert.ok(names.includes("pricing.orderTotal"));
  });
});
