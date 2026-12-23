
"use client";

import { Flame, Snowflake, TreePine } from "lucide-react";

const presets = [
  {
    id: "cozy",
    name: "Cozy Cabin",
    description: "Warm, gentle and relaxing",
    icon: Flame,
    fireIntensity: 85,
    snowIntensity: 20,
    background: "cozy",
  },
  {
    id: "winter",
    name: "Winter Night",
    description: "A peaceful snowy evening",
    icon: Snowflake,
    fireIntensity: 55,
    snowIntensity: 85,
    background: "winter",
  },
  {
    id: "christmas",
    name: "Christmas Eve",
    description: "A magical festive atmosphere",
    icon: TreePine,
    fireIntensity: 75,
    snowIntensity: 45,
    background: "christmas",
  },
];

export default function AmbiencePresets({
  activePreset,
  onSelectPreset,
}) {
  return (
    <div className="w-full">
      <div className="mb-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300">
          Customise your atmosphere
        </p>
        <h2 className="mt-2 text-2xl font-serif text-[#fff4df]">
          Choose your Christmas mood
        </h2>
        <p className="mt-2 text-sm text-white/55">
          Find the perfect atmosphere for your little escape.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {presets.map((preset) => {
          const Icon = preset.icon;
          const isActive = activePreset === preset.id;

          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectPreset(preset)}
              className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
                isActive
                  ? "border-amber-300/70 bg-amber-300/10 shadow-lg shadow-amber-950/20"
                  : "border-white/10 bg-white/[0.03] hover:border-amber-200/40 hover:bg-white/[0.06]"
              }`}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-xl bg-amber-200/10 p-3 text-amber-200">
                  <Icon size={22} />
                </span>

                {isActive && (
                  <span className="text-xs font-medium text-amber-200">
                    Selected
                  </span>
                )}
              </div>

              <h3 className="font-serif text-lg text-[#fff4df]">
                {preset.name}
              </h3>

              <p className="mt-1 text-sm text-white/50">
                {preset.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
