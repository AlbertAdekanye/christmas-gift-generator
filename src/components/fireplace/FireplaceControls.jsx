
"use client";

import {
  Volume2,
  VolumeX,
  Snowflake,
  Flame,
  Music,
  Sparkles,
} from "lucide-react";

export default function FireplaceControls({
  snowEnabled,
  setSnowEnabled,
  snowIntensity,
  setSnowIntensity,
  fireIntensity,
  setFireIntensity,
  musicEnabled,
  setMusicEnabled,
  fireSoundEnabled,
  setFireSoundEnabled,
  volume,
  setVolume,
  musicVolume,
  setMusicVolume,
  fireVolume,
  setFireVolume,
}) {
  const toggleClass = (enabled, color) =>
    `rounded-full px-4 py-2 text-xs font-semibold transition ${
      enabled ? color : "bg-white/10 text-white/50 hover:bg-white/15"
    }`;

  const sliderClass =
    "w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <section className="mx-auto mt-12 w-full max-w-3xl rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-left shadow-2xl backdrop-blur-xl sm:p-8">
      {/* Heading */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#d9a66a]/10 text-[#e9bd83]">
          <Sparkles size={21} />
        </div>

        <div>
          <h2 className="font-serif text-2xl">Your ambience</h2>
          <p className="mt-1 text-xs text-white/40">
            Make this little corner yours.
          </p>
        </div>
      </div>

      {/* Snowfall */}
      <div className="border-b border-white/10 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Snowflake className="text-sky-200" size={20} />

            <div>
              <p className="font-medium">Falling snow</p>
              <p className="text-xs text-white/40">
                A little winter magic.
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-pressed={snowEnabled}
            onClick={() => setSnowEnabled(!snowEnabled)}
            className={toggleClass(
              snowEnabled,
              "bg-sky-200/15 text-sky-200"
            )}
          >
            {snowEnabled ? "On" : "Off"}
          </button>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex justify-between text-xs text-white/50">
            <span>Snow intensity</span>
            <span>{snowIntensity}%</span>
          </div>

          <input
            type="range"
            min="10"
            max="100"
            value={snowIntensity}
            disabled={!snowEnabled}
            onChange={(e) =>
              setSnowIntensity(Number(e.target.value))
            }
            className={`${sliderClass} accent-sky-200`}
            aria-label="Snow intensity"
          />
        </div>
      </div>

      {/* Fire intensity */}
      <div className="border-b border-white/10 py-5">
        <div className="flex items-center gap-3">
          <Flame className="text-orange-300" size={20} />

          <div>
            <p className="font-medium">Fireplace glow</p>
            <p className="text-xs text-white/40">
              Adjust the warmth of your fire.
            </p>
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex justify-between text-xs text-white/50">
            <span>Fire intensity</span>
            <span>{fireIntensity}%</span>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={fireIntensity}
            onChange={(e) =>
              setFireIntensity(Number(e.target.value))
            }
            className={`${sliderClass} accent-orange-400`}
            aria-label="Fire intensity"
          />
        </div>
      </div>

      {/* Sound controls */}
      <div className="py-5">
        <p className="mb-5 text-xs font-bold uppercase tracking-widest text-white/40">
          Sounds & music
        </p>

        {/* Christmas music */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Music className="text-[#e9bd83]" size={20} />

            <div>
              <p className="font-medium">Christmas music</p>
              <p className="text-xs text-white/40">
                Background Christmas melodies.
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-pressed={musicEnabled}
            onClick={() => setMusicEnabled(!musicEnabled)}
            className={toggleClass(
              musicEnabled,
              "bg-[#e9bd83]/15 text-[#e9bd83]"
            )}
          >
            {musicEnabled ? "On" : "Off"}
          </button>
        </div>

        {/* Music volume */}
        <div className="mb-7 mt-4 pl-8">
          <div className="mb-2 flex justify-between text-xs text-white/50">
            <span>Music volume</span>
            <span>{musicVolume}%</span>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={musicVolume}
            disabled={!musicEnabled}
            onChange={(e) =>
              setMusicVolume(Number(e.target.value))
            }
            className={`${sliderClass} accent-[#e9bd83]`}
            aria-label="Music volume"
          />
        </div>

        {/* Crackling fire */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Volume2 className="text-orange-300" size={20} />

            <div>
              <p className="font-medium">Crackling fire</p>
              <p className="text-xs text-white/40">
                Gentle fireplace sounds.
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-pressed={fireSoundEnabled}
            onClick={() =>
              setFireSoundEnabled(!fireSoundEnabled)
            }
            className={toggleClass(
              fireSoundEnabled,
              "bg-orange-300/15 text-orange-200"
            )}
          >
            {fireSoundEnabled ? "On" : "Off"}
          </button>
        </div>

        {/* Fire volume */}
        <div className="mb-7 mt-4 pl-8">
          <div className="mb-2 flex justify-between text-xs text-white/50">
            <span>Fire volume</span>
            <span>{fireVolume}%</span>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={fireVolume}
            disabled={!fireSoundEnabled}
            onChange={(e) =>
              setFireVolume(Number(e.target.value))
            }
            className={`${sliderClass} accent-orange-400`}
            aria-label="Crackling fire volume"
          />
        </div>

        {/* Master volume */}
        <div className="border-t border-white/10 pt-6">
          <div className="mb-2 flex justify-between text-xs text-white/50">
            <span className="flex items-center gap-2">
              <VolumeX size={14} />
              Master volume
            </span>

            <span>{volume}%</span>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className={`${sliderClass} accent-[#e9bd83]`}
            aria-label="Master volume"
          />

          <p className="mt-2 text-xs text-white/30">
            Adjusts the overall volume of all ambience sounds.
          </p>
        </div>
      </div>
    </section>
  );
}
