"use client";

import { useState, type MouseEvent } from "react";
import { publicPath } from "@/lib/photos";
import { cn } from "@/lib/utils";

type DisplayFilter = "eink_color" | "eink_bw" | "normal";

const SCREENS = [
  { id: "home", label: "Inicio", src: publicPath("/screens/home-eink.png") },
  { id: "az", label: "Apps A–Z", src: publicPath("/screens/apps-az.png") },
  { id: "settings", label: "Ajustes", src: publicPath("/screens/settings.png") },
  { id: "voice", label: "Nota de voz", src: publicPath("/screens/voice-request.png") },
];

const T9_KEYS = [
  { main: "1", sub: "∞" },
  { main: "2", sub: "ABC" },
  { main: "3", sub: "DEF" },
  { main: "4", sub: "GHI" },
  { main: "5", sub: "JKL" },
  { main: "6", sub: "MNO" },
  { main: "7", sub: "PQRS" },
  { main: "8", sub: "TUV" },
  { main: "9", sub: "WXYZ" },
  { main: "*", sub: "+" },
  { main: "0", sub: "␣" },
  { main: "#", sub: "⏻" },
];

export function Phone3DShowcase({
  initialScreen = 0,
  showControls = true,
  className,
}: {
  initialScreen?: number;
  showControls?: boolean;
  className?: string;
}) {
  const [screenIdx, setScreenIdx] = useState(initialScreen);
  const [displayMode, setDisplayMode] = useState<DisplayFilter>("eink_color");
  const [tilt, setTilt] = useState({ rx: 4, ry: -8 });
  const [pressedKey, setPressedKey] = useState<string | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 12).toFixed(2)),
      ry: Number((x * 16).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 4, ry: -8 });
  };

  const triggerKey = (k: string) => {
    setPressedKey(k);
    setTimeout(() => setPressedKey(null), 160);
    if (k === "1" || k === "home") setScreenIdx(0);
    else if (k === "2" || k === "0") setScreenIdx(1);
    else if (k === "3" || k === "menu") setScreenIdx(2);
    else if (k === "4") setScreenIdx(3);
    else if (k === "next") setScreenIdx((prev) => (prev + 1) % SCREENS.length);
  };

  const screenFilterClass =
    displayMode === "eink_bw"
      ? "grayscale contrast-[1.06] sepia-[0.06]"
      : displayMode === "eink_color"
        ? "saturate-[0.72] sepia-[0.09] contrast-[0.98]"
        : "";

  return (
    <div className={cn("flex flex-col items-center", className)}>
      {/* 3D Perspective Stage */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative py-4 select-none"
        style={{ perspective: "1100px" }}
      >
        {/* Ambient soft studio glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 bottom-1 h-10 rounded-full bg-black/20 blur-2xl"
        />

        {/* Matte-Black 3D Candybar Phone Body */}
        <div
          className="relative mx-auto w-[238px] sm:w-[252px] rounded-[28px] p-[9px] transition-transform duration-300 ease-out"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transformStyle: "preserve-3d",
            background:
              "linear-gradient(145deg, #2b3038 0%, #171a1f 45%, #101216 100%)",
            boxShadow:
              "14px 24px 44px -10px rgba(15,18,24,0.42), -1px -1px 0 rgba(255,255,255,0.12) inset, 1px 1px 0 rgba(0,0,0,0.6) inset",
          }}
        >
          {/* Subtle right metallic thickness illusion */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[3px] top-6 bottom-6 w-[3px] rounded-r-full bg-gradient-to-b from-[#3d4450] via-[#23272e] to-[#121418]"
          />

          {/* Top earpiece + front sensor */}
          <div className="mb-2 flex items-center justify-center gap-2 pt-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#090b0e] ring-1 ring-white/10" />
            <span className="h-[3px] w-10 rounded-full bg-[#0c0e12] ring-1 ring-white/10" />
          </div>

          {/* 2.8" Real Screen Bezel */}
          <div className="overflow-hidden rounded-[12px] bg-[#0a0c0f] p-[3px] ring-1 ring-white/10">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[9px] bg-[#F4F2EA]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SCREENS[screenIdx].src}
                alt={SCREENS[screenIdx].label}
                className={cn(
                  "h-full w-full object-cover object-top transition-all duration-300",
                  screenFilterClass,
                )}
              />
              {/* Subtle glass sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08]"
              />
            </div>
          </div>

          {/* Navigation Soft Keys + D-Pad */}
          <div className="mt-2.5 grid grid-cols-3 items-center gap-1.5 px-1">
            <button
              type="button"
              onClick={() => triggerKey("menu")}
              title="Ajustes"
              className="flex h-7 items-center justify-center rounded-lg bg-[#20242b] font-mono text-[8px] tracking-wider text-white/70 shadow-inner ring-1 ring-white/[0.06] transition hover:bg-[#2a303a] active:scale-95"
            >
              ───
            </button>

            <button
              type="button"
              onClick={() => triggerKey("next")}
              title="Cambiar pantalla"
              className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-[#2a2f38] to-[#171a20] ring-1 ring-white/15 shadow-md transition hover:ring-accent/60 active:scale-95"
            >
              <span className="h-4 w-4 rounded-full bg-[#12151a] ring-1 ring-white/10" />
            </button>

            <button
              type="button"
              onClick={() => triggerKey("home")}
              title="Inicio"
              className="flex h-7 items-center justify-center rounded-lg bg-[#20242b] font-mono text-[8px] tracking-wider text-rose-400/80 shadow-inner ring-1 ring-white/[0.06] transition hover:bg-[#2a303a] active:scale-95"
            >
              ✕
            </button>
          </div>

          {/* Physical T9 Matte Keypad */}
          <div className="mt-2 grid grid-cols-3 gap-1.5 px-1 pb-1.5">
            {T9_KEYS.map((k) => {
              const isPressed = pressedKey === k.main;
              return (
                <button
                  key={k.main}
                  type="button"
                  onClick={() => triggerKey(k.main)}
                  className={cn(
                    "group flex h-[28px] items-center justify-center gap-1 rounded-[7px] bg-gradient-to-b from-[#23272f] to-[#181b21] px-1 ring-1 ring-white/[0.07] transition-all hover:from-[#2c313b] hover:ring-white/15",
                    isPressed && "scale-95 ring-accent/70",
                  )}
                >
                  <span className="font-mono text-[11px] font-medium text-white/90 group-hover:text-white">
                    {k.main}
                  </span>
                  <span className="font-mono text-[6.5px] tracking-wider text-white/40">
                    {k.sub}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Subtle bottom USB-C indicator */}
          <div className="mx-auto mt-1 h-[2px] w-7 rounded-full bg-white/10" />
        </div>
      </div>

      {/* Calm interactive controls below the 3D phone */}
      {showControls ? (
        <div className="mt-3 flex flex-col items-center gap-2.5">
          <div className="inline-flex items-center gap-1 rounded-full border border-line/15 bg-surface p-1">
            {(
              [
                ["eink_color", "Tinta Color"],
                ["eink_bw", "Tinta B&N"],
                ["normal", "Normal"],
              ] as const
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setDisplayMode(mode)}
                className={cn(
                  "rounded-full px-2.5 py-1 font-mono text-[9.5px] transition-colors",
                  displayMode === mode
                    ? "bg-fg text-bg"
                    : "text-muted hover:text-fg",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="font-mono text-[9px] tracking-[0.06em] text-muted/80">
            PRUEBA EL MODO TINTA O PULSA LAS TECLAS 1–4 · CAPTURAS REALES
          </p>
        </div>
      ) : null}
    </div>
  );
}
