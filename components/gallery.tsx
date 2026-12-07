"use client";

import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { publicPath } from "@/lib/photos";
import { cn } from "@/lib/utils";

const REAL_SCREENS = [
  {
    id: "home",
    tab: "Inicio E-Ink",
    title: "Launcher minimalista estilo Niagara",
    caption:
      "Solo la hora, tu batería y tus 7 apps esenciales con atajos numéricos 1–7. Modo Tinta Electrónica cálido de serie para descansar la vista.",
    src: publicPath("/screens/home-eink.png"),
  },
  {
    id: "az",
    tab: "Índice A–Z",
    title: "Todas tus apps en un toque",
    caption:
      "Desliza el dedo por el abecedario lateral con efecto ola y vibración háptica. Sin carpetas caóticas, sin anuncios ni recomendaciones.",
    src: publicPath("/screens/apps-az.png"),
  },
  {
    id: "settings",
    tab: "Ajustes",
    title: "Tinta electrónica y teclado a tu gusto",
    caption:
      "Alterna entre Tinta Electrónica Color, Blanco y Negro o Normal; elige escribir con teclado físico T9, táctil en pantalla o dictado por voz.",
    src: publicPath("/screens/settings.png"),
  },
  {
    id: "voice",
    tab: "Pedir app por voz",
    title: "Pide una app útil con una nota de voz",
    caption:
      "¿Necesitas tu banco, Renfe o el parking? Graba un audio de 10 segundos desde Ajustes y te la instalamos a distancia en silencio por Wi-Fi.",
    src: publicPath("/screens/voice-request.png"),
  },
];

export function Gallery() {
  const [active, setActive] = useState(0);
  const current = REAL_SCREENS[active];

  return (
    <section id="galeria" className="shell scroll-mt-28 py-16 sm:py-24">
      <div className="grid gap-x-12 gap-y-12 md:grid-cols-12 md:items-center">
        <Reveal className="md:col-span-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            Capturas reales del dispositivo
          </p>
          <h2 className="mt-3 max-w-[16ch] text-[clamp(30px,4.6vw,50px)] font-medium leading-[0.98] tracking-[-0.03em] text-fg">
            Míralo por dentro
          </h2>
          <p className="mt-5 max-w-[40ch] text-[14.5px] leading-relaxed text-muted">
            2,8 pulgadas, 118 gramos, Android 14 blindado en 3 capas y un teclado
            físico T9 retroiluminado. Así se ve realmente su pantalla en el día a día.
          </p>

          {/* Selector interactivo de pantallas */}
          <div className="mt-8 flex flex-wrap gap-2">
            {REAL_SCREENS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(idx)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors",
                  idx === active
                    ? "border-accent bg-accent text-white"
                    : "border-line/15 bg-surface text-muted hover:border-line/30 hover:text-fg",
                )}
              >
                0{idx + 1} · {item.tab}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-line/10 bg-surface p-5">
            <h3 className="text-[15px] font-semibold text-fg">{current.title}</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
              {current.caption}
            </p>
          </div>

          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-[12.5px] text-fg/80">
            <li>· Bloqueo DNS &gt;3M webs</li>
            <li>· Filtro de 1.052 palabras</li>
            <li>· USB fotos sí, ADB no</li>
            <li>· Batería extraíble 1.800 mAh</li>
          </ul>
        </Reveal>

        {/* Visor enmarcado tipo dispositivo real */}
        <Reveal className="md:col-span-6" delay={0.08}>
          <div className="mx-auto max-w-[320px]">
            <div className="rounded-[28px] border-[6px] border-[#1f242b] bg-[#14171c] p-2 shadow-2xl">
              <div className="mx-auto mb-2 h-1 w-12 rounded-full bg-white/15" />
              <div className="overflow-hidden rounded-[18px] bg-[#F4F2EA]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.src}
                  alt={current.title}
                  className="block w-full h-auto"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-center gap-1.5 pb-0.5">
                {REAL_SCREENS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={s.tab}
                    onClick={() => setActive(idx)}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      idx === active ? "w-5 bg-accent" : "w-1.5 bg-white/25",
                    )}
                  />
                ))}
              </div>
            </div>
            <p className="mt-3 text-center font-mono text-[10px] tracking-[0.06em] text-muted">
              CAPTURA REAL · 480 × 640 PX · ANDROID 14
            </p>
          </div>
        </Reveal>
      </div>

      {/* Tira visual con las 4 pantallas reales visibles a la vez */}
      <Reveal delay={0.12}>
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {REAL_SCREENS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(idx)}
              className={cn(
                "group overflow-hidden rounded-2xl border p-2.5 text-left transition-all",
                idx === active
                  ? "border-accent bg-accent/[0.04]"
                  : "border-line/10 bg-surface hover:border-line/25",
              )}
            >
              <div className="overflow-hidden rounded-xl border border-line/10 bg-[#F4F2EA]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.src}
                  alt={s.title}
                  loading="lazy"
                  className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-accent">
                0{idx + 1} · {s.tab}
              </p>
              <p className="mt-0.5 text-[12px] font-medium text-fg">{s.title}</p>
            </button>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
