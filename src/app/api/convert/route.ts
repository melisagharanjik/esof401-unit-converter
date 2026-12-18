import { metrics } from "../../../lib/metrics";
import { NextResponse } from "next/server";
import { logger } from "../../../lib/logger";
import { convertUnit } from "../../../lib/converter";

async function handleConversion(request: Request) {
  try {
    const {
      value,
      from,
      to,
      category = "length",
    } = await request.json();

    // Validate request input
    if (
      typeof value !== "number" ||
      !Number.isFinite(value) ||
      typeof from !== "string" ||
      typeof to !== "string" ||
      typeof category !== "string"
    ) {
      logger("WARN", "Invalid conversion input received");

      return NextResponse.json(
        { error: "Invalid input." },
        { status: 400 }
      );
    }

    let result: number;

    try {
      // Use the shared conversion function
      result = convertUnit(value, from, to, category);
    } catch (error) {
      // Handle invalid units or categories
      if (
        error instanceof Error &&
        (
          error.message === "Invalid temperature unit." ||
          error.message === "Invalid category or unit."
        )
      ) {
        const message =
          error.message === "Invalid temperature unit."
            ? "Invalid temperature unit received"
            : "Invalid conversion category or unit received";

        logger("WARN", message);

        return NextResponse.json(
          { error: error.message },
          { status: 400 }
        );
      }

      // Other errors are handled by the outer catch
      throw error;
    }

    // Log successful conversion
    logger(
      "INFO",
      `Conversion successful: ${value} ${from} to ${to} (${category})`
    );

    return NextResponse.json({
      category,
      value,
      from,
      to,
      result,
    });
  } catch (error) {
    // Handle malformed JSON
    if (error instanceof SyntaxError) {
      logger("WARN", "Malformed JSON request body received");

      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    // Handle unexpected server errors
    logger(
      "ERROR",
      `Unexpected server error: ${
        error instanceof Error ? error.message : "Unknown error"
      }`
    );

    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const endTimer = metrics.conversionDuration.startTimer();
  const response = await handleConversion(request);
  endTimer({ status_code: String(response.status) });
  return response;
}
