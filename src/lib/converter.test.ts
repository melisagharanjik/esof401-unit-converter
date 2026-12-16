import { describe, it, expect } from "vitest";
import { convertUnit } from "./converter";

describe("Unit Converter Tests", () => {
  it("converts centimeters to meters", () => {
    expect(convertUnit(250, "cm", "m", "length")).toBe(2.5);
  });

  it("converts kilograms to grams", () => {
    expect(convertUnit(2, "kg", "g", "weight")).toBe(2000);
  });

  it("converts Celsius to Fahrenheit", () => {
    expect(convertUnit(25, "c", "f", "temperature")).toBe(77);
  });

  it("rejects an unsupported length unit", () => {
    expect(() =>
      convertUnit(100, "mm", "m", "length")
    ).toThrow("Invalid category or unit.");
  });

  it("rejects an unsupported temperature unit", () => {
    expect(() =>
      convertUnit(25, "c", "k", "temperature")
    ).toThrow("Invalid temperature unit.");
  });

  it("rejects an unsupported category", () => {
    expect(() =>
      convertUnit(100, "cm", "m", "currency")
    ).toThrow("Invalid category or unit.");
  });
});