"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  ChevronDown,
  CreditCard,
  Loader2,
  Lock,
  Package,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import { Reveal, SectionHeading } from "@/components/reveal";
import { INCLUDED_IN_BOX, MODES, type ModeId } from "@/lib/content";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "demo" | "error";

export function Configurator() {
  const [mode, setMode] = useState<ModeId>("blindado_mensual");
  const [detailId, setDetailId] = useState<ModeId | null>(null);
  const [showBox, setShowBox] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const selected = MODES.find((m) => m.id === mode) ?? MODES[0];
  const detailMode = detailId ? MODES.find((m) => m.id === detailId) ?? null : null;
  const isSoftwareOnly = mode === "solo_software";
  const shippingCost = isSoftwareOnly ? 0 : 4.9;
  const totalFormatted = (selected.price + shippingCost).toFixed(2).replace(".", ",");

  async function checkout() {
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode }),
      });
      // En la demo estática (GitHub Pages) no existe /api/checkout.
      if (res.status === 404) {
        setStatus("demo");
        setMessage("Esta demo pública no procesa pedidos reales.");
        return;
      }
      const data = (await res.json()) as { url?: string; demo?: boolean; error?: string };
      if (res.ok && data.url) {
        window.location.assign(data.url);
        return;
      }
      if (res.ok && data.demo) {
        setStatus("demo");
        setMessage(
          "Checkout en modo demo: define STRIPE_SECRET_KEY en .env.local para redirigir a Stripe.",
        );
        return;
      }
      throw new Error(data.error ?? "No se pudo iniciar el pago.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Error inesperado.");
    }
  }

  return (
    <section id="comprar" className="relative border-t border-line/[0.06] py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,77,0,0.07),transparent_65%)] blur-2xl"
      />
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="05"
            kicker="Comprar"
            title={
              <>
                Elige tu nivel de{" "}
                <span className="font-serif italic font-normal text-accent">pausa</span>.
              </>
            }
            description="Elige el T1 físico o blinda tu propio Android. Pulsa «Detalles +» en cualquier opción para ver todo lo que incluye."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_380px] lg:items-start lg:gap-12">
          {/* Selector estilo Apple / editorial */}
          <Reveal>
            <div
              role="radiogroup"
              aria-label="Modo de configuración"
              className="divide-y divide-line/12 border-y border-line/12"
            >
              {MODES.map((m) => {
                const active = m.id === mode;
                return (
                  <div
                    key={m.id}
                    role="radio"
                    tabIndex={0}
                    aria-checked={active}
                    onClick={() => {
                      setMode(m.id);
                      setStatus("idle");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setMode(m.id);
                        setStatus("idle");
                      }
                    }}
                    className={cn(
                      "group relative flex cursor-pointer items-center justify-between gap-4 py-6 pl-4 pr-3 transition-colors duration-200 sm:pl-5",
                      active ? "bg-accent/[0.045]" : "hover:bg-line/[0.025]",
                    )}
                  >
                    {/* Indicador lateral activo */}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute bottom-3 left-0 top-3 w-[3px] rounded-full transition-opacity duration-200",
                        active ? "bg-accent opacity-100" : "opacity-0",
                      )}
                    />

                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-accent">
                          {m.tag}
                        </span>
                      </div>
                      <div className="mt-1 text-[18px] font-medium tracking-tight text-fg sm:text-[20px]">
                        {m.name}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDetailId(m.id);
                        }}
                        className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted underline decoration-line/25 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        Ver detalles +
                      </button>
                    </div>

                    <div className="shrink-0 text-right">
                      <div className="font-mono text-[24px] tracking-tight text-fg sm:text-[28px]">
                        {String(m.price).replace(".", ",")} €
                      </div>
                      <div className="font-mono text-[10.5px] text-muted">{m.priceSuffix}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[10px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Truck size={11} /> Envío +4,90 € (3–4 sem.)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={11} /> 2 años garantía · 30 días devolución
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check size={11} /> Mensuales: mín. 1 año
              </span>
            </p>
          </Reveal>

          {/* Dock de resumen oscuro de alto contraste */}
          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-2xl bg-[#141413] text-[#F6F4EE] shadow-[0_30px_80px_-35px_rgba(0,0,0,0.45)] lg:sticky lg:top-28">
              <div className="border-b border-white/10 px-6 py-3.5">
                <span className="font-mono text-[9.5px] tracking-[0.18em] text-white/50">
                  TU SELECCIÓN
                </span>
              </div>

              <div className="px-6 py-6">
                <div className="flex items-center gap-4">
                  <div className="relative h-[68px] w-[42px] shrink-0 rounded-[7px] border border-white/15 bg-[#09090a] p-1">
                    <div className="h-[32px] rounded-[2px] bg-[#18181b] ring-1 ring-white/5" />
                    <div className="mt-1 grid grid-cols-3 gap-[2px]">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <span key={i} className="h-[5px] rounded-[1px] bg-white/15" />
                      ))}
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14.5px] font-medium text-white">
                      {isSoftwareOnly ? "Protección enpausa · Tu Android" : "enpausa T1 · Negro mate"}
                    </div>
                    <div className="mt-0.5 font-mono text-[9.5px] tracking-[0.1em] text-white/55">
                      {selected.name.toUpperCase()}
                    </div>
                    <div className="mt-1 font-mono text-[9.5px] text-cta">
                      {selected.priceSuffix}
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-[12.5px]">
                  <div className="flex justify-between text-white/60">
                    <span>{isSoftwareOnly ? "Activación digital" : "Envío península (3–4 sem.)"}</span>
                    <span className={isSoftwareOnly ? "text-emerald-400" : "text-white/85"}>
                      {isSoftwareOnly ? "0 € · Hoy" : "+4,90 €"}
                    </span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>IVA incluido</span>
                    <span>21 %</span>
                  </div>
                  <div className="flex items-baseline justify-between pt-3 text-white">
                    <span className="text-[13px] text-white/80">
                      {isSoftwareOnly ? "Primera cuota" : "Total hoy"}
                    </span>
                    <span className="font-mono text-[24px] tracking-tight">{totalFormatted} €</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={checkout}
                  disabled={status === "loading"}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-cta px-6 py-3.5 text-[13.5px] font-semibold text-[#12110D] transition-all duration-300 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Conectando con Stripe…
                    </>
                  ) : (
                    <>
                      <CreditCard size={16} /> Pagar con Stripe
                    </>
                  )}
                </button>

                <p className="mt-3 flex items-center justify-center gap-1.5 font-mono text-[8.5px] tracking-[0.08em] text-white/45">
                  <Lock size={9} /> PAGO SEGURO · TARJETA, BIZUM Y APPLE PAY
                </p>

                {status === "demo" ? (
                  <div className="mt-4 rounded-lg border border-cta/35 bg-cta/10 px-3 py-2.5">
                    <div className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-cta">
                      <AlertCircle size={11} /> MODO DEMO
                    </div>
                    <p className="mt-1 text-[10.5px] leading-relaxed text-white/70">{message}</p>
                  </div>
                ) : null}

                {status === "error" ? (
                  <div className="mt-4 rounded-lg border border-red-500/35 bg-red-500/10 px-3 py-2.5">
                    <div className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-red-400">
                      <AlertCircle size={11} /> ERROR
                    </div>
                    <p className="mt-1 text-[10.5px] leading-relaxed text-white/70">{message}</p>
                  </div>
                ) : null}
              </div>

              {!isSoftwareOnly ? (
                <div className="border-t border-white/10 bg-white/[0.03] px-6 py-3.5">
                  <button
                    type="button"
                    onClick={() => setShowBox((prev) => !prev)}
                    aria-expanded={showBox}
                    className="flex w-full items-center justify-between font-mono text-[9.5px] tracking-[0.12em] text-white/60 transition-colors hover:text-white"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Package size={11} /> QUÉ VIENE EN LA CAJA
                    </span>
                    <ChevronDown
                      size={13}
                      className={cn("transition-transform duration-200", showBox && "rotate-180")}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {showBox ? (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-2.5 space-y-1.5 overflow-hidden"
                      >
                        {INCLUDED_IN_BOX.map((item) => (
                          <li key={item} className="flex gap-2 text-[11px] text-white/65">
                            <Check size={11} className="mt-0.5 shrink-0 text-emerald-400" />
                            {item}
                          </li>
                        ))}
                      </motion.ul>
                    ) : null}
                  </AnimatePresence>
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Modal de detalles del plan */}
      <AnimatePresence>
        {detailMode ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={detailMode.name}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-2xl border border-line/15 bg-card p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="mono-label text-accent">{detailMode.tag}</div>
                  <h3 className="mt-1 text-[20px] font-medium tracking-tight text-fg">
                    {detailMode.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailId(null)}
                  aria-label="Cerrar detalles"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-line/15 text-muted transition-colors hover:border-line/30 hover:text-fg"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-mono text-[28px] tracking-tight text-fg">
                  {String(detailMode.price).replace(".", ",")} €
                </span>
                <span className="font-mono text-[11.5px] text-accent">{detailMode.priceSuffix}</span>
              </div>

              <p className="mt-3 text-[13px] leading-relaxed text-fg/80">{detailMode.pitch}</p>
              <p className="mt-2 rounded-xl border border-line/[0.08] bg-line/[0.03] px-3.5 py-2.5 text-[11.5px] leading-snug text-muted">
                {detailMode.license}
              </p>

              <ul className="mt-4 space-y-2">
                {detailMode.includes.map((inc) => (
                  <li key={inc} className="flex gap-2.5 text-[12.5px] leading-snug text-fg/85">
                    <Check size={14} className="mt-0.5 shrink-0 text-signal" />
                    {inc}
                  </li>
                ))}
              </ul>

              <div className="mt-4 border-t border-line/[0.08] pt-3.5">
                <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                  {detailMode.excludes.map((exc) => (
                    <span
                      key={exc}
                      className="inline-flex items-center gap-1 font-mono text-[9.5px] text-muted/70"
                    >
                      <X size={10} className="text-accent/70" />
                      {exc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMode(detailMode.id);
                    setStatus("idle");
                    setDetailId(null);
                  }}
                  className="btn-primary flex-1 justify-center"
                >
                  Elegir este plan
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
