import { ArrowUpRight, Building2, GraduationCap, HeartHandshake, Users } from "lucide-react";
import { Reveal } from "@/components/reveal";

const AUDIENCES = [
  {
    title: "Padres y familias",
    body: "Cómo dar el primer móvil sin miedo y poner límites claros en casa sin peleas diarias.",
    icon: Users,
    msg: "Hola TREGUA, me interesa un taller de bienestar digital para padres y familias",
  },
  {
    title: "Colegios y AMPAs",
    body: "Sesiones prácticas para familias y alumnos de 10 a 16 años con demostración real.",
    icon: GraduationCap,
    msg: "Hola TREGUA, me interesa un taller de bienestar digital para un colegio o AMPA",
  },
  {
    title: "Asociaciones y grupos juveniles",
    body: "Talleres cercanos para parroquias, clubes deportivos, monitores y jóvenes.",
    icon: HeartHandshake,
    msg: "Hola TREGUA, me interesa un taller de bienestar digital para una asociación o grupo juvenil",
  },
  {
    title: "Empresas y equipos",
    body: "Foco profundo y desconexión práctica para recuperar horas de trabajo real cada semana.",
    icon: Building2,
    msg: "Hola TREGUA, me interesa un taller de bienestar digital para nuestra empresa",
  },
];

export function Talks() {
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
            Vamos en persona a hablar claro sobre atención, hábitos reales y cómo volver a
            controlar el teléfono en lugar de que él te controle a ti.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {AUDIENCES.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.title} delay={0.04 * idx}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-line/10 bg-card p-6">
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon size={18} />
                  </span>
                  <h3 className="mt-4 text-[17px] font-medium text-fg">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.body}</p>
                </div>
                <a
                  href={`https://wa.me/34600123456?text=${encodeURIComponent(item.msg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 font-mono text-[10.5px] text-accent hover:underline"
                >
                  Solicitar información <ArrowUpRight size={13} />
                </a>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
