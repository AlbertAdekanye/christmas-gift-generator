
import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

const redis = Redis.fromEnv();

const imageRatelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "1 m"),
  analytics: true,
  prefix: "merrymade:gift-images",
});

const CACHE_TTL = 60 * 60 * 24 * 7;

function addAttributionParams(url) {
  const link = new URL(url);
  link.searchParams.set("utm_source", "merrymade");
  link.searchParams.set("utm_medium", "referral");
  return link.toString();
}

async function searchUnsplash(giftName) {
  const normalizedName = giftName.toLowerCase().trim();
  const cacheKey = `merrymade:unsplash:${normalizedName}`;

  // Check Redis cache first
  try {
    const cached = await redis.get(cacheKey);

    if (cached) {
      return cached.notFound ? null : cached;
    }
  } catch (error) {
    console.error("Image cache read failed:", error.message);
  }

  const accessKey = process.env.UNSPLASH_ACCESS_KEY;

  if (!accessKey) {
    throw new Error("Unsplash API key is not configured.");
  }

  const params = new URLSearchParams({
    query: `${giftName} product photography`,
    per_page: "1",
    orientation: "landscape",
    content_filter: "high",
  });

  const response = await fetch(
    `https://api.unsplash.com/search/photos?${params}`,
    {
      headers: {
        Authorization: `Client-ID ${accessKey}`,
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(8000),
    }
  );

  if (!response.ok) {
    throw new Error(`Unsplash API returned ${response.status}`);
  }

  const data = await response.json();
  const photo = data.results?.[0];

  if (!photo) {
    try {
      await redis.set(
        cacheKey,
        { notFound: true },
        { ex: 60 * 60 * 24 }
      );
    } catch (error) {
      console.error("Image cache write failed:", error.message);
    }

    return null;
  }

  const imageResult = {
    name: giftName,
    image: photo.urls.small,
    photographer: photo.user.name,
    photographerUrl: addAttributionParams(photo.user.links.html),
    unsplashUrl: addAttributionParams(photo.links.html),
  };

  // Cache successful image results for seven days
  try {
    await redis.set(cacheKey, imageResult, {
      ex: CACHE_TTL,
    });
  } catch (error) {
    console.error("Image cache write failed:", error.message);
  }

  return imageResult;
}

export async function POST(request) {
  try {
    const { gifts } = await request.json();

    if (
      !Array.isArray(gifts) ||
      gifts.length === 0 ||
      gifts.length > 5 ||
      gifts.some(
        (gift) =>
          typeof gift.name !== "string" ||
          !gift.name.trim() ||
          gift.name.length > 120
      )
    ) {
      return NextResponse.json(
        { error: "Please provide between 1 and 5 valid gift names." },
        { status: 400 }
      );
    }

    if (!process.env.UNSPLASH_ACCESS_KEY) {
      return NextResponse.json(
        { error: "Image search is not configured." },
        { status: 503 }
      );
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const { success, limit, remaining, reset } =
      await imageRatelimit.limit(ip);

    if (!success) {
      const retryAfter = Math.max(
        1,
        Math.ceil((reset - Date.now()) / 1000)
      );

      return NextResponse.json(
        { error: "Too many image searches. Please try again shortly." },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfter),
          },
        }
      );
    }

    // Search independently so one failed search doesn't stop the others
    const images = await Promise.all(
      gifts.map(async (gift) => {
        try {
          return await searchUnsplash(gift.name.trim());
        } catch (error) {
          console.error(
            `Image search failed for "${gift.name}":`,
            error.message
          );

          return null;
        }
      })
    );

    return NextResponse.json(
      {
        images,
      },
      {
        headers: {
          "X-RateLimit-Limit": String(limit),
          "X-RateLimit-Remaining": String(remaining),
        },
      }
    );
  } catch (error) {
    console.error("Gift image API error:", error);

    return NextResponse.json(
      { error: "Unable to search for gift images." },
      { status: 500 }
    );
  }
}
