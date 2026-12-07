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
    <section
      id="video"
      className="relative scroll-mt-24 bg-[#121211] py-20 text-[#F6F4EE] sm:py-28"
    >
      <div className="shell">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cta">
                [ VÍDEOS REALES ]
              </p>
              <h2 className="mt-3 text-[clamp(30px,4.5vw,50px)] font-medium leading-[1] tracking-[-0.03em]">
                Míralo funcionar.{" "}
                <span className="font-serif italic font-normal text-white/60">
                  Y míralo bloquear.
                </span>
              </h2>
            </div>
            <p className="max-w-[30ch] text-[13px] leading-relaxed text-white/50">
              Grabaciones directas del teléfono real, sin edición ni trucos.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-12">
          {VIDEOS.map((v, idx) => (
            <Reveal key={v.id} delay={idx * 0.08}>
              <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:gap-8 sm:text-left">
                <div className="w-[186px] shrink-0">
                  <div className="rounded-[24px] border-[4px] border-white/15 bg-[#09090a] p-1.5 shadow-[0_30px_80px_-25px_rgba(0,0,0,0.95)]">
                    <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-white/15" />
                    <div className="overflow-hidden rounded-[15px] bg-[#F4F2EA]">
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

                <div className="mt-6 sm:mt-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cta">
                    {v.kicker}
                  </p>
                  <h3 className="mt-2.5 text-[22px] font-medium leading-tight tracking-tight text-white">
                    {v.title}
                  </h3>
                  <p className="mt-2.5 max-w-[30ch] text-[13.5px] leading-relaxed text-white/55">
                    {v.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
