import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { AppChecker } from "@/components/app-checker";
import { Life } from "@/components/life";
import { Profiles } from "@/components/profiles";
import { Talks } from "@/components/talks";
import { Specs } from "@/components/specs";
import { Configurator } from "@/components/configurator";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { StickyBuy } from "@/components/sticky-buy";
import { VideoPlaceholder } from "@/components/video-placeholder";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "enpausa T1",
  description:
    "Teléfono compacto de teclas con protección integrada de fábrica y modo Tinta Electrónica. WhatsApp, Gmail, Google Maps, Google Fotos, Spotify y banca; redes sociales, apuestas y contenido para adultos bloqueados de raíz.",
  brand: { "@type": "Brand", name: "enpausa" },
  category: "Teléfonos móviles",
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "129.00",
    highPrice: "169.00",
    priceCurrency: "EUR",
    offerCount: "3",
    availability: "https://schema.org/PreOrder",
    itemCondition: "https://schema.org/NewCondition",
    url: "https://enpausa.es/#comprar",
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "EUR" },
      deliveryTime: {
        "@type": "ShippingDeliveryTime",
        transitTime: { "@type": "QuantitativeValue", minValue: 21, maxValue: 30, unitCode: "DAY" },
      },
    },
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <VideoPlaceholder />
        <Life />
        <div className="shell pb-8">
          <AppChecker />
        </div>
        <Profiles />
        <Talks />
        <Specs />
        <Configurator />
        <Faq />
      </main>
      <Footer />
      <StickyBuy />
    </>
  );
}
