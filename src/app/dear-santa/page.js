
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Gift,
  Heart,
  Sparkles,
  MessageCircle,
  Snowflake,
} from "lucide-react";

import SubmissionForm from "@/components/dear-santa/SubmissionForm";
import SubmissionFeed from "@/components/dear-santa/SubmissionFeed";

export default function DearSantaPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSubmitted = () => {
    setRefreshKey((previous) => previous + 1);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf5] text-gray-800">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#7f1d1d] via-[#a52b2b] to-[#641b25] px-5 pb-20 pt-10 text-white">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-red-300/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to MerryMade
          </Link>

          <div className="mx-auto mt-14 max-w-3xl text-center">
            <div className="mb-6 flex justify-center gap-4 text-3xl">
              <Gift className="text-yellow-300" />
              <Sparkles className="text-yellow-200" />
              <Snowflake className="text-blue-200" />
            </div>

            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-yellow-200">
              A little Christmas honesty
            </p>

            <h1 className="text-4xl font-black leading-tight sm:text-6xl">
              Dear Santa,
              <br />
              <span className="text-yellow-200">
                Hear Me Out.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              Got a Christmas wish? A secret to confess?
              Something funny to get off your chest?
              This is your space. No names, no judgement.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href="#write-to-santa"
                className="rounded-full bg-yellow-300 px-7 py-3 font-bold text-red-950 shadow-lg transition hover:bg-yellow-200"
              >
                Write to Santa 🎅
              </a>

              <a
                href="#santa-wall"
                className="rounded-full border border-white/30 px-7 py-3 font-bold text-white transition hover:bg-white/10"
              >
                Explore the Wall
              </a>
            </div>
          </div>

          <div className="mt-16 flex justify-center gap-8 text-4xl opacity-80 sm:gap-16 sm:text-5xl">
            <span>🎄</span>
            <span>🎁</span>
            <span>❤️</span>
            <span>⛄</span>
            <span>🔔</span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-14 sm:grid-cols-3">
        {[
          {
            icon: Gift,
            title: "Make a wish",
            description: "Tell Santa what your heart really wants.",
          },
          {
            icon: MessageCircle,
            title: "Confess something",
            description: "Share your funniest Christmas secrets.",
          },
          {
            icon: Heart,
            title: "Spread some love",
            description: "Read and appreciate other people's messages.",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-red-100 bg-white p-6 text-center shadow-sm"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <Icon size={24} />
              </div>

              <h2 className="font-bold text-gray-800">
                {item.title}
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                {item.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* Submission form */}
      <section
        id="write-to-santa"
        className="mx-auto max-w-3xl scroll-mt-8 px-5 pb-16"
      >
        <SubmissionForm onSubmitted={handleSubmitted} />
      </section>

      {/* Community feed */}
      <section
        id="santa-wall"
        className="scroll-mt-8 bg-[#fff3ec] px-5 py-16"
      >
        <div className="mx-auto max-w-6xl">
          <SubmissionFeed refreshKey={refreshKey} />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#641b25] px-5 py-10 text-center text-white">
        <div className="mb-3 flex justify-center">
          <Gift size={28} className="text-yellow-300" />
        </div>

        <h2 className="text-xl font-bold">
          Dear Santa, Hear Me Out.
        </h2>

        <p className="mt-2 text-sm text-white/70">
          Every wish deserves to be heard. Every confession deserves a little Christmas magic.
        </p>

        <p className="mt-6 text-xs text-white/50">
          Made with ❤️ by MerryMade © 2026
        </p>
      </footer>
    </main>
  );
}
