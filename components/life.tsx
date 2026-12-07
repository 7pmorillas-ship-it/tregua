import { STATS } from "@/lib/content";
import { publicPath } from "@/lib/photos";
import { Reveal } from "@/components/reveal";

export function Life() {
  return (
    <section id="datos" className="shell scroll-mt-24 py-14 sm:py-20">
      <div className="grid items-center gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <p className="mono-label text-accent">[ EL COSTE INVISIBLE ]</p>
          <h2 className="mt-3 max-w-[20ch] text-[clamp(28px,4.4vw,46px)] font-medium leading-[1.02] tracking-[-0.03em] text-fg">
            El móvil no te quita el tiempo. Te lo cambia por otra cosa.
          </h2>

          <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {STATS.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-line/10 bg-card px-4 py-4">
                <dd className="font-mono text-[clamp(26px,3.4vw,38px)] leading-none tracking-[-0.04em] text-accent">
                  {stat.value}
                </dd>
                <dt className="mt-2.5 text-[12px] leading-snug text-fg/75">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="md:col-span-5" delay={0.06}>
          <figure className="overflow-hidden rounded-2xl border border-line/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={publicPath("/photos/abuela-ventana.jpg")}
              alt="Una mujer mayor mira la pantalla de su teléfono junto a una ventana"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
