"use client";

import { Reveal } from "@/components/reveal";
import { publicPath } from "@/lib/photos";

const VIDEOS = [
  {
    id: "uso",
    kicker: "01 · USO DIARIO REAL",
    title: "Así se siente usarlo",
    desc: "Inicio minimalista en modo Tinta Electrónica solo con tus apps elegidas, índice A–Z con efecto ola y ajustes limpios.",
    src: publicPath("/screens/demo-t1.mp4"),
    badges: ["Android 14", "Tinta Electrónica", "Solo tus apps"],
  },
  {
    id: "bloqueo",
    kicker: "02 · PRUEBA REAL DE BLOQUEO",
    title: "Escribimos instagram.com, bet365.es y xxx",
    desc: "Grabado en directo escribiendo en la barra de Chrome: tanto redes sociales como apuestas o búsquedas adultas quedan bloqueadas al instante.",
    src: publicPath("/screens/demo-bloqueo.mp4"),
    badges: ["Instagram bloqueado", "Bet365 bloqueado", "Filtro 1.052 palabras"],
  },
];

export function VideoPlaceholder() {
  return (
    <section id="video" className="shell scroll-mt-24 py-16 sm:py-24">
      <Reveal>
        <div className="overflow-hidden rounded-[26px] border border-line/10 bg-[#191817] p-6 text-[#fff8ef] sm:p-10 lg:p-12">
          <div className="mb-10 max-w-[54ch]">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              [ VÍDEOS REALES GRABADOS DEL DISPOSITIVO ]
            </p>
            <h2 className="mt-3 text-[clamp(28px,4.2vw,46px)] font-medium leading-[1] tracking-[-0.03em]">
              Míralo funcionar. Y míralo bloquear.
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-white/65">
              Dos grabaciones reales sacadas directamente de la pantalla del T1: el día a día
              sin distracciones y el intento real de entrar en Instagram, apuestas y búsquedas explícitas.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {VIDEOS.map((v) => (
              <div
                key={v.id}
                className="grid items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:grid-cols-[190px_1fr]"
              >
                <div className="mx-auto w-[184px]">
                  <div className="rounded-[22px] border-[4px] border-[#2d3139] bg-[#0e1014] p-1.5 shadow-2xl">
                    <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-white/15" />
                    <div className="overflow-hidden rounded-[13px] bg-[#F4F2EA]">
                      <video
                        src={v.src}
                        poster={publicPath("/screens/home-eink.png")}
                        autoPlay
                        muted
                        loop
                        playsInline
                        controls
                        className="block h-auto w-full"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-accent">
                    {v.kicker}
                  </p>
                  <h3 className="mt-2 text-[20px] font-medium leading-tight tracking-tight">
                    {v.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-white/65">
                    {v.desc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {v.badges.map((b) => (
                      <span
                        key={b}
                        className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[9.5px] text-white/80"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
