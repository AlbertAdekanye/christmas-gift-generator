
"use client";

import { useEffect, useState } from "react";
import { Moon, Timer, X } from "lucide-react";

const timerOptions = [15, 30, 45, 60, 90];

export default function SleepTimer({ onTimerEnd }) {
  const [selectedTime, setSelectedTime] = useState(30);
  const [remainingSeconds, setRemainingSeconds] = useState(null);

  useEffect(() => {
    if (remainingSeconds === null) return;

    if (remainingSeconds <= 0) {
      setRemainingSeconds(null);
      onTimerEnd?.();
      return;
    }

    const timer = setTimeout(() => {
      setRemainingSeconds((current) =>
        current === null ? null : current - 1
      );
    }, 1000);

    return () => clearTimeout(timer);
  }, [remainingSeconds, onTimerEnd]);

  const startTimer = () => {
    setRemainingSeconds(selectedTime * 60);
  };

  const cancelTimer = () => {
    setRemainingSeconds(null);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remaining
    ).padStart(2, "0")}`;
  };

  return (
    <section className="w-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-left backdrop-blur-md sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-[#d9a66a]/10 p-3 text-[#e9bd83]">
          <Moon size={22} />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">
            Sleep Timer
          </h2>
          <p className="text-sm text-white/45">
            Let the fireplace drift off when you do.
          </p>
        </div>
      </div>

      {remainingSeconds !== null ? (
        <div className="text-center">
          <p className="text-sm text-white/50">Time remaining</p>

          <div className="my-5 font-mono text-5xl font-semibold tracking-wider text-[#e9bd83]">
            {formatTime(remainingSeconds)}
          </div>

          <button
            onClick={cancelTimer}
            className="inline-flex items-center gap-2 rounded-full border border-red-400/20 px-5 py-3 text-sm text-red-300 transition hover:bg-red-400/10"
          >
            <X size={16} />
            Cancel timer
          </button>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm text-white/55">
            Turn off the ambience after:
          </p>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
            {timerOptions.map((minutes) => (
              <button
                key={minutes}
                onClick={() => setSelectedTime(minutes)}
                className={`rounded-xl border px-3 py-4 text-sm transition ${
                  selectedTime === minutes
                    ? "border-[#d9a66a] bg-[#d9a66a]/15 text-[#e9bd83]"
                    : "border-white/10 bg-white/[0.03] text-white/60 hover:bg-white/10"
                }`}
              >
                {minutes} min
              </button>
            ))}
          </div>

          <button
            onClick={startTimer}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#d9a66a] px-5 py-4 font-semibold text-[#211710] transition hover:bg-[#e9bd83]"
          >
            <Timer size={18} />
            Start sleep timer
          </button>
        </>
      )}
    </section>
  );
}
