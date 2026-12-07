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
  name: "TREGUA T1",
  description:
    "Teléfono de teclas con pantalla táctil y Android 14 blindado en 3 capas por Device Owner. Launcher minimalista en modo Tinta Electrónica, WhatsApp, Gmail, Google Maps, Google Fotos, Spotify y banca; redes sociales, apuestas, contenido para adultos y Play Store bloqueados a nivel de sistema.",
  brand: { "@type": "Brand", name: "TREGUA" },
  category: "Teléfonos móviles",
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "129.00",
    highPrice: "169.00",
    priceCurrency: "EUR",
    offerCount: "3",
    availability: "https://schema.org/PreOrder",
    itemCondition: "https://schema.org/NewCondition",
    url: "https://tregua.es/#comprar",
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
