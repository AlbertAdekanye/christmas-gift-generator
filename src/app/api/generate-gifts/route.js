
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Connect to Upstash Redis
const redis = Redis.fromEnv();

// Allow 5 requests per IP address every minute
const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "1 m"),
  analytics: true,
  prefix: "merrymade:gift-generation",
});

// Generate gifts using Gemini Flash-Lite
async function generateWithRetry(prompt) {
  const startTime = Date.now();

  try {
    console.log("Starting Gemini Flash-Lite...");

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
        maxOutputTokens: 1200,
        abortSignal: AbortSignal.timeout(25000),
      },
    });

    console.log(
      `Gemini completed in ${Date.now() - startTime}ms`
    );

    return response;
  } catch (error) {
    console.error(
      `Gemini failed after ${Date.now() - startTime}ms:`,
      error.message
    );

    throw error;
  }
}

export async function POST(request) {
  try {
    // Read user information
    const { recipient, age, relationship, interests, budget } =
      await request.json();

    // Validate required fields
    if (!recipient || !age || !relationship || !interests || !budget) {
      return NextResponse.json(
        { error: "Please provide all required details." },
        { status: 400 }
      );
    }

    // Identify visitor by IP address
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    // Apply rate limiting
    const { success, limit, remaining, reset } =
      await ratelimit.limit(ip);

    if (!success) {
      const retryAfter = Math.max(
        1,
        Math.ceil((reset - Date.now()) / 1000)
      );

      return NextResponse.json(
        {
          error:
            "You've made too many requests. Please wait a minute before trying again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfter),
            "X-RateLimit-Limit": String(limit),
            "X-RateLimit-Remaining": String(remaining),
          },
        }
      );
    }

    // Create a concise prompt
    const prompt = `
You are MerryMade, a creative Christmas gift recommendation assistant.

Recommend 5 thoughtful, realistic gifts based on:

Recipient: ${recipient}
Age: ${age}
Relationship: ${relationship}
Interests: ${interests}
Budget: ${budget}

The budget is in Nigerian Naira (NGN).
Keep all recommendations within the budget.

Return ONLY valid JSON in this format:
{
  "recommendations": [
    {
      "name": "Gift name",
      "description": "Short gift description",
      "estimatedPrice": 15000,
      "reason": "Why the recipient would appreciate it"
    }
  ]
}

Use realistic Nigerian prices.
Keep descriptions and reasons concise.
`;

    // Generate recommendations
    const response = await generateWithRetry(prompt);

    // Parse Gemini response
    const result = JSON.parse(response.text);

    if (
      !Array.isArray(result.recommendations) ||
      result.recommendations.length === 0
    ) {
      throw new Error("Gemini returned invalid recommendations.");
    }

    return NextResponse.json(result, {
      headers: {
        "X-RateLimit-Limit": String(limit),
        "X-RateLimit-Remaining": String(remaining),
      },
    });
  } catch (error) {
    console.error("Gift generation API error:", error);

    // Handle timeout
    if (
      error.name === "TimeoutError" ||
      error.name === "AbortError"
    ) {
      return NextResponse.json(
        {
          error:
            "Gift generation is taking too long. Please try again.",
        },
        { status: 504 }
      );
    }

    const status = Number(error.status || error.code);

    // Handle temporary Gemini errors
    if ([429, 500, 502, 503, 504].includes(status)) {
      return NextResponse.json(
        {
          error:
            "Our gift assistant is experiencing high demand. Please try again shortly.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        error:
          "Unable to generate gift recommendations. Please try again.",
      },
      { status: 500 }
    );
  }
}
