import { STATS } from "@/lib/content";
import { publicPath } from "@/lib/photos";
import { Reveal } from "@/components/reveal";

export function Life() {
  return (
    <section id="datos" className="shell scroll-mt-24 py-20 sm:py-28">
      <div className="grid items-end gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <p className="mono-label text-accent">[ EL COSTE INVISIBLE ]</p>
          <h2 className="mt-4 max-w-[18ch] text-[clamp(32px,4.8vw,54px)] font-medium leading-[1] tracking-[-0.035em] text-fg">
            El móvil no te quita el tiempo.{" "}
            <span className="font-serif italic font-normal text-muted">
              Te lo cambia por otra cosa.
            </span>
          </h2>

          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-line/15 pt-7">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dd className="font-mono text-[clamp(26px,3.6vw,44px)] leading-none tracking-[-0.04em] text-fg">
                  {stat.value}
                </dd>
                <dt className="mt-3 text-[12px] leading-snug text-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="md:col-span-5" delay={0.06}>
          <figure className="overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={publicPath("/photos/abuela-ventana.jpg")}
              alt="Una mujer mayor mira la pantalla de su teléfono junto a una ventana"
              className="aspect-[4/3] w-full rounded-sm object-cover grayscale-[15%] contrast-[1.03]"
              loading="lazy"
            />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
