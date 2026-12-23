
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

// Retry temporary Gemini errors
async function generateWithRetry(prompt, maxRetries = 3) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      });
    } catch (error) {
      const status = error.status || error.code;

      const isTemporaryError = [429, 500, 502, 503, 504].includes(
        Number(status)
      );

      if (!isTemporaryError || attempt === maxRetries) {
        throw error;
      }

      const delay = 1000 * 2 ** attempt;

      console.log(
        `Gemini temporarily unavailable. Retry ${attempt + 1}/${maxRetries} in ${delay}ms.`
      );

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}

export async function POST(request) {
  try {
    const { recipient, age, relationship, interests, budget } =
      await request.json();

    if (!recipient || !age || !relationship || !interests || !budget) {
      return NextResponse.json(
        { error: "Please provide all required details." },
        { status: 400 }
      );
    }

    // Identify the visitor by IP address
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    // Check the visitor's request limit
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

    const prompt = `
      You are MerryMade, a thoughtful Christmas gift recommendation assistant.

      Recommend 5 creative and realistic Christmas gifts based on:

      Recipient: ${recipient}
      Age: ${age}
      Relationship: ${relationship}
      Interests: ${interests}
      Budget: ${budget}

      The budget is in Nigerian Naira (NGN).
      Keep every recommendation within the budget.

      Return ONLY valid JSON in this exact structure:
      {
        "recommendations": [
          {
            "name": "Gift name",
            "description": "Why this gift is suitable",
            "estimatedPrice": 15000,
            "reason": "Why the recipient would appreciate it"
          }
        ]
      }

      Use realistic estimated prices in Nigerian Naira.
    `;

    const response = await generateWithRetry(prompt);
    const result = JSON.parse(response.text);

    return NextResponse.json(result, {
      headers: {
        "X-RateLimit-Limit": String(limit),
        "X-RateLimit-Remaining": String(remaining),
      },
    });
  } catch (error) {
    console.error("Gift generation API error:", error);

    const status = Number(error.status || error.code);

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
      { error: "Unable to generate gift recommendations. Please try again." },
      { status: 500 }
    );
  }
}
