import { ArrowDownRight, Truck } from "lucide-react";
import { Phone3DShowcase } from "@/components/phone-3d-showcase";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-32">
      <div className="shell">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-muted">
          <span className="h-1 w-1 rounded-full bg-accent" />
          TELÉFONO DETOX · ESPAÑA
        </div>

        <h1 className="mt-6 animate-fade-up text-balance text-[44px] font-medium leading-[0.96] tracking-tightest sm:text-[60px] lg:text-[76px] xl:text-[88px]">
          Recupera tu
          <br />
          <span className="font-serif italic font-normal text-accent">tiempo</span>
          <span className="text-accent">.</span>
        </h1>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:gap-8">
          <div>
            <p
              className="max-w-md animate-fade-up text-pretty text-[15.5px] leading-relaxed text-muted sm:text-[17px]"
              style={{ animationDelay: "90ms" }}
            >
              WhatsApp, Maps, Spotify y banca. Sin redes sociales, sin apuestas y sin distracciones.{" "}
              <span className="text-fg">Un móvil que te devuelve la atención.</span>
            </p>

            <div
              className="mt-8 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "150ms" }}
            >
              <a href="#comprar" className="btn-primary group">
                Ver planes desde 129 €
                <ArrowDownRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
              <a href="#video" className="btn-ghost">
                Ver vídeos reales
              </a>
            </div>

            <p
              className="mt-6 flex animate-fade-up items-center gap-2 font-mono text-[10px] tracking-[0.06em] text-muted"
              style={{ animationDelay: "210ms" }}
            >
              <Truck size={12} className="text-muted/70" />
              Envío en 3–4 semanas · O blinda tu propio Android hoy mismo
            </p>
          </div>

          {/* Dispositivo 3D interactivo con capturas reales */}
          <div className="relative mx-auto w-full max-w-[400px] lg:justify-self-end animate-fade-up">
            <Phone3DShowcase initialScreen={0} showControls />
          </div>
        </div>
      </div>
    </section>
  );
}
