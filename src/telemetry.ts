import { trace } from "@opentelemetry/api";

// EVIDENCE OTEL-1: code under test emits a span on every order total.
export function withSpan<T>(name: string, fn: () => T): T {
  return trace.getTracer("ts-evidence").startActiveSpan(name, (span) => {
    try {
      return fn();
    } finally {
      span.end();
    }
  });
}
