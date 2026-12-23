
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Gift,
  Sparkles,
  ArrowRight,
  RefreshCw,
  LoaderCircle,
} from "lucide-react";

const giftIdeas = [
  { name: "Football Jersey", image: "/gifts/football-jersey.jpg" },
  { name: "Wireless Headphones", image: "/gifts/wireless-headphones.jpg" },
  { name: "Personalised Gift Box", image: "/gifts/personalised-gift-box.jpg" },
  { name: "Classic Wristwatch", image: "/gifts/classic-watch.jpg" },
  { name: "Book Collection", image: "/gifts/book-collection.jpg" },
  { name: "Gaming Accessories", image: "/gifts/gaming-accessories.jpg" },
  { name: "Perfume Gift Set", image: "/gifts/perfume-gift-set.jpg" },
  { name: "Bluetooth Speaker", image: "/gifts/bluetooth-speaker.jpg" },
  { name: "Football Boots", image: "/gifts/football-boots.jpg" },
  { name: "Creative Art Set", image: "/gifts/creative-art-set.jpg" },
  { name: "Smart Water Bottle", image: "/gifts/smart-water-bottle.jpg" },
  { name: "Cozy Gift Hamper", image: "/gifts/cozy-gift-hamper.jpg" },
];

const loadingMessages = [
  "Finding thoughtful gift ideas...",
  "Matching gifts to their interests...",
  "Looking for something special...",
  "Keeping your budget in mind...",
  "Preparing your Christmas surprises...",
];

function getGiftImage(giftName) {
  const name = giftName.toLowerCase();

  const imageCategories = [
    {
      keywords: ["headset", "headphone", "earphone", "earbud"],
      image: "/gifts/gaming-headset.jpg",
    },
    {
      keywords: ["jersey", "football shirt", "club kit"],
      image: "/gifts/football-jersey.jpg",
    },
    {
      keywords: ["gamepad", "game controller", "wireless controller", "gaming controller"],
      image: "/gifts/wireless-gamepad.jpg",
    },
    {
      keywords: ["smartwatch", "smart watch", "watch"],
      image: "/gifts/smartwatch.jpg",
    },
    {
      keywords: ["power bank", "portable charger", "powerbank"],
      image: "/gifts/power-bank.jpg",
    },
    {
      keywords: ["rgbic", "ambient light", "light bars", "desktop light", "led light bars"],
      image: "/gifts/ambient-light-bars.jpg",
    },
    {
      keywords: ["royal kludge", "rk61", "mechanical keyboard", "wireless keyboard"],
      image: "/gifts/royal-kludge-rk61.jpg",
    },
    {
      keywords: ["oversized hoodie", "streetwear hoodie", "designer hoodie", "hoodie"],
      image: "/gifts/oversized-streetwear-hoodie.jpg",
    },
    {
      keywords: ["crossbody bag", "shoulder bag", "handbag", "sling bag"],
      image: "/gifts/crossbody-bag.jpg",
    },
    {
      keywords: ["silk scarf", "scarf set", "satin scarf"],
      image: "/gifts/silk-scarf-set.jpg",
    },
    {
      keywords: ["sneakers", "chunky sneakers", "platform sneakers"],
      image: "/gifts/platform-sneakers.jpg",
    },
    {
      keywords: ["sunglasses", "acetate sunglasses", "retro sunglasses"],
      image: "/gifts/acetate-sunglasses.jpg",
    },
    {
      keywords: ["lounge set", "knit lounge set", "two-piece lounge"],
      image: "/gifts/knit-lounge-set.jpg",
    },
    {
      keywords: ["gold jewellery", "jewelry set", "jewellery set"],
      image: "/gifts/gold-jewellery-set.jpg",
    },
    {
      keywords: ["skincare", "skin care set", "beauty skincare"],
      image: "/gifts/skincare-gift-set.jpg",
    },
    {
      keywords: ["makeup", "cosmetics", "makeup kit"],
      image: "/gifts/makeup-gift-box.jpg",
    },
    {
      keywords: ["designer handbag", "handbag", "purse"],
      image: "/gifts/designer-handbag.jpg",
    },
    {
      keywords: ["wristwatch", "women's watch", "ladies watch"],
      image: "/gifts/womens-wristwatch.jpg",
    },
    {
      keywords: ["perfume set", "fragrance set", "perfume gift"],
      image: "/gifts/perfume-gift-set.jpg",
    },
    {
      keywords: ["elegant necklace", "pendant necklace", "gold necklace"],
      image: "/gifts/elegant-necklace.jpg",
    },
    {
      keywords: ["spa hamper", "self-care hamper", "pamper set"],
      image: "/gifts/spa-self-care-hamper.jpg",
    },
    {
      keywords: ["leather wallet", "men's wallet", "bifold wallet"],
      image: "/gifts/leather-wallet.jpg",
    },
    {
      keywords: ["men's wristwatch", "men's watch", "chronograph watch"],
      image: "/gifts/mens-wristwatch.jpg",
    },
    {
      keywords: ["grooming kit", "beard kit", "shaving kit"],
      image: "/gifts/mens-grooming-kit.jpg",
    },
    {
      keywords: ["leather belt", "belt set", "men's belt"],
      image: "/gifts/leather-belt-set.jpg",
    },
    {
      keywords: ["wireless earbuds", "bluetooth earbuds", "earbuds"],
      image: "/gifts/wireless-earbuds.jpg",
    },
    {
      keywords: ["mini projector", "portable projector", "projector"],
      image: "/gifts/mini-projector.jpg",
    },
    {
      keywords: ["men's sneakers", "casual sneakers", "men's shoes"],
      image: "/gifts/mens-casual-sneakers.jpg",
    },
    {
      keywords: ["personalised flask", "vacuum flask", "tumbler", "travel mug"],
      image: "/gifts/personalised-flask.jpg",
    },
    {
      keywords: ["building blocks", "construction blocks", "building bricks"],
      image: "/gifts/building-blocks.jpg",
    },
    {
      keywords: ["remote control car", "rc car", "remote-controlled car"],
      image: "/gifts/remote-control-car.jpg",
    },
    {
      keywords: ["fashion doll", "doll", "doll set"],
      image: "/gifts/fashion-doll.jpg",
    },
    {
      keywords: ["teddy bear", "plush bear", "stuffed bear"],
      image: "/gifts/teddy-bear.jpg",
    },
    {
      keywords: ["kids tablet", "educational tablet", "learning tablet"],
      image: "/gifts/kids-tablet.jpg",
    },
    {
      keywords: ["art set", "colouring set", "coloring set", "painting kit"],
      image: "/gifts/kids-art-set.jpg",
    },
    {
      keywords: ["kids bicycle", "children's bicycle", "children's bike"],
      image: "/gifts/kids-bicycle.jpg",
    },
    {
      keywords: ["musical toy", "interactive toy", "musical learning toy"],
      image: "/gifts/musical-learning-toy.jpg",
    },
  ];

  const category = imageCategories.find((item) =>
    item.keywords.some((keyword) => name.includes(keyword))
  );

  if (category) return category.image;

  const gift = giftIdeas.find(
    (item) =>
      item.name.toLowerCase().includes(name) ||
      name.includes(item.name.toLowerCase())
  );

  return gift?.image || "/gifts/personalised-gift-box.jpg";
}

