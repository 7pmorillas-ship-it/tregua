"use client";

import { Reveal } from "@/components/reveal";
import { publicPath } from "@/lib/photos";

const VIDEOS = [
  {
    id: "uso",
    kicker: "01 · USO DIARIO",
    title: "Así se siente usarlo",
    desc: "Modo Tinta Electrónica, solo tus apps elegidas y cero ruido.",
    src: publicPath("/screens/demo-t1.mp4"),
  },
  {
    id: "bloqueo",
    kicker: "02 · BLOQUEO EN DIRECTO",
    title: "Instagram, apuestas y adultos",
    desc: "Grabado en el propio teléfono: bloqueado al instante.",
    src: publicPath("/screens/demo-bloqueo.mp4"),
  },
];

export function VideoPlaceholder() {
  return (
    <section id="video" className="shell scroll-mt-24 py-14 sm:py-20">
      <Reveal>
        <div className="overflow-hidden rounded-[26px] border border-line/10 bg-[#191817] p-6 text-[#fff8ef] sm:p-10">
          <div className="mb-8 max-w-[46ch]">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              [ VÍDEOS REALES ]
            </p>
            <h2 className="mt-2.5 text-[clamp(26px,4vw,42px)] font-medium leading-[1.02] tracking-[-0.03em]">
              Míralo funcionar. Y míralo bloquear.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {VIDEOS.map((v) => (
              <div
                key={v.id}
                className="grid items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:grid-cols-[184px_1fr]"
              >
                <div className="mx-auto w-[180px]">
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
                  <h3 className="mt-2 text-[19px] font-medium leading-tight tracking-tight">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/65">
                    {v.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
