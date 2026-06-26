import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Trust } from "@/components/sections/Trust";
import { Embudo } from "@/components/sections/Embudo";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Powers } from "@/components/sections/Powers";
import { ConversationFlow } from "@/components/sections/ConversationFlow";
import { Stats } from "@/components/sections/Stats";
import { AgendaFill } from "@/components/sections/AgendaFill";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { faq, pricing } from "@/lib/content";

const SITE = "https://resolu.ai";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#org`,
      name: "Resolu",
      url: SITE,
      logo: `${SITE}/icon.svg`,
      description:
        "Plataforma de agentes IA conversacionales que captan, califican, agendan y cierran ventas por WhatsApp e Instagram.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Resolu",
      inLanguage: "es",
      publisher: { "@id": `${SITE}/#org` },
    },
    {
      "@type": "SoftwareApplication",
      name: "Resolu",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: SITE,
      description:
        "Agentes IA que captan, califican, agendan y cierran ventas por WhatsApp e Instagram, con embudo Kanban en tiempo real y traspaso a humanos.",
      offers: pricing.plans
        .map((p) => ({ name: p.name, price: p.price.replace(/[^0-9]/g, "") }))
        .filter((o) => o.price)
        .map((o) => ({
          "@type": "Offer",
          name: o.name,
          price: o.price,
          priceCurrency: "USD",
        })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function LandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <main>
        <Hero />
        <Trust />
        <Embudo />
        <HowItWorks />
        <Powers />
        <ConversationFlow />
        <Stats />
        <AgendaFill />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
