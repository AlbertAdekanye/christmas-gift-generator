
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Gift,
  Heart,
  Sparkles,
  Shirt,
  Palette,
  Trophy,
  Flame,
  Snowflake,
  Music,
  MessageCircle,
  PenLine,
  Laugh,
  HeartHandshake,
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

        <nav className="hidden items-center gap-6 text-sm font-medium text-[#53665a] lg:flex">
          <Link href="#how-it-works" className="transition hover:text-[#c34b3c]">
            How it works
          </Link>
          <Link href="#features" className="transition hover:text-[#c34b3c]">
            Why MerryMade
          </Link>
          <Link href="#sweater-designer" className="transition hover:text-[#c34b3c]">
            Sweater Designer
          </Link>
          <Link href="#christmas-quiz" className="transition hover:text-[#c34b3c]">
            Christmas Quiz
          </Link>
          <Link href="#fireplace" className="transition hover:text-[#c34b3c]">
            Fireplace
          </Link>
          <Link href="#dear-santa" className="transition hover:text-[#c34b3c]">
            Dear Santa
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
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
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
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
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

              <svg
                viewBox="0 0 500 500"
                className="mx-auto w-full max-w-[320px] drop-shadow-xl"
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

                <path d="M125 160 H375 V205 H125 Z" fill="#183b2b" />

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

                <path d="M155 390 H345 V425 H155 Z" fill="#183b2b" />
              </svg>

              <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-[#53665a]">
                Made by you. Worn with joy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Christmas Party Quiz */}
      <section
        id="christmas-quiz"
        className="bg-[#faf8f1] px-6 py-20 lg:px-10"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 overflow-hidden rounded-[2rem] bg-[#f1e8d8] p-7 md:grid-cols-2 md:p-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#b38a43]">
              <Trophy size={14} />
              MerryMade Christmas Games
            </span>

            <h2 className="mt-6 max-w-lg font-serif text-4xl leading-tight text-[#183b2b] sm:text-5xl">
              Think you know Christmas?
              <span className="block italic text-[#c34b3c]">
                Prove it!
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#718074] sm:text-base">
              Gather your friends, challenge your family and test your
              Christmas knowledge. Answer festive trivia questions,
              earn points and compete for the Christmas Champion title!
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold text-[#53665a]">
              <span className="rounded-full bg-white px-4 py-2">🎬 Christmas Movies</span>
              <span className="rounded-full bg-white px-4 py-2">🎵 Christmas Music</span>
              <span className="rounded-full bg-white px-4 py-2">🎄 Christmas Trivia</span>
            </div>

            <Link
              href="/christmas-quiz"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#c34b3c] px-7 py-4 font-semibold text-white shadow-lg shadow-[#c34b3c]/15 transition hover:-translate-y-1 hover:bg-[#a83c30]"
            >
              Play Christmas Quiz
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Quiz preview */}
          <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-3xl bg-[#183b2b] p-8 text-center text-white">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/5" />
            <div className="absolute -bottom-16 -left-12 h-52 w-52 rounded-full bg-[#c34b3c]/20" />

            <div className="relative z-10">
              <div className="text-6xl">🎄</div>

              <h3 className="mt-5 font-serif text-3xl">
                Christmas Party Quiz
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/70">
                Play with friends. Answer questions. Climb the leaderboard.
              </p>

              <div className="mt-8 flex items-center justify-center gap-3">
                <div className="rounded-2xl bg-white/10 px-5 py-4">
                  <p className="text-2xl font-bold text-[#f5d58b]">10</p>
                  <p className="mt-1 text-xs text-white/70">Questions</p>
                </div>

                <div className="rounded-2xl bg-white/10 px-5 py-4">
                  <p className="text-2xl font-bold text-[#f5d58b]">15s</p>
                  <p className="mt-1 text-xs text-white/70">Per question</p>
                </div>

                <div className="rounded-2xl bg-white/10 px-5 py-4">
                  <p className="text-2xl font-bold text-[#f5d58b]">🏆</p>
                  <p className="mt-1 text-xs text-white/70">Win points</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Virtual Christmas Fireplace */}
      <section
        id="fireplace"
        className="overflow-hidden bg-[#211710] px-6 py-20 text-white lg:px-10"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#59331f] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#f5d58b]">
              <Flame size={14} />
              MerryMade Christmas Ambience
            </span>

            <h2 className="mt-6 max-w-lg font-serif text-4xl leading-tight sm:text-5xl">
              A little warmth.
              <span className="block italic text-[#e6a15c]">
                A lot of Christmas magic.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
              Settle in, relax and enjoy the cosiest time of the year.
              Experience a glowing virtual fireplace with falling snow,
              crackling fire sounds and optional Christmas music.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold text-white/75">
              <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                <Snowflake size={15} />
                Falling snow
              </span>

              <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                <Flame size={15} />
                Crackling fire
              </span>

              <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                <Music size={15} />
                Christmas music
              </span>
            </div>

            <Link
              href="/christmas-fireplace"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#c34b3c] px-7 py-4 font-semibold text-white shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:bg-[#a83c30]"
            >
              Enjoy the Fireplace
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Fireplace visual preview */}
          <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-3xl border border-[#805333]/30 bg-gradient-to-b from-[#3a2519] to-[#120d0a] p-8">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#c34b3c]/10 blur-2xl" />
            <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-[#e6a15c]/10 blur-2xl" />

            <div className="relative z-10 w-full max-w-sm text-center">
              <div className="mb-5 flex justify-center gap-5 text-2xl">
                <span>❄️</span>
                <span>✨</span>
                <span>❄️</span>
              </div>

              <div className="relative mx-auto flex h-48 w-full max-w-xs items-center justify-center overflow-hidden rounded-t-[5rem] border-[10px] border-[#71452b] bg-[#2b1b12] shadow-[0_0_55px_rgba(230,120,40,0.25)]">
                <div className="absolute bottom-0 h-3/4 w-3/4 rounded-t-full bg-gradient-to-t from-[#b83220] via-[#ef812e] to-[#ffd47b] opacity-90 blur-sm" />
                <div className="absolute bottom-5 h-20 w-28 rounded-t-full bg-[#ffe3a0] blur-md" />
                <div className="relative z-10 text-6xl">🔥</div>
              </div>

              <div className="mx-auto h-5 w-full max-w-[290px] rounded-b-xl bg-[#8a5935] shadow-lg" />

              <p className="mt-6 font-serif text-2xl text-[#f5d58b]">
                Cozy Christmas Nights
              </p>

              <p className="mt-2 text-xs text-white/50">
                Relax. Unwind. Feel the Christmas warmth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dear Santa, Hear Me Out */}
      <section
        id="dear-santa"
        className="overflow-hidden bg-[#faf8f1] px-6 py-20 lg:px-10"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 rounded-[2rem] border border-[#eadfce] bg-white p-7 shadow-sm md:grid-cols-2 md:p-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#f8e9e5] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#c34b3c]">
              <MessageCircle size={14} />
              MerryMade Christmas Confessions
            </span>

            <h2 className="mt-6 max-w-lg font-serif text-4xl leading-tight text-[#183b2b] sm:text-5xl">
              Dear Santa,
              <span className="block italic text-[#c34b3c]">
                Hear Me Out.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#718074] sm:text-base">
              Got a Christmas wish? A funny confession? Something you've
              been keeping to yourself? This is your space to let it out.
              Share anonymously, read other people's stories and spread
              a little Christmas love.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold text-[#53665a]">
              <span className="flex items-center gap-2 rounded-full bg-[#faf8f1] px-4 py-2">
                <PenLine size={15} />
                Anonymous wishes
              </span>

              <span className="flex items-center gap-2 rounded-full bg-[#faf8f1] px-4 py-2">
                <Laugh size={15} />
                Funny confessions
              </span>

              <span className="flex items-center gap-2 rounded-full bg-[#faf8f1] px-4 py-2">
                <HeartHandshake size={15} />
                Community love
              </span>
            </div>

            <Link
              href="/dear-santa"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#c34b3c] px-7 py-4 font-semibold text-white shadow-lg shadow-[#c34b3c]/15 transition hover:-translate-y-1 hover:bg-[#a83c30]"
            >
              Write to Santa
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Dear Santa preview */}
          <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-3xl bg-[#f8e9e5] p-8">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#edc9bb]" />
            <div className="absolute -bottom-16 -left-12 h-52 w-52 rounded-full bg-[#dce8d8]" />

            <div className="relative z-10 w-full max-w-sm">
              <div className="mb-5 flex justify-center gap-5 text-3xl">
                <span>🎄</span>
                <span>✨</span>
                <span>🎁</span>
              </div>

              <div className="rounded-2xl border border-[#ead7c9] bg-white p-6 shadow-xl shadow-[#8f2525]/10">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700">
                    🎁 Christmas Wish
                  </span>
                  <span className="text-xs text-gray-400">Anonymous</span>
                </div>

                <p className="mt-6 font-serif text-xl leading-relaxed text-[#183b2b]">
                  "Dear Santa, all I want this Christmas is happiness,
                  peace of mind and a little extra money."
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="text-xs text-gray-400">
                    A message from the heart ❤️
                  </span>
                  <Heart size={19} className="fill-[#c34b3c] text-[#c34b3c]" />
                </div>
              </div>

              <div className="mt-4 flex justify-center gap-3">
                <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#c34b3c] shadow-sm">
                  🤫 Confessions
                </span>
                <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#245b3c] shadow-sm">
                  ❤️ Spread love
                </span>
              </div>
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
