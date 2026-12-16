"use client";

import { useState } from "react";

type Category = "length" | "weight" | "temperature";

const unitOptions = {
  length: [
    { value: "cm", label: "Centimeter (cm)" },
    { value: "m", label: "Meter (m)" },
    { value: "km", label: "Kilometer (km)" },
  ],
  weight: [
    { value: "g", label: "Gram (g)" },
    { value: "kg", label: "Kilogram (kg)" },
  ],
  temperature: [
    { value: "c", label: "Celsius (°C)" },
    { value: "f", label: "Fahrenheit (°F)" },
  ],
};

const categories = [
  {
    id: "length",
    label: "📏 Length",
    color: "bg-blue-50 text-blue-800",
  },
  {
    id: "weight",
    label: "⚖️ Weight",
    color: "bg-green-50 text-green-800",
  },
  {
    id: "temperature",
    label: "🌡️ Temperature",
    color: "bg-orange-50 text-orange-800",
  },
] as const;

export default function Home() {
  const [category, setCategory] = useState<Category>("length");
  const [value, setValue] = useState("250");
  const [from, setFrom] = useState("cm");
  const [to, setTo] = useState("m");

  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const currentUnits = unitOptions[category];

  function changeCategory(newCategory: Category) {
    setCategory(newCategory);

    const newUnits = unitOptions[newCategory];

    setFrom(newUnits[0].value);
    setTo(newUnits[1].value);

    setValue("");
    setResult(null);
    setError("");
  }

  async function handleConvert() {
    setResult(null);
    setError("");

    if (
      value.trim() === "" ||
      !Number.isFinite(Number(value))
    ) {
      setError("Please enter a valid number.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/convert", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          value: Number(value),
          from,
          to,
          category,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Conversion failed.");
      }

      setResult(data.result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-10">
      <section className="w-full max-w-2xl rounded-3xl bg-white p-10 shadow-lg">

        <p className="text-sm font-semibold text-blue-600">
          ESOF401 | Software Deployment & Maintenance
        </p>

        <h1 className="mt-4 text-4xl font-bold text-slate-900">
          Unit Converter
        </h1>

        <p className="mt-4 text-slate-600">
          A simple web application for converting units quickly and accurately.
        </p>

        {/* Category Selection */}

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => changeCategory(item.id)}
              disabled={loading}
              aria-pressed={category === item.id}
              className={`rounded-xl p-6 text-center transition-all hover:shadow-md disabled:opacity-60 ${item.color} ${
                category === item.id
                  ? "ring-2 ring-blue-500"
                  : ""
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Conversion Form */}

        <div className="mt-8 border-t border-slate-200 pt-6">

          <h2 className="text-xl font-semibold text-slate-900">
            Convert {category.charAt(0).toUpperCase() + category.slice(1)}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Enter a value and select the units.
          </p>

          {/* Value Input */}

          <div className="mt-6">
            <label
              htmlFor="value"
              className="block text-sm font-medium text-slate-700"
            >
              Value
            </label>

            <input
              id="value"
              type="number"
              step="any"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setResult(null);
                setError("");
              }}
              className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-slate-900"
              placeholder="Enter a number"
            />
          </div>

          {/* Unit Selection */}

          <div className="mt-5 grid gap-4 sm:grid-cols-2">

            <div>
              <label
                htmlFor="from"
                className="block text-sm font-medium text-slate-700"
              >
                From
              </label>

              <select
                id="from"
                value={from}
                onChange={(e) => {
                  setFrom(e.target.value);
                  setResult(null);
                }}
                className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-slate-900"
              >
                {currentUnits.map((unit) => (
                  <option key={unit.value} value={unit.value}>
                    {unit.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="to"
                className="block text-sm font-medium text-slate-700"
              >
                To
              </label>

              <select
                id="to"
                value={to}
                onChange={(e) => {
                  setTo(e.target.value);
                  setResult(null);
                }}
                className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-slate-900"
              >
                {currentUnits.map((unit) => (
                  <option key={unit.value} value={unit.value}>
                    {unit.label}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Convert Button */}

          <button
            type="button"
            onClick={handleConvert}
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-blue-600 p-3 font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Converting..." : "Convert"}
          </button>

          {/* Result */}

          {result !== null && (
            <div className="mt-6 rounded-xl bg-green-50 p-5 text-center">

              <p className="text-sm text-green-700">
                Conversion Result
              </p>

              <p className="mt-2 text-2xl font-bold text-green-900">
                {value} {from} = {result} {to}
              </p>

            </div>
          )}

          {/* Error Message */}

          {error && (
            <div className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">
              {error}
            </div>
          )}

        </div>

      </section>
    </main>
  );
}