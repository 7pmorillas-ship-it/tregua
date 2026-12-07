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
                Elige tu nivel de <span className="text-accent">tregua</span>.
              </>
            }
            description="Elige el T1 físico o blinda cualquier Android que ya tengas. Pulsa «Ver qué incluye» en cada plan para ver todos los detalles."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_390px] lg:items-start lg:gap-6">
          {/* Modos */}
          <Reveal>
            <div role="radiogroup" aria-label="Modo de configuración" className="grid gap-3 sm:grid-cols-2">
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
                      "relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300",
                      active
                        ? "border-accent/60 bg-accent/[0.05] shadow-[0_0_60px_-30px_rgba(255,77,0,0.8)]"
                        : "border-line/[0.08] bg-card hover:border-line/20",
                    )}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="mono-label">{m.tag}</div>
                          <div className="mt-1 text-[16px] font-medium tracking-tight">{m.name}</div>
                        </div>
                        <span
                          className={cn(
                            "mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                            active ? "border-accent bg-accent" : "border-line/25",
                          )}
                        >
                          {active ? <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0B]" /> : null}
                        </span>
                      </div>

                      <div className="mt-4 flex items-baseline gap-2">
                        <span className="font-mono text-[26px] tracking-tight text-fg">
                          {String(m.price).replace(".", ",")} €
                        </span>
                        <span className="font-mono text-[11px] text-accent">{m.priceSuffix}</span>
                      </div>
                    </div>

                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDetailId(m.id);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line/15 bg-line/[0.03] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.06em] text-fg/80 transition-colors hover:border-accent/50 hover:text-accent"
                      >
                        Ver detalles +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] text-muted">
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

          {/* Resumen */}
          <Reveal delay={0.08}>
            <div className="card-surface overflow-hidden lg:sticky lg:top-28">
              <div className="border-b border-line/[0.07] px-5 py-3">
                <span className="font-mono text-[9px] tracking-[0.16em] text-muted">
                  RESUMEN DEL PEDIDO
                </span>
              </div>

              <div className="px-5 py-5">
                <div className="flex items-center gap-4">
                  <div className="relative h-[70px] w-[44px] shrink-0 rounded-[7px] border border-white/15 bg-[#0a0a0b] p-1 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.9)]">
                    <div className="h-[34px] rounded-[2px] bg-[#131317] ring-1 ring-white/5" />
                    <div className="mt-1 grid grid-cols-3 gap-[2px]">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <span key={i} className="h-[5px] rounded-[1px] bg-white/10" />
                      ))}
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14px] font-medium">
                      {isSoftwareOnly ? "Protección TREGUA · Tu Android" : "TREGUA T1 · Negro mate"}
                    </div>
                    <div className="mt-0.5 font-mono text-[9px] tracking-[0.08em] text-muted">
                      {selected.name.toUpperCase()}
                    </div>
                    <div className="mt-1 font-mono text-[9px] text-accent/90">
                      {selected.priceSuffix}
                    </div>
                  </div>
                  <div className="ml-auto font-mono text-[15px]">
                    {String(selected.price).replace(".", ",")} €
                  </div>
                </div>

                <div className="mt-5 space-y-2 border-t border-line/[0.07] pt-4 text-[12px]">
                  <div className="flex justify-between text-muted">
                    <span>{isSoftwareOnly ? "Activación digital" : "Envío península (3–4 sem.)"}</span>
                    <span className={isSoftwareOnly ? "text-signal" : "text-fg/80"}>
                      {isSoftwareOnly ? "0 € · Hoy" : "+4,90 €"}
                    </span>
                  </div>
                  <div className="flex justify-between text-muted">
                    <span>IVA incluido</span>
                    <span>21 %</span>
                  </div>
                  <div className="flex items-baseline justify-between pt-2 text-fg">
                    <span className="text-[13px]">{isSoftwareOnly ? "Primera cuota" : "Total hoy"}</span>
                    <span className="font-mono text-[20px] tracking-tight">{totalFormatted} €</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={checkout}
                  disabled={status === "loading"}
                  className="btn-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-70"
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

                <p className="mt-2.5 flex items-center justify-center gap-1.5 font-mono text-[8.5px] tracking-[0.06em] text-muted/60">
                  <Lock size={9} /> PAGO SEGURO · TARJETA, BIZUM Y APPLE PAY
                </p>

                {status === "demo" ? (
                  <div className="mt-4 rounded-lg border border-accent/30 bg-accent/[0.06] px-3 py-2.5">
                    <div className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-accent">
                      <AlertCircle size={11} /> MODO DEMO
                    </div>
                    <p className="mt-1 text-[10.5px] leading-relaxed text-muted">{message}</p>
                  </div>
                ) : null}

                {status === "error" ? (
                  <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/[0.06] px-3 py-2.5">
                    <div className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-red-400">
                      <AlertCircle size={11} /> ERROR
                    </div>
                    <p className="mt-1 text-[10.5px] leading-relaxed text-muted">{message}</p>
                  </div>
                ) : null}
              </div>

              {!isSoftwareOnly ? (
                <div className="border-t border-line/[0.07] bg-line/[0.025] px-5 py-3.5">
                  <button
                    type="button"
                    onClick={() => setShowBox((prev) => !prev)}
                    aria-expanded={showBox}
                    className="flex w-full items-center justify-between font-mono text-[9.5px] tracking-[0.12em] text-muted transition-colors hover:text-fg"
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
                          <li key={item} className="flex gap-2 text-[11px] text-muted">
                            <Check size={11} className="mt-0.5 shrink-0 text-signal/80" />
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
