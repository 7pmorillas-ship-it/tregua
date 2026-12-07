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
    msg: "Hola TREGUA, me interesa un taller de bienestar digital para padres y familias",
  },
  {
    title: "Colegios y AMPAs",
    short: "Sesiones prácticas de 10 a 16 años.",
    body: "Charlas dinámicas para familias y alumnos con demostración real de cómo funciona la economía de la atención.",
    icon: GraduationCap,
    msg: "Hola TREGUA, me interesa un taller de bienestar digital para un colegio o AMPA",
  },
  {
    title: "Asociaciones y jóvenes",
    short: "Parroquias, clubes y monitores.",
    body: "Talleres cercanos y sin sermones para grupos juveniles, clubes deportivos y equipos de tiempo libre.",
    icon: HeartHandshake,
    msg: "Hola TREGUA, me interesa un taller de bienestar digital para una asociación o grupo juvenil",
  },
  {
    title: "Empresas y equipos",
    short: "Foco profundo y desconexión real.",
    body: "Herramientas prácticas para reducir interrupciones, recuperar bloques de concentración y descansar de verdad.",
    icon: Building2,
    msg: "Hola TREGUA, me interesa un taller de bienestar digital para nuestra empresa",
  },
];

export function Talks() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="talleres" className="shell scroll-mt-24 border-t border-line/[0.06] py-16 sm:py-24">
      <Reveal>
        <div className="max-w-[52ch]">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            [ BIENESTAR DIGITAL PRESENCIAL ]
          </p>
          <h2 className="mt-3 text-[clamp(28px,4.2vw,46px)] font-medium leading-[1] tracking-[-0.03em] text-fg">
            Talleres de bienestar digital.
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
            Vamos en persona a hablar claro sobre atención y hábitos reales. Pulsa en tu grupo para ver más.
          </p>
        </div>
      </Reveal>

      <div className="mt-9 grid gap-3 sm:grid-cols-2">
        {AUDIENCES.map((item, idx) => {
          const Icon = item.icon;
          const isOpen = openIdx === idx;
          return (
            <Reveal key={item.title} delay={0.04 * idx}>
              <div
                className={cn(
                  "rounded-2xl border bg-card transition-colors duration-200",
                  isOpen ? "border-accent/45" : "border-line/10 hover:border-line/20",
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-3.5 p-5 text-left"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[16px] font-medium text-fg">{item.title}</h3>
                    <p className="mt-0.5 text-[12px] text-muted">{item.short}</p>
                  </div>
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
                      <div className="border-t border-line/[0.07] px-5 pb-5 pt-3.5">
                        <p className="text-[13px] leading-relaxed text-muted">{item.body}</p>
                        <a
                          href={`https://wa.me/34600123456?text=${encodeURIComponent(item.msg)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 font-mono text-[10.5px] text-accent transition-colors hover:bg-accent hover:text-[#0A0A0B]"
                        >
                          Solicitar información <ArrowUpRight size={13} />
                        </a>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
