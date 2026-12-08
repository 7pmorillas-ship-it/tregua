"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Building2, ChevronDown, GraduationCap, HeartHandshake, Users } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

const AUDIENCES = [
  {
    title: "Padres y familias",
    short: "Primer móvil sin peleas en casa.",
    body: "Cómo dar el primer móvil sin miedo, establecer acuerdos claros y acompañar sin tener que vigilar cada hora.",
    icon: Users,
    msg: "Hola enpausa, me interesa un taller de bienestar digital para padres y familias",
  },
  {
    title: "Colegios y AMPAs",
    short: "Sesiones prácticas de 10 a 16 años.",
    body: "Charlas dinámicas para familias y alumnos con demostración real de cómo funciona la economía de la atención.",
    icon: GraduationCap,
    msg: "Hola enpausa, me interesa un taller de bienestar digital para un colegio o AMPA",
  },
  {
    title: "Asociaciones y jóvenes",
    short: "Parroquias, clubes y monitores.",
    body: "Talleres cercanos y sin sermones para grupos juveniles, clubes deportivos y equipos de tiempo libre.",
    icon: HeartHandshake,
    msg: "Hola enpausa, me interesa un taller de bienestar digital para una asociación o grupo juvenil",
  },
  {
    title: "Empresas y equipos",
    short: "Foco profundo y desconexión real.",
    body: "Herramientas prácticas para reducir interrupciones, recuperar bloques de concentración y descansar de verdad.",
    icon: Building2,
    msg: "Hola enpausa, me interesa un taller de bienestar digital para nuestra empresa",
  },
];

export function Talks() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="talleres" className="shell scroll-mt-24 border-t border-line/10 py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              [ BIENESTAR DIGITAL PRESENCIAL ]
            </p>
            <h2 className="mt-3 text-[clamp(30px,4.4vw,48px)] font-medium leading-[1.02] tracking-[-0.03em] text-fg">
              Talleres{" "}
              <span className="font-serif italic font-normal text-muted">en persona.</span>
            </h2>
            <p className="mt-4 max-w-[34ch] text-[14px] leading-relaxed text-muted">
              Hablamos claro sobre atención y hábitos reales. Pulsa en tu colectivo para ver el enfoque.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="divide-y divide-line/12 border-y border-line/12">
            {AUDIENCES.map((item, idx) => {
              const Icon = item.icon;
              const isOpen = openIdx === idx;
              return (
                <div key={item.title} className="group">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-5 py-5 text-left transition-colors hover:text-accent"
                  >
                    <span className="font-mono text-[11px] text-muted/60">0{idx + 1}</span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[18px] font-medium tracking-tight text-fg transition-colors group-hover:text-accent sm:text-[20px]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[12.5px] text-muted">{item.short}</p>
                    </div>
                    <Icon size={16} className="hidden shrink-0 text-muted/50 sm:block" />
                    <ChevronDown
                      size={16}
                      className={cn(
                        "shrink-0 text-muted transition-transform duration-200",
                        isOpen && "rotate-180 text-accent",
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-9 pr-4">
                          <p className="max-w-[50ch] text-[13.5px] leading-relaxed text-muted">
                            {item.body}
                          </p>
                          <a
                            href={`https://wa.me/34600123456?text=${encodeURIComponent(item.msg)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-accent underline decoration-accent/35 underline-offset-4 hover:decoration-accent"
                          >
                            Solicitar información <ArrowUpRight size={13} />
                          </a>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
