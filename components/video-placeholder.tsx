"use client";

import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { publicPath } from "@/lib/photos";
import { cn } from "@/lib/utils";

const VIDEOS = [
  {
    id: "uso",
    tab: "01 · Uso diario",
    title: "Así se siente usarlo.",
    desc: "Grabación real del T1: inicio minimalista en modo Tinta Electrónica solo con las apps que tú nos pidas, índice alfabético A–Z con efecto ola y ajustes limpios para pedir nuevas apps por nota de voz.",
    src: publicPath("/screens/demo-t1.mp4"),
    badges: ["Android 14 · 60 fps", "Modo Tinta Electrónica", "Solo tus apps"],
  },
  {
    id: "bloqueo",
    tab: "02 · Prueba de bloqueo real",
    title: "Intentamos entrar en Instagram y apuestas.",
    desc: "Grabación en directo desde el móvil real: al intentar abrir Instagram, casas de apuestas (Bet365) o búsquedas explícitas en Chrome, el bloqueo de 3 capas (DNS >3M + Chrome + filtro en tiempo real) lo frena al instante.",
    src: publicPath("/screens/demo-bloqueo.mp4"),
    badges: ["Instagram bloqueado", "Apuestas bloqueadas", "Filtro en tiempo real"],
  },
];

export function VideoPlaceholder() {
  const [active, setActive] = useState(0);
  const current = VIDEOS[active];

  return (
    <section id="video" className="shell scroll-mt-24 py-16 sm:py-24">
      <Reveal>
        <div className="overflow-hidden rounded-[26px] border border-line/10 bg-[#191817] text-[#fff8ef]">
          <div className="grid min-h-[400px] items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.08fr_0.72fr] lg:p-14">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                [ VÍDEOS REALES GRABADOS DEL DISPOSITIVO ]
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {VIDEOS.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors",
                      idx === active
                        ? "border-accent bg-accent text-white"
                        : "border-white/15 bg-white/[0.04] text-white/70 hover:border-white/30 hover:text-white",
                    )}
                  >
                    {v.tab}
                  </button>
                ))}
              </div>

              <h2 className="mt-5 max-w-[16ch] text-[clamp(28px,4.4vw,48px)] font-medium leading-[0.98] tracking-[-0.04em]">
                {current.title}
              </h2>
              <p className="mt-4 max-w-[44ch] text-[14.5px] leading-relaxed text-white/70">
                {current.desc}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {current.badges.map((b) => (
                  <span
                    key={b}
                    className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[10px] text-white/80"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>

            <div className="mx-auto w-[224px] sm:w-[244px]">
              <div className="rounded-[26px] border-[5px] border-[#2d3139] bg-[#0e1014] p-2 shadow-2xl">
                <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-white/15" />
                <div className="overflow-hidden rounded-[16px] bg-[#F4F2EA]">
                  <video
                    key={current.src}
                    src={current.src}
                    poster={publicPath("/screens/home-eink.png")}
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    className="block w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
