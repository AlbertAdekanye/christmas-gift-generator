
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

import FireplaceScene from "@/components/fireplace/FireplaceScene";
import Snowfall from "@/components/fireplace/Snowfall";
import FireplaceControls from "@/components/fireplace/FireplaceControls";
import SleepTimer from "@/components/fireplace/SleepTimer";
import FullscreenButton from "@/components/fireplace/FullscreenButton";
import AmbiencePresets from "@/components/fireplace/AmbiencePresets";

const STORAGE_KEY = "merrymade-fireplace-settings";

const defaultSettings = {
  snowEnabled: true,
  snowIntensity: 45,
  fireIntensity: 70,
  musicEnabled: false,
  fireSoundEnabled: false,
  volume: 50,
  musicVolume: 70,
  fireVolume: 80,
  activePreset: "christmas",
  ambience: "christmas",
};

const validPresets = ["cozy", "winter", "christmas"];

export default function ChristmasFireplacePage() {
  // Snow and fire settings.
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [snowIntensity, setSnowIntensity] = useState(45);
  const [fireIntensity, setFireIntensity] = useState(70);

  // Audio settings.
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [fireSoundEnabled, setFireSoundEnabled] = useState(false);

  const [volume, setVolume] = useState(50);
  const [musicVolume, setMusicVolume] = useState(70);
  const [fireVolume, setFireVolume] = useState(80);

  // Ambience settings.
  const [activePreset, setActivePreset] = useState("christmas");
  const [ambience, setAmbience] = useState("christmas");

  // Prevent saving defaults before preferences are restored.
  const [settingsLoaded, setSettingsLoaded] = useState(false);

  // Audio references.
  const musicRef = useRef(null);
  const fireSoundRef = useRef(null);

  // Background ambience themes.
  const backgrounds = {
    cozy: "radial-gradient(ellipse at center, #62402b 0%, #30251e 50%, #17130f 100%)",
    winter: "radial-gradient(ellipse at center, #344b60 0%, #1b2938 50%, #101923 100%)",
    christmas: "radial-gradient(ellipse at center, #493322 0%, #1b241e 50%, #101b17 100%)",
  };

  // Ambient glow colours.
  const glowColours = {
    cozy: "rgba(255, 130, 55, 0.18)",
    winter: "rgba(100, 160, 220, 0.12)",
    christmas: "rgba(230, 105, 35, 0.16)",
  };

  // Atmosphere labels.
  const atmosphereLabels = {
    cozy: "🔥 Cozy Cabin",
    winter: "❄️ Winter Night",
    christmas: "🎄 Christmas Eve",
  };

  // Restore saved preferences when the page loads.
  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem(STORAGE_KEY);

      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);

        const preset = validPresets.includes(parsed.activePreset)
          ? parsed.activePreset
          : "christmas";

        setSnowEnabled(
          typeof parsed.snowEnabled === "boolean"
            ? parsed.snowEnabled
            : defaultSettings.snowEnabled
        );

        setSnowIntensity(
          typeof parsed.snowIntensity === "number"
            ? Math.min(100, Math.max(10, parsed.snowIntensity))
            : defaultSettings.snowIntensity
        );

        setFireIntensity(
          typeof parsed.fireIntensity === "number"
            ? Math.min(100, Math.max(0, parsed.fireIntensity))
            : defaultSettings.fireIntensity
        );

        setMusicEnabled(
          typeof parsed.musicEnabled === "boolean"
            ? parsed.musicEnabled
            : defaultSettings.musicEnabled
        );

        setFireSoundEnabled(
          typeof parsed.fireSoundEnabled === "boolean"
            ? parsed.fireSoundEnabled
            : defaultSettings.fireSoundEnabled
        );

        setVolume(
          typeof parsed.volume === "number"
            ? Math.min(100, Math.max(0, parsed.volume))
            : defaultSettings.volume
        );

        setMusicVolume(
          typeof parsed.musicVolume === "number"
            ? Math.min(100, Math.max(0, parsed.musicVolume))
            : defaultSettings.musicVolume
        );

        setFireVolume(
          typeof parsed.fireVolume === "number"
            ? Math.min(100, Math.max(0, parsed.fireVolume))
            : defaultSettings.fireVolume
        );

        setActivePreset(preset);
        setAmbience(
          validPresets.includes(parsed.ambience)
            ? parsed.ambience
            : preset
        );
      }
    } catch (error) {
      console.error("Could not restore fireplace settings:", error);
    } finally {
      setSettingsLoaded(true);
    }
  }, []);

  // Automatically save preferences whenever they change.
  useEffect(() => {
    if (!settingsLoaded) return;

    const settings = {
      snowEnabled,
      snowIntensity,
      fireIntensity,
      musicEnabled,
      fireSoundEnabled,
      volume,
      musicVolume,
      fireVolume,
      activePreset,
      ambience,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error("Could not save fireplace settings:", error);
    }
  }, [
    settingsLoaded,
    snowEnabled,
    snowIntensity,
    fireIntensity,
    musicEnabled,
    fireSoundEnabled,
    volume,
    musicVolume,
    fireVolume,
    activePreset,
    ambience,
  ]);

  // Configure independent audio volumes.
  useEffect(() => {
    const music = musicRef.current;
    const fireSound = fireSoundRef.current;

    if (music) {
      music.loop = true;
      music.volume = (volume / 100) * (musicVolume / 100);
    }

    if (fireSound) {
      fireSound.loop = true;
      fireSound.volume = (volume / 100) * (fireVolume / 100);
    }
  }, [volume, musicVolume, fireVolume]);

  // Play or pause Christmas music.
  useEffect(() => {
    const music = musicRef.current;
    if (!music) return;

    if (musicEnabled) {
      music.play().catch((error) => {
        console.error("Could not play Christmas music:", error);
        setMusicEnabled(false);
      });
    } else {
      music.pause();
      music.currentTime = 0;
    }
  }, [musicEnabled]);

  // Play or pause crackling fire sounds.
  useEffect(() => {
    const fireSound = fireSoundRef.current;
    if (!fireSound) return;

    if (fireSoundEnabled) {
      fireSound.play().catch((error) => {
        console.error("Could not play fire sounds:", error);
        setFireSoundEnabled(false);
      });
    } else {
      fireSound.pause();
      fireSound.currentTime = 0;
    }
  }, [fireSoundEnabled]);

  // Apply selected ambience preset.
  const handlePresetChange = (preset) => {
    setActivePreset(preset.id);
    setAmbience(preset.background);
    setFireIntensity(preset.fireIntensity);
    setSnowIntensity(preset.snowIntensity);
    setSnowEnabled(true);
  };

  // Stop all ambience when the sleep timer ends.
  const handleTimerEnd = useCallback(() => {
    setSnowEnabled(false);
    setFireIntensity(0);
    setMusicEnabled(false);
    setFireSoundEnabled(false);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#101b17] text-[#fff8e9]">
      {/* Audio elements */}
      <audio
        ref={musicRef}
        src="/audio/christmas-music.mp3"
        preload="none"
      />

      <audio
        ref={fireSoundRef}
        src="/audio/fire-crackling.mp3"
        preload="none"
      />

      {/* Dynamic background */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-[1500ms] ease-in-out"
        style={{
          background: backgrounds[ambience] || backgrounds.christmas,
        }}
      />

      {/* Ambient fireplace glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-[38%] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] animate-pulse"
        style={{
          background: glowColours[ambience] || glowColours.christmas,
        }}
      />

      {/* Falling snow */}
      <Snowfall intensity={snowEnabled ? snowIntensity : 0} />

      {/* Navigation */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold tracking-tight"
        >
          <span className="text-2xl">🎄</span>
          Merry<span className="text-[#d99b61]">Made</span>
        </Link>

        <Link
          href="/"
          className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft size={16} />
          Back home
        </Link>
      </header>

      {/* Main content */}
      <section className="relative z-10 flex flex-col items-center px-6 py-16 text-center">
        {/* Intro badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#d9a66a]/20 bg-[#d9a66a]/10 px-5 py-2 text-xs font-semibold tracking-[0.25em] text-[#e9bd83]">
          <Sparkles size={14} />
          YOUR COSY CHRISTMAS CORNER
        </div>

        {/* Heading */}
        <h1 className="max-w-3xl font-serif text-5xl leading-tight sm:text-7xl lg:text-8xl">
          Slow down.
          <span className="mt-2 block italic text-[#e4ae75]">
            Stay awhile.
          </span>
        </h1>

        <p className="mt-7 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
          Let the warmth of the fire and the magic of Christmas
          take you somewhere peaceful.
        </p>

        {/* Christmas decorations */}
        <div className="mt-12 text-2xl tracking-[0.3em] sm:text-3xl">
          ✨🌿🔴🌿✨🌿🔴🌿✨
        </div>

        <div className="mt-8 flex gap-5 text-3xl">
          <span>🧦</span>
          <span>🧦</span>
          <span>🧦</span>
        </div>

        {/* Fireplace */}
        <div className="mt-16 w-full">
          <FireplaceScene intensity={fireIntensity} />

          {/* Current atmosphere */}
          <div className="mt-6 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-200/60">
              Current atmosphere
            </p>

            <p className="mt-2 font-serif text-xl text-amber-100">
              {atmosphereLabels[activePreset] || "🎄 Christmas Eve"}
            </p>
          </div>

          {/* Fullscreen */}
          <div className="mt-6 flex justify-center">
            <FullscreenButton />
          </div>
        </div>

        {/* Ambience presets */}
        <div className="mt-16 w-full max-w-4xl">
          <AmbiencePresets
            activePreset={activePreset}
            onSelectPreset={handlePresetChange}
          />
        </div>

        {/* Ambience controls */}
        <div className="mt-16 w-full max-w-3xl">
          <FireplaceControls
            snowEnabled={snowEnabled}
            setSnowEnabled={setSnowEnabled}
            snowIntensity={snowIntensity}
            setSnowIntensity={setSnowIntensity}
            fireIntensity={fireIntensity}
            setFireIntensity={setFireIntensity}
            musicEnabled={musicEnabled}
            setMusicEnabled={setMusicEnabled}
            fireSoundEnabled={fireSoundEnabled}
            setFireSoundEnabled={setFireSoundEnabled}
            volume={volume}
            setVolume={setVolume}
            musicVolume={musicVolume}
            setMusicVolume={setMusicVolume}
            fireVolume={fireVolume}
            setFireVolume={setFireVolume}
          />
        </div>

        {/* Sleep timer */}
        <div className="mt-8 w-full max-w-3xl">
          <SleepTimer onTimerEnd={handleTimerEnd} />
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-8 text-center text-xs text-white/30">
        Made with love by MerryMade · © 2026
      </footer>
    </main>
  );
}
