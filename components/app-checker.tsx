"use client";

import { useMemo, useState } from "react";
import { Search, Check, X, MessageCircle, HelpCircle } from "lucide-react";
import { findApps, TOP_APPS, type AppStatus } from "@/lib/apps";
import { cn } from "@/lib/utils";

const STATUS_META: Record<
  AppStatus,
  { label: string; icon: typeof Check; tone: string }
> = {
  permitida: {
    label: "Permitida",
    icon: Check,
    tone: "border-signal/30 bg-signal/10 text-signal",
  },
  bloqueada: {
    label: "Bloqueada",
    icon: X,
    tone: "border-line/15 bg-line/[0.05] text-muted",
  },
  consulta: {
    label: "Según el caso",
    icon: HelpCircle,
    tone: "border-accent/30 bg-accent/10 text-accent",
  },
};

export function AppChecker() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string | null>(null);

  const term = active ?? query;
  const results = useMemo(() => findApps(term), [term]);
  const searching = term.trim().length > 0;

  return (
    <div className="border-t border-line/12 py-12">
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
        <div>
          <p className="mono-label text-accent">[ COMPROBADOR ]</p>
          <h3 className="mt-2 text-[24px] font-medium tracking-[-0.02em] text-fg sm:text-[28px]">
            ¿Tu app está permitida?
          </h3>
        </div>

        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(null);
            }}
            placeholder="Busca Instagram, Waze, CaixaBank, Spotify…"
            aria-label="Buscar una app en la lista de permitidas"
            className="h-12 w-full border-b-2 border-line/20 bg-transparent pl-7 pr-2 text-[15px] text-fg placeholder:text-muted/65 transition-colors focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {!searching && (
        <div className="mt-5 flex flex-wrap gap-2">
          {TOP_APPS.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setActive(name)}
              className="rounded-full border border-line/15 px-3 py-1 text-[12px] text-muted transition-colors hover:border-fg hover:text-fg"
            >
              {name}
            </button>
          ))}
        </div>
      )}

      <div aria-live="polite" className="mt-5">
        {searching && results.length === 0 && (
          <div className="flex flex-col gap-2 pt-2 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>No la tenemos listada todavía.</span>
            <a
              href="https://wa.me/34600123456?text=Hola%2C%20%C2%BFest%C3%A1%20permitida%20mi%20app%3F"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-fg underline decoration-fg/25 underline-offset-4 hover:decoration-fg"
            >
              <MessageCircle size={13} />
              Pregúntanos
            </a>
          </div>
        )}

        {results.length > 0 && (
          <ul className="divide-y divide-line/10 border-y border-line/10">
            {results.map((app) => {
              const meta = STATUS_META[app.status];
              const Icon = meta.icon;
              return (
                <li
                  key={app.name}
                  className="flex items-center gap-3 py-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-medium leading-tight text-fg">
                      {app.name}
                    </p>
                    <p className="mt-0.5 truncate text-[12px] text-muted">
                      {app.note}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em]",
                      meta.tone,
                    )}
                  >
                    <Icon size={10} />
                    {meta.label}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