export default function GiftGenerator() {
  const [formData, setFormData] = useState({
    recipient: "",
    age: "",
    relationship: "",
    interests: "",
    budget: "",
  });

  const [recommendations, setRecommendations] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);

  useEffect(() => {
    if (!isLoading) {
      setLoadingMessageIndex(0);
      return;
    }

    const interval = setInterval(() => {
      setLoadingMessageIndex(
        (previous) => (previous + 1) % loadingMessages.length
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [isLoading]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setIsLoading(true);
    setError("");
    setRecommendations([]);
    setSubmitted(false);
    setLoadingMessageIndex(0);

    try {
      // Step 1: Generate gift recommendations with Gemini.
      const response = await fetch("/api/generate-gifts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Something went wrong. Please try again."
        );
      }

      if (
        !Array.isArray(data.recommendations) ||
        data.recommendations.length === 0
      ) {
        throw new Error("No gift recommendations were generated.");
      }

      // Step 2: Match recommendations with local images first.
      const results = data.recommendations.map((gift) => ({
        ...gift,
        image: getGiftImage(gift.name),
        photographer: null,
        photographerUrl: null,
        unsplashUrl: null,
      }));

      // Step 3: Identify gifts that need images from Unsplash.
      const giftsNeedingImages = results
        .map((gift, index) => ({ gift, index }))
        .filter(
          ({ gift }) =>
            gift.image === "/gifts/personalised-gift-box.jpg"
        );

      // Step 4: Search Unsplash only when a local image is unavailable.
      if (giftsNeedingImages.length > 0) {
        try {
          const imageResponse = await fetch("/api/gift-images", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              gifts: giftsNeedingImages.map(({ gift }) => ({
                name: gift.name,
              })),
            }),
          });

          if (imageResponse.ok) {
            const imageData = await imageResponse.json();

            giftsNeedingImages.forEach(({ index }, imageIndex) => {
              const photo = imageData.images?.[imageIndex];

              if (photo?.image) {
                results[index] = {
                  ...results[index],
                  image: photo.image,
                  photographer: photo.photographer,
                  photographerUrl: photo.photographerUrl,
                  unsplashUrl: photo.unsplashUrl,
                };
              }
            });
          } else {
            console.error("Unsplash request failed:", imageResponse.status);
          }
        } catch (imageError) {
          console.error("Unsplash image search failed:", imageError);
        }
      }

      // Step 5: Display the completed recommendations.
      setRecommendations(results);
      setSubmitted(true);
    } catch (err) {
      console.error("Gift generation error:", err);

      setError(
        err.message || "Unable to generate gift ideas. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleReset() {
    setRecommendations([]);
    setSubmitted(false);
    setError("");
    setIsLoading(false);
    setLoadingMessageIndex(0);

    setFormData({
      recipient: "",
      age: "",
      relationship: "",
      interests: "",
      budget: "",
    });
  }

  return (
    <section
      id="generator"
      className="bg-[#faf8f1] px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf1e8] text-[#28553d]">
            <Gift size={27} />
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#b38a43]">
            Your Christmas gift guide
          </p>

          <h2 className="mt-3 font-serif text-4xl text-[#183b2b] sm:text-5xl">
            Who are we shopping for?
          </h2>

          <p className="mt-4 leading-7 text-[#718074]">
            Tell us a little about them, and let's find something
            they'll love.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-3xl border border-[#eae5d8] bg-white p-6 shadow-xl shadow-[#183b2b]/5 sm:p-10"
        >
          <div>
            <label
              htmlFor="recipient"
              className="mb-2 block text-sm font-semibold text-[#183b2b]"
            >
              Who is this gift for?
            </label>

            <select
              id="recipient"
              name="recipient"
              value={formData.recipient}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="w-full rounded-xl border border-[#e5e3d9] bg-[#fdfcf8] px-4 py-3 text-sm outline-none focus:border-[#28553d]"
            >
              <option value="">Choose a recipient</option>
              <option value="Partner">Partner</option>
              <option value="Friend">Friend</option>
              <option value="Mother">Mother</option>
              <option value="Father">Father</option>
              <option value="Sibling">Sibling</option>
              <option value="Child">Child</option>
              <option value="Colleague">Colleague</option>
              <option value="Other">Someone else</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="age"
              className="mb-2 block text-sm font-semibold text-[#183b2b]"
            >
              What's their age range?
            </label>

            <select
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="w-full rounded-xl border border-[#e5e3d9] bg-[#fdfcf8] px-4 py-3 text-sm outline-none focus:border-[#28553d]"
            >
              <option value="">Choose an age range</option>
              <option value="Under 13">Under 13</option>
              <option value="13–17">13–17</option>
              <option value="18–24">18–24</option>
              <option value="25–34">25–34</option>
              <option value="35–49">35–49</option>
              <option value="50+">50+</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="relationship"
              className="mb-2 block text-sm font-semibold text-[#183b2b]"
            >
              What's your relationship with them?
            </label>

            <input
              id="relationship"
              name="relationship"
              value={formData.relationship}
              onChange={handleChange}
              placeholder="e.g. My best friend, my sister..."
              required
              disabled={isLoading}
              className="w-full rounded-xl border border-[#e5e3d9] bg-[#fdfcf8] px-4 py-3 text-sm outline-none focus:border-[#28553d]"
            />
          </div>

          <div>
            <label
              htmlFor="interests"
              className="mb-2 block text-sm font-semibold text-[#183b2b]"
            >
              What do they enjoy?
            </label>

            <textarea
              id="interests"
              name="interests"
              value={formData.interests}
              onChange={handleChange}
              placeholder="e.g. Football, music, gaming, fashion, reading..."
              rows={3}
              required
              disabled={isLoading}
              className="w-full resize-none rounded-xl border border-[#e5e3d9] bg-[#fdfcf8] px-4 py-3 text-sm outline-none focus:border-[#28553d]"
            />
          </div>

          <div>
            <label
              htmlFor="budget"
              className="mb-2 block text-sm font-semibold text-[#183b2b]"
            >
              What's your budget?
            </label>

            <select
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="w-full rounded-xl border border-[#e5e3d9] bg-[#fdfcf8] px-4 py-3 text-sm outline-none focus:border-[#28553d]"
            >
              <option value="">Choose your budget</option>
              <option value="Under ₦10,000">Under ₦10,000</option>
              <option value="₦10,000–₦25,000">₦10,000–₦25,000</option>
              <option value="₦25,000–₦50,000">₦25,000–₦50,000</option>
              <option value="₦50,000–₦100,000">₦50,000–₦100,000</option>
              <option value="Above ₦100,000">Above ₦100,000</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#c34b3c] px-7 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-[#a83c30] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? (
              <>
                Finding your gifts...
                <LoaderCircle size={19} className="animate-spin" />
              </>
            ) : (
              <>
                Find my gift ideas
                <Sparkles size={18} />
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </>
            )}
          </button>

          {isLoading && (
            <div
              role="status"
              aria-live="polite"
              className="overflow-hidden rounded-2xl border border-[#e8e6d8] bg-[#f7f8f1] p-6 text-center"
            >
              <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#e8eee4]">
                <div className="absolute inset-0 animate-ping rounded-full border border-[#b38a43]/30" />

                <Sparkles
                  size={30}
                  className="animate-pulse text-[#b38a43]"
                />
              </div>

              <p
                key={loadingMessageIndex}
                className="text-base font-semibold text-[#183b2b]"
              >
                {loadingMessages[loadingMessageIndex]}
              </p>

              <p className="mt-2 text-sm text-[#718074]">
                A little Christmas magic is on its way.
              </p>

              <div className="mt-5 flex justify-center gap-1.5">
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className="h-2 w-2 animate-bounce rounded-full bg-[#b38a43]"
                    style={{
                      animationDelay: `${dot * 150}ms`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </p>
          )}
        </form>

        {submitted && (
          <div className="mt-12">
            <div className="mb-7 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b38a43]">
                Your AI-powered gift guide
              </p>

              <h3 className="mt-3 font-serif text-3xl text-[#183b2b]">
                Thoughtful ideas for {formData.recipient}
              </h3>

              <p className="mt-3 text-sm text-[#718074]">
                Personalised for their interests and your budget of{" "}
                {formData.budget}.
              </p>
            </div>

            {recommendations.length > 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                {recommendations.map((gift, index) => (
                  <div
                    key={`${gift.name}-${index}`}
                    className="overflow-hidden rounded-2xl border border-[#eae5d8] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative aspect-[4/3] w-full bg-[#edf1e8]">
                      <Image
                        src={gift.image}
                        alt={gift.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        unoptimized={gift.image.startsWith(
                          "https://images.unsplash.com/"
                        )}
                        className="object-cover"
                      />
                    </div>

                    {gift.photographer && (
                      <p className="bg-[#fdfcf8] px-4 py-2 text-xs text-[#718074]">
                        Photo by{" "}
                        <a
                          href={gift.photographerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold underline"
                        >
                          {gift.photographer}
                        </a>{" "}
                        on{" "}
                        <a
                          href={gift.unsplashUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold underline"
                        >
                          Unsplash
                        </a>
                      </p>
                    )}

                    <div className="p-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#b38a43]">
                        Gift idea {index + 1}
                      </p>

                      <h4 className="mt-2 text-lg font-bold text-[#183b2b]">
                        {gift.name}
                      </h4>

                      <p className="mt-2 text-sm leading-6 text-[#718074]">
                        {gift.description}
                      </p>

                      {gift.reason && (
                        <div className="mt-4 rounded-xl bg-[#f5f6ef] p-3">
                          <p className="text-xs font-semibold text-[#28553d]">
                            Why they'll love it
                          </p>

                          <p className="mt-1 text-sm leading-6 text-[#718074]">
                            {gift.reason}
                          </p>
                        </div>
                      )}

                      <p className="mt-5 font-bold text-[#c34b3c]">
                        ₦
                        {Number(gift.estimatedPrice).toLocaleString("en-NG")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={handleReset}
              className="mx-auto mt-8 flex items-center gap-2 rounded-full border border-[#dcd9ca] px-6 py-3 text-sm font-semibold text-[#183b2b] transition hover:bg-white"
            >
              <RefreshCw size={16} />
              Start again
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
