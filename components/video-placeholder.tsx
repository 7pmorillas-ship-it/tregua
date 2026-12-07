"use client";

import { Reveal } from "@/components/reveal";
import { publicPath } from "@/lib/photos";

export function VideoPlaceholder() {
  return (
    <section id="video" className="shell scroll-mt-24 py-16 sm:py-24">
      <Reveal>
        <div className="overflow-hidden rounded-[26px] border border-line/10 bg-[#191817] text-[#fff8ef]">
          <div className="grid min-h-[380px] items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.05fr_0.75fr] lg:p-14">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                [ VÍDEO REAL DEL DISPOSITIVO ]
              </p>
              <h2 className="mt-4 max-w-[15ch] text-[clamp(30px,4.6vw,52px)] font-medium leading-[0.98] tracking-[-0.04em]">
                Así se siente usarlo.
              </h2>
              <p className="mt-5 max-w-[42ch] text-[14.5px] leading-relaxed text-white/70">
                Grabación real de la pantalla del T1 en funcionamiento: inicio minimalista
                en modo Tinta Electrónica, índice alfabético A–Z con efecto ola y menú
                de ajustes limpio sin distracciones.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[10px] text-white/80">
                  Android 14 · 60 fps
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[10px] text-white/80">
                  Modo Tinta Electrónica
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[10px] text-white/80">
                  Cero publicidad
                </span>
              </div>
            </div>

            <div className="mx-auto w-[224px] sm:w-[244px]">
              <div className="rounded-[26px] border-[5px] border-[#2d3139] bg-[#0e1014] p-2 shadow-2xl">
                <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-white/15" />
                <div className="overflow-hidden rounded-[16px] bg-[#F4F2EA]">
                  <video
                    src={publicPath("/screens/demo-t1.mp4")}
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
