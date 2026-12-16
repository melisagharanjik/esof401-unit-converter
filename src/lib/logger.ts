type LogLevel = "INFO" | "WARN" | "ERROR";

export function logger(
  level: LogLevel,
  message: string
) {
  const logEntry = {
    timestamp: new Date().toISOString(),
    level,
    service: "unit-converter",
    message,
  };

  const output = JSON.stringify(logEntry);

  if (level === "ERROR") {
    console.error(output);
  } else if (level === "WARN") {
    console.warn(output);
  } else {
    console.log(output);
  }
}