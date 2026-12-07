"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Accessibility, BatteryCharging, Check, ChevronDown, Users, type LucideIcon } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/reveal";
import { PROFILES } from "@/lib/content";
import { publicPath } from "@/lib/photos";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  users: Users,
  accessibility: Accessibility,
  "battery-charging": BatteryCharging,
};

const PROFILE_IMAGES: Record<string, { src: string; alt: string }> = {
  familias: {
    src: "https://images.pexels.com/photos/5212658/pexels-photo-5212658.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Tres adolescentes compartiendo un teléfono al aire libre",
  },
  mayores: {
    src: publicPath("/photos/abuela-ventana.jpg"),
    alt: "Mujer mayor junto a una ventana con un teléfono en la mano",
  },
  detox: {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85",
    alt: "Persona joven conversando en una mesa sin mirar una pantalla",
  },
};

export function Profiles() {
  const [active, setActive] = useState(0);
  const [showMore, setShowMore] = useState(false);
  const profile = PROFILES[active];
  const Icon = ICONS[profile.icon] ?? Users;

  return (
    <section id="para-quien" className="relative border-t border-line/[0.06] py-20 sm:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="03"
            kicker="Para quién es"
            title={
              <>
                Tres personas.
                <br />
                <span className="text-muted">Un mismo teléfono.</span>
              </>
            }
            description="El mismo hardware, tres configuraciones. Elige por lo que necesitas proteger, no por la edad que tengas."
          />
        </Reveal>

        {/* Tabs con línea editorial */}
        <div className="mt-10">
          <div
            role="tablist"
            aria-label="Perfiles de usuario"
            className="no-scrollbar -mx-5 flex gap-8 overflow-x-auto border-b border-line/12 px-5 sm:mx-0 sm:px-0"
          >
            {PROFILES.map((p, i) => (
              <button
                key={p.id}
                role="tab"
                aria-selected={i === active}
                onClick={() => {
                  setActive(i);
                  setShowMore(false);
                }}
                className={cn(
                  "relative shrink-0 pb-3.5 text-left transition-colors",
                  i === active ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                <span className="flex items-baseline gap-2">
                  <span className="font-mono text-[9.5px] tracking-[0.14em] opacity-55">
                    0{i + 1}
                  </span>
                  <span className="text-[14px] font-medium">{p.title}</span>
                </span>
                {i === active ? (
                  <motion.span
                    layoutId="profile-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                ) : null}
              </button>
            ))}
          </div>

          <div className="mt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={profile.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
                  <div>
                    <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                      <Icon size={14} strokeWidth={1.7} />
                      <span>{profile.kicker}</span>
                    </div>

                    <h3 className="mt-3 text-[26px] font-medium leading-[1.12] tracking-[-0.025em] text-fg sm:text-[32px]">
                      {profile.subtitle}
                    </h3>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setShowMore((prev) => !prev)}
                        aria-expanded={showMore}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line/20 px-4 py-2 font-mono text-[10px] tracking-[0.08em] text-fg/85 transition-colors hover:border-fg hover:text-fg"
                      >
                        {showMore ? "Ocultar detalles" : "Ver en la práctica"}
                        <ChevronDown
                          size={12}
                          className={cn("transition-transform duration-200", showMore && "rotate-180")}
                        />
                      </button>
                      <a
                        href="#comprar"
                        className="inline-flex items-center font-mono text-[10.5px] uppercase tracking-[0.12em] text-accent underline decoration-accent/35 underline-offset-4 transition-colors hover:decoration-accent"
                      >
                        Ver plan recomendado →
                      </a>
                    </div>

                    <AnimatePresence initial={false}>
                      {showMore ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-6 border-t border-line/12 pt-5">
                            <p className="text-[14px] leading-relaxed text-muted">{profile.body}</p>
                            <ul className="mt-4 space-y-2.5">
                              {profile.bullets.map((bullet) => (
                                <li key={bullet} className="flex gap-2.5 text-[13px] leading-relaxed text-fg/85">
                                  <Check size={14} className="mt-0.5 shrink-0 text-signal" />
                                  {bullet}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>

                  <div>
                    {PROFILE_IMAGES[profile.id] ? (
                      <figure className="overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={PROFILE_IMAGES[profile.id].src}
                          alt={PROFILE_IMAGES[profile.id].alt}
                          loading="lazy"
                          className="aspect-[16/10] w-full rounded-sm object-cover grayscale-[10%] contrast-[1.03]"
                        />
                      </figure>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
