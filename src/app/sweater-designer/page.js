
"use client";

import { useRef, useState } from "react";
import {
  ArrowLeft,
  Download,
  RotateCcw,
  Sparkles,
  Trash2,
} from "lucide-react";
import Link from "next/link";

const colours = [
  { name: "Christmas Red", value: "#b83232" },
  { name: "Forest Green", value: "#245b3c" },
  { name: "Snow White", value: "#f1eee4" },
  { name: "Midnight Blue", value: "#243c68" },
  { name: "Pink", value: "#d77d9a" },
  { name: "Black", value: "#252525" },
  { name: "Purple", value: "#704b83" },
  { name: "Golden", value: "#b88b36" },
];

const stickers = [
  "🎅", "🎄", "🦌", "❄️", "🎁",
  "⭐", "🔔", "⛄", "🧦", "🍭",
  "✨", "🛷", "🦃", "❤️", "🎀",
];

const initialStickers = [
  { id: 1, emoji: "❄️", x: 170, y: 190 },
  { id: 2, emoji: "🎄", x: 250, y: 205 },
  { id: 3, emoji: "❄️", x: 330, y: 190 },
];

const DEFAULT_FONT_SIZE = 10;

export default function SweaterDesignerPage() {
  const [colour, setColour] = useState("#b83232");
  const [placedStickers, setPlacedStickers] = useState(initialStickers);
  const [customText, setCustomText] = useState("MERRY CHRISTMAS");
  const [selectedSticker, setSelectedSticker] = useState(null);
  const [fontSize, setFontSize] = useState(DEFAULT_FONT_SIZE);

  const svgRef = useRef(null);
  const dragRef = useRef(null);

  function addSticker(emoji) {
    const id = Date.now() + Math.random();

    setPlacedStickers((current) => [
      ...current,
      { id, emoji, x: 250, y: 240 },
    ]);

    setSelectedSticker(id);
  }

  function removeSticker() {
    if (selectedSticker === null) return;

    setPlacedStickers((current) =>
      current.filter((sticker) => sticker.id !== selectedSticker)
    );

    setSelectedSticker(null);
  }

  function resetDesign() {
    setColour("#b83232");
    setPlacedStickers(initialStickers);
    setCustomText("MERRY CHRISTMAS");
    setSelectedSticker(null);
    setFontSize(DEFAULT_FONT_SIZE);
    dragRef.current = null;
  }

  function handlePointerDown(event, sticker) {
    event.preventDefault();
    event.stopPropagation();

    setSelectedSticker(sticker.id);

    dragRef.current = {
      id: sticker.id,
      pointerId: event.pointerId,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event) {
    if (!dragRef.current) return;

    const svg = svgRef.current;
    if (!svg) return;

    const rect = svg.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width) * 500;
    const y = ((event.clientY - rect.top) / rect.height) * 500;

    setPlacedStickers((current) =>
      current.map((sticker) =>
        sticker.id === dragRef.current?.id
          ? {
              ...sticker,
              x: Math.max(100, Math.min(400, x)),
              y: Math.max(125, Math.min(370, y)),
            }
          : sticker
      )
    );
  }

  function handlePointerUp() {
    dragRef.current = null;
  }

  async function downloadDesign() {
    const svg = svgRef.current;
    if (!svg) return;

    const clonedSvg = svg.cloneNode(true);

    clonedSvg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clonedSvg.setAttribute("width", "1000");
    clonedSvg.setAttribute("height", "1000");

    const svgData = new XMLSerializer().serializeToString(clonedSvg);
    const svgBlob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });

    const url = URL.createObjectURL(svgBlob);
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1000;
      canvas.height = 1000;

      const context = canvas.getContext("2d");

      if (!context) {
        URL.revokeObjectURL(url);
        alert("Unable to export your design. Please try again.");
        return;
      }

      context.fillStyle = "#faf8f1";
      context.fillRect(0, 0, 1000, 1000);
      context.drawImage(image, 0, 0, 1000, 1000);

      canvas.toBlob((blob) => {
        if (!blob) {
          URL.revokeObjectURL(url);
          alert("Unable to create your PNG. Please try again.");
          return;
        }

        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = downloadUrl;
        link.download = "merrymade-christmas-sweater.png";
        link.click();

        URL.revokeObjectURL(downloadUrl);
        URL.revokeObjectURL(url);
      }, "image/png");
    };

    image.onerror = () => {
      URL.revokeObjectURL(url);
      alert("Unable to export your design. Please try again.");
    };

    image.src = url;
  }

  return (
    <main className="min-h-screen bg-[#faf8f1] text-[#183b2b]">
      <nav className="flex items-center justify-between border-b border-[#e8e3d5] px-5 py-5 md:px-12">
        <Link href="/" className="text-2xl font-black tracking-tight">
          Merry<span className="text-[#c34b3c]">Made</span>
        </Link>

        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-semibold hover:text-[#c34b3c]"
        >
          <ArrowLeft size={17} />
          Back home
        </Link>
      </nav>

      <section className="mx-auto max-w-7xl px-5 py-10 md:px-10">
        <div className="mb-10 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#e9eee7] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#245b3c]">
            <Sparkles size={14} />
            MerryMade Creative Studio
          </span>

          <h1 className="text-4xl font-black tracking-tight md:text-6xl">
            Design Your Christmas Sweater
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#77776d] md:text-base">
            Create the most wonderfully ugly Christmas sweater.
            Pick your colours, add festive stickers and make it yours!
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* SWEATER PREVIEW */}

          <div className="rounded-3xl border border-[#e8e3d5] bg-white p-4 shadow-sm md:p-7">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-bold">Your masterpiece</h2>
                <p className="mt-1 text-xs text-gray-400">
                  Drag your stickers to arrange them.
                </p>
              </div>

              <button
                onClick={resetDesign}
                className="flex items-center gap-2 rounded-full bg-[#f5f3eb] px-4 py-2 text-xs font-bold hover:bg-[#e9eee7]"
              >
                <RotateCcw size={14} />
                Reset
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl bg-[#faf8f1] p-2 md:p-5">
              <svg
                ref={svgRef}
                viewBox="0 0 500 500"
                className="w-full touch-none"
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              >
                <defs>
                  <pattern
                    id="knit"
                    width="10"
                    height="10"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M2 0 Q5 3 8 0 M2 5 Q5 8 8 5"
                      fill="none"
                      stroke="#ffffff"
                      strokeOpacity="0.22"
                      strokeWidth="1.5"
                    />
                  </pattern>

                  <pattern
                    id="ribbing"
                    width="8"
                    height="8"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M2 0 V8 M6 0 V8"
                      stroke="#ffffff"
                      strokeOpacity="0.35"
                      strokeWidth="2"
                    />
                  </pattern>

                  <clipPath id="sweaterClip">
                    <path d="M175 100 Q150 108 125 120 L45 245 Q75 280 110 290 L155 220 L155 405 Q250 435 345 405 L345 220 L390 290 Q425 280 455 245 L375 120 Q350 108 325 100 Q300 145 250 145 Q200 145 175 100 Z" />
                  </clipPath>
                </defs>

                <rect width="500" height="500" fill="#faf8f1" />

                {/* Sweater shadow */}
                <path
                  d="M175 100 Q150 108 125 120 L45 245 Q75 280 110 290 L155 220 L155 405 Q250 435 345 405 L345 220 L390 290 Q425 280 455 245 L375 120 Q350 108 325 100 Q300 145 250 145 Q200 145 175 100 Z"
                  fill="#183b2b"
                  opacity="0.12"
                  transform="translate(0 9)"
                />

                {/* Main knitted sweater */}
                <path
                  d="M175 100 Q150 108 125 120 L45 245 Q75 280 110 290 L155 220 L155 405 Q250 435 345 405 L345 220 L390 290 Q425 280 455 245 L375 120 Q350 108 325 100 Q300 145 250 145 Q200 145 175 100 Z"
                  fill={colour}
                  stroke="#183b2b"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />

                <g clipPath="url(#sweaterClip)">
                  <rect
                    x="25"
                    y="90"
                    width="450"
                    height="350"
                    fill="url(#knit)"
                  />

                  {/* Upper Fair Isle pattern */}
                  <rect
                    x="100"
                    y="160"
                    width="300"
                    height="48"
                    fill="#183b2b"
                    opacity="0.92"
                  />

                  {Array.from({ length: 10 }, (_, i) => (
                    <g key={`upper-${i}`}>
                      <path
                        d={`M${115 + i * 30} 169 l8 8 -8 8 -8 -8 Z`}
                        fill="#f5e7c2"
                      />
                      <circle
                        cx={115 + i * 30}
                        cy="190"
                        r="3"
                        fill="#c34b3c"
                      />
                    </g>
                  ))}

                  {/* Lower decorative pattern */}
                  <rect
                    x="120"
                    y="330"
                    width="260"
                    height="40"
                    fill="#183b2b"
                    opacity="0.9"
                  />

                  {Array.from({ length: 9 }, (_, i) => (
                    <g key={`lower-${i}`}>
                      <path
                        d={`M${140 + i * 28} 339 l7 10 -7 10 -7 -10 Z`}
                        fill="#f5e7c2"
                      />
                      <circle
                        cx={140 + i * 28}
                        cy="350"
                        r="3"
                        fill="#c34b3c"
                      />
                    </g>
                  ))}

                  {/* Sleeve decorative bands */}
                  <path
                    d="M45 245 L110 290 M390 290 L455 245"
                    stroke="#f5e7c2"
                    strokeWidth="5"
                    strokeDasharray="7 6"
                  />

                  {/* Bottom knitted ribbing */}
                  <rect
                    x="140"
                    y="390"
                    width="220"
                    height="40"
                    fill="url(#ribbing)"
                  />
                </g>

                {/* Collar */}
                <path
                  d="M175 100 Q250 172 325 100 Q315 150 250 160 Q185 150 175 100 Z"
                  fill="#183b2b"
                  stroke="#f5e7c2"
                  strokeWidth="4"
                />

                <path
                  d="M190 112 Q250 160 310 112"
                  fill="none"
                  stroke="#c34b3c"
                  strokeWidth="5"
                />

                {/* Custom message */}
                {customText && (
                  <text
                    x="250"
                    y="285"
                    textAnchor="middle"
                    fill={colour === "#f1eee4" ? "#183b2b" : "#ffffff"}
                    fontSize={fontSize}
                    fontWeight="900"
                    fontFamily="Arial, sans-serif"
                    letterSpacing="0.5"
                    paintOrder="stroke"
                    stroke="#183b2b"
                    strokeOpacity="0.2"
                    strokeWidth="0.7"
                  >
                    {customText.slice(0, 24)}
                  </text>
                )}

                {/* Draggable stickers */}
                {placedStickers.map((sticker) => (
                  <g
                    key={sticker.id}
                    onPointerDown={(event) =>
                      handlePointerDown(event, sticker)
                    }
                    style={{ cursor: "grab" }}
                  >
                    {selectedSticker === sticker.id && (
                      <circle
                        cx={sticker.x}
                        cy={sticker.y}
                        r="24"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="2"
                        strokeDasharray="4 3"
                      />
                    )}

                    <text
                      x={sticker.x}
                      y={sticker.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="32"
                      style={{ userSelect: "none" }}
                    >
                      {sticker.emoji}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <p className="mt-4 text-center text-xs text-gray-400">
              Made with Christmas magic by MerryMade.
            </p>
          </div>

          {/* CUSTOMISATION PANEL */}

          <div className="space-y-6">
            {/* Colours */}

            <div className="rounded-3xl border border-[#e8e3d5] bg-white p-6">
              <h2 className="font-bold">01. Choose your colour</h2>
              <p className="mt-2 text-xs text-gray-400">
                Give your sweater a festive personality.
              </p>

              <div className="mt-5 grid grid-cols-4 gap-4">
                {colours.map((item) => (
                  <button
                    key={item.value}
                    onClick={() => setColour(item.value)}
                    title={item.name}
                    className={`flex flex-col items-center gap-2 ${
                      colour === item.value ? "scale-105" : ""
                    }`}
                  >
                    <span
                      className={`h-12 w-12 rounded-full border-2 ${
                        colour === item.value
                          ? "border-[#183b2b] ring-2 ring-[#183b2b] ring-offset-2"
                          : "border-gray-200"
                      }`}
                      style={{ backgroundColor: item.value }}
                    />

                    <span className="text-[10px] font-semibold text-gray-500">
                      {item.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Stickers */}

            <div className="rounded-3xl border border-[#e8e3d5] bg-white p-6">
              <h2 className="font-bold">02. Add Christmas stickers</h2>
              <p className="mt-2 text-xs text-gray-400">
                Tap a sticker to add it. Drag it around your sweater.
              </p>

              <div className="mt-5 grid grid-cols-5 gap-3">
                {stickers.map((emoji, index) => (
                  <button
                    key={`${emoji}-${index}`}
                    onClick={() => addSticker(emoji)}
                    className="flex aspect-square items-center justify-center rounded-xl bg-[#faf8f1] text-3xl transition hover:scale-110 hover:bg-[#e9eee7]"
                  >
                    {emoji}
                  </button>
                ))}
              </div>

              <button
                onClick={removeSticker}
                disabled={selectedSticker === null}
                className="mt-5 flex items-center gap-2 text-xs font-bold text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <Trash2 size={14} />
                Remove selected sticker
              </button>
            </div>

            {/* Custom text */}

            <div className="rounded-3xl border border-[#e8e3d5] bg-white p-6">
              <h2 className="font-bold">03. Add your funny text</h2>
              <p className="mt-2 text-xs text-gray-400">
                Give your sweater a hilarious message.
              </p>

              <input
                type="text"
                maxLength={24}
                value={customText}
                onChange={(event) =>
                  setCustomText(event.target.value.toUpperCase())
                }
                placeholder="e.g. SANTA'S FAVOURITE"
                className="mt-5 w-full rounded-xl border border-gray-200 bg-[#faf8f1] px-4 py-3 text-sm font-bold outline-none focus:border-[#245b3c]"
              />

              <div className="mt-4 flex items-center justify-between">
                <label className="text-xs font-semibold text-gray-500">
                  Text size
                </label>
                <span className="text-xs font-bold">
                  {fontSize}px
                </span>
              </div>

              <input
                type="range"
                min="6"
                max="18"
                value={fontSize}
                onChange={(event) =>
                  setFontSize(Number(event.target.value))
                }
                className="mt-3 w-full accent-[#245b3c]"
              />

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "DEAR SANTA, I CAN EXPLAIN",
                  "CHRISTMAS LOADING...",
                  "HO HO HO!",
                ].map((text) => (
                  <button
                    key={text}
                    onClick={() => setCustomText(text)}
                    className="rounded-full bg-[#f5f3eb] px-3 py-2 text-[10px] font-bold hover:bg-[#e9eee7]"
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>

            {/* Download */}

            <button
              onClick={downloadDesign}
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#183b2b] px-6 py-5 font-bold text-white shadow-lg transition hover:bg-[#245b3c] hover:shadow-xl"
            >
              <Download size={20} />
              Download My Sweater
            </button>

            <p className="text-center text-xs text-gray-400">
              Your design downloads as a high-resolution PNG.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e8e3d5] px-5 py-7 text-center text-xs text-gray-400">
        © 2026 MerryMade. Made for a magical Christmas.
      </footer>
    </main>
  );
}