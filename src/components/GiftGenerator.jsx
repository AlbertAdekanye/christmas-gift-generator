
"use client";

import { useState } from "react";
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
      keywords: [
        "rgbic",
        "ambient light",
        "light bars",
        "desktop light",
        "led light bars",
      ],
      image: "/gifts/ambient-light-bars.jpg",
    },
    {
      keywords: [
        "royal kludge",
        "rk61",
        "mechanical keyboard",
        "wireless keyboard",
      ],
      image: "/gifts/royal-kludge-rk61.jpg",
    },
    {
      keywords: [
        "oversized hoodie",
        "streetwear hoodie",
        "designer hoodie",
        "hoodie",
      ],
      image: "/gifts/oversized-streetwear-hoodie.jpg",
    },
  ];

  const category = imageCategories.find((item) =>
    item.keywords.some((keyword) => name.includes(keyword))
  );

  if (category) {
    return category.image;
  }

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

    try {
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

      const results = data.recommendations.map((gift) => ({
        ...gift,
        image: getGiftImage(gift.name),
      }));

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
                Finding thoughtful gifts...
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
                        className="object-cover"
                      />
                    </div>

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
