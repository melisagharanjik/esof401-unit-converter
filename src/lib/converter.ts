const conversionFactors: Record<string, Record<string, number>> = {
    length: {
      cm: 0.01,
      m: 1,
      km: 1000,
    },
  
    weight: {
      g: 0.001,
      kg: 1,
    },
  };
  
  export function convertUnit(
    value: number,
    from: string,
    to: string,
    category: string
  ): number {
    let result: number;
  
    if (category === "temperature") {
      if (!["c", "f"].includes(from) || !["c", "f"].includes(to)) {
        throw new Error("Invalid temperature unit.");
      }
  
      if (from === to) {
        result = value;
      } else if (from === "c") {
        result = (value * 9) / 5 + 32;
      } else {
        result = ((value - 32) * 5) / 9;
      }
    } else {
      const units = conversionFactors[category];
  
      if (
        !units ||
        !Object.hasOwn(units, from) ||
        !Object.hasOwn(units, to)
      ) {
        throw new Error("Invalid category or unit.");
      }
  
      result = (value * units[from]) / units[to];
    }
  
    return Number(result.toFixed(6));
  }