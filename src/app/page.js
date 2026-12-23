
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Gift,
  Heart,
  Sparkles,
  Shirt,
  Palette,
} from "lucide-react";
import GiftGenerator from "@/components/GiftGenerator";

const features = [
  {
    icon: Heart,
    title: "Made personal",
    description: "Gift ideas that feel thoughtful, not random.",
  },
  {
    icon: Sparkles,
    title: "A little magic",
    description: "Discover creative ideas you might not have considered.",
  },
  {
    icon: Gift,
    title: "For everyone",
    description: "From your favourite person to that tricky friend.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#faf8f1] text-[#183b2b]">
      {/* Navigation */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#183b2b] text-[#f5d58b]">
            <Gift size={21} />
          </span>
          <span className="text-xl font-bold tracking-tight">
            Merry<span className="text-[#c34b3c]">Made</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-9 text-sm font-medium text-[#53665a] md:flex">
          <Link href="#how-it-works" className="transition hover:text-[#c34b3c]">
            How it works
          </Link>
          <Link href="#features" className="transition hover:text-[#c34b3c]">
            Why MerryMade
          </Link>
          <Link href="#sweater-designer" className="transition hover:text-[#c34b3c]">
            Sweater Designer
          </Link>
        </nav>

        <Link
          href="#generator"
          className="rounded-full bg-[#183b2b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#28553d]"
        >
          Find a gift <span aria-hidden="true">↗</span>
        </Link>
      </header>

      {/* Hero */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-12 md:grid-cols-2 md:pb-32 md:pt-20 lg:px-10">
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#e9dfc8] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9b7131]">
            <Sparkles size={14} />
            A little Christmas magic
          </div>

          <h1 className="max-w-xl font-serif text-5xl leading-[1.08] tracking-tight text-[#183b2b] sm:text-6xl lg:text-7xl">
            The perfect gift
            <span className="block italic text-[#c34b3c]">
              starts with
            </span>
            a little thought.
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#68776b] sm:text-lg">
            Stuck on what to get someone special? Let a little Christmas
            magic help you find a gift they'll genuinely love.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href="#generator"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#c34b3c] px-7 py-4 font-semibold text-white shadow-lg shadow-[#c34b3c]/15 transition hover:-translate-y-1 hover:bg-[#a83c30]"
            >
              Find the perfect gift
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-[#dcd9ca] px-7 py-4 font-semibold text-[#183b2b] transition hover:bg-white"
            >
              How it works
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-3 text-sm text-[#718074]">
            <div className="flex -space-x-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#faf8f1] bg-[#e9c9a5]">🎁</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#faf8f1] bg-[#d9e2ce]">🎄</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#faf8f1] bg-[#f1d8d3]">❤️</span>
            </div>
            Thoughtful gifting made easier.
          </div>
        </div>

        {/* Christmas hero image */}
        <div className="relative mx-auto min-h-[420px] w-full max-w-[520px] overflow-hidden rounded-3xl shadow-2xl shadow-[#183b2b]/15">
          <Image
            src="/merrymade-christmas-hero.png"
            alt="Beautifully wrapped Christmas presents surrounded by festive decorations and warm glowing lights"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[75%_center]"
          />
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="border-t border-[#eae5d8] bg-white px-6 py-20 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b38a43]">
              The joy of giving
            </p>

            <h2 className="mt-4 font-serif text-4xl text-[#183b2b] sm:text-5xl">
              More than just a present.
            </h2>

            <p className="mt-4 leading-7 text-[#718074]">
              Finding the right gift shouldn't feel like a chore. We're
              here to make it fun.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.title} className="text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf1e8] text-[#28553d]">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#183b2b]">
                    {feature.title}
                  </h3>

                  <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[#718074]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Christmas Sweater Designer */}
      <section
        id="sweater-designer"
        className="overflow-hidden bg-[#faf8f1] px-6 py-20 lg:px-10"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 rounded-[2rem] border border-[#e8e3d5] bg-white p-7 shadow-sm md:grid-cols-2 md:p-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#edf1e8] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#245b3c]">
              <Sparkles size={14} />
              MerryMade Creative Studio
            </span>

            <h2 className="mt-6 max-w-lg font-serif text-4xl leading-tight text-[#183b2b] sm:text-5xl">
              Your Christmas sweater.
              <span className="block italic text-[#c34b3c]">
                Your rules.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#718074] sm:text-base">
              Why settle for an ordinary Christmas sweater? Create
              your own festive masterpiece. Pick colours, add funny
              messages, decorate with Christmas stickers and download
              your unique design.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold text-[#53665a]">
              <span className="flex items-center gap-2 rounded-full bg-[#faf8f1] px-4 py-2">
                <Palette size={15} />
                Custom colours
              </span>

              <span className="flex items-center gap-2 rounded-full bg-[#faf8f1] px-4 py-2">
                <Sparkles size={15} />
                Festive stickers
              </span>

              <span className="flex items-center gap-2 rounded-full bg-[#faf8f1] px-4 py-2">
                <Shirt size={15} />
                Your own message
              </span>
            </div>

            <Link
              href="/sweater-designer"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#183b2b] px-7 py-4 font-semibold text-white shadow-lg shadow-[#183b2b]/10 transition hover:-translate-y-1 hover:bg-[#28553d]"
            >
              Design your sweater
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Sweater preview */}
          <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-3xl bg-[#edf1e8] p-6">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#dce8d8]" />
            <div className="absolute -bottom-16 -left-12 h-52 w-52 rounded-full bg-[#e8d9c7]" />

            <div className="relative z-10 text-center">
              <div className="mb-4 flex justify-center gap-4 text-3xl">
                <span>⭐</span>
                <span>❄️</span>
                <span>🎄</span>
              </div>

              <div className="relative mx-auto w-full max-w-[320px]">
                <Image
                  src="/merrymade-christmas-hero.png"
                  alt="Festive Christmas inspiration"
                  width={500}
                  height={500}
                  className="hidden"
                />

                <svg
                  viewBox="0 0 500 500"
                  className="w-full drop-shadow-xl"
                  role="img"
                  aria-label="Illustration of a decorated red Christmas sweater"
                >
                  <path
                    d="M175 100 Q150 108 125 120 L45 245 Q75 280 110 290 L155 220 L155 405 Q250 435 345 405 L345 220 L390 290 Q425 280 455 245 L375 120 Q350 108 325 100 Q300 145 250 145 Q200 145 175 100 Z"
                    fill="#b83232"
                    stroke="#183b2b"
                    strokeWidth="5"
                    strokeLinejoin="round"
                  />

                  <path
                    d="M175 100 Q250 172 325 100 Q315 150 250 160 Q185 150 175 100 Z"
                    fill="#183b2b"
                    stroke="#f5e7c2"
                    strokeWidth="5"
                  />

                  <path
                    d="M125 160 H375 V205 H125 Z"
                    fill="#183b2b"
                  />

                  {Array.from({ length: 7 }, (_, i) => (
                    <path
                      key={i}
                      d={`M${145 + i * 35} 166 l9 12 -9 12 -9 -12 Z`}
                      fill="#f5e7c2"
                    />
                  ))}

                  <text
                    x="250"
                    y="280"
                    fill="white"
                    fontSize="30"
                    fontWeight="900"
                    textAnchor="middle"
                    fontFamily="Arial, sans-serif"
                  >
                    HO HO HO!
                  </text>

                  <text x="250" y="340" fontSize="38" textAnchor="middle">
                    🎄 ❄️ 🎁
                  </text>

                  <path
                    d="M155 390 H345 V425 H155 Z"
                    fill="#183b2b"
                  />
                </svg>
              </div>

              <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-[#53665a]">
                Made by you. Worn with joy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-white px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-[#183b2b] px-7 py-14 text-center text-white sm:px-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e8c879]">
            Ready to get gifting?
          </p>

          <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
            Let's find something wonderful.
          </h2>

          <p className="mx-auto mt-5 max-w-lg leading-7 text-white/70">
            Tell us a little about the person you're shopping for.
            We'll help you narrow down the possibilities.
          </p>
        </div>
      </section>

      {/* Interactive Gift Generator */}
      <GiftGenerator />

      {/* Footer */}
      <footer className="border-t border-[#eae5d8] px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-sm text-[#879287] sm:flex-row">
          <p>© 2026 MerryMade. Made with Christmas magic.</p>
          <p>Give a little joy. 🎄</p>
        </div>
      </footer>
    </main>
  );
}