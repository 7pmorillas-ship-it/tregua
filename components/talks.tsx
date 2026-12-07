import { ArrowUpRight, Building2, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/reveal";

export function Talks() {
  return (
    <section id="charlas" className="shell scroll-mt-24 border-t border-line/[0.06] py-16 sm:py-24">
      <Reveal>
        <div className="max-w-[52ch]">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            [ BIENESTAR DIGITAL EN VIVO ]
          </p>
          <h2 className="mt-3 text-[clamp(28px,4.2vw,46px)] font-medium leading-[1] tracking-[-0.03em] text-fg">
            Charlas para colegios y empresas.
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
            Además del teléfono, vamos en persona a hablar claro sobre atención, primer móvil seguro
            y hábitos digitales que funcionan de verdad.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Reveal delay={0.05}>
          <div className="flex h-full flex-col justify-between rounded-2xl border border-line/10 bg-card p-6">
            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <GraduationCap size={18} />
              </span>
              <h3 className="mt-4 text-[18px] font-medium text-fg">Colegios, AMPAs y familias</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                Sesiones prácticas para padres y alumnos: cuándo dar el primer móvil, cómo proteger sin
                pelear y demostración real en vivo.
              </p>
            </div>
            <a
              href="https://wa.me/34600123456?text=Hola%20TREGUA%2C%20me%20interesa%20una%20charla%20de%20bienestar%20digital%20para%20un%20colegio%20o%20AMPA"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11px] text-accent hover:underline"
            >
              Consultar para colegio / AMPA <ArrowUpRight size={13} />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex h-full flex-col justify-between rounded-2xl border border-line/10 bg-card p-6">
            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Building2 size={18} />
              </span>
              <h3 className="mt-4 text-[18px] font-medium text-fg">Empresas y equipos</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                Talleres de foco profundo y bienestar digital para reducir interrupciones y recuperar
                horas de trabajo real cada semana.
              </p>
            </div>
            <a
              href="https://wa.me/34600123456?text=Hola%20TREGUA%2C%20me%20interesa%20un%20taller%20de%20bienestar%20digital%20para%20nuestra%20empresa"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11px] text-accent hover:underline"
            >
              Consultar para empresa <ArrowUpRight size={13} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
