import { Histogram, Registry } from "prom-client";

function createMetrics() {
  const registry = new Registry();
  const conversionDuration = new Histogram({
    name: "unit_converter_request_duration_seconds",
    help: "Duration of conversion API requests in seconds",
    labelNames: ["status_code"],
    registers: [registry],
  });

  return { registry, conversionDuration };
}

const shared = globalThis as typeof globalThis & {
  unitConverterMetrics?: ReturnType<typeof createMetrics>;
};

export const metrics = (shared.unitConverterMetrics ??= createMetrics());
