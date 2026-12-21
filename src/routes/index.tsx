import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import {
  Faq,
  FinalCTA,
  Footer,
  HowItWorks,
  Offer,
  ProblemSelector,
  Reviews,
  ServiceAreas,
  Services,
  StickyMobileCTA,
  WhyChooseUs,
  WorkGallery,
  UsVsThem,
  Disqualifiers,
  Benefits,
  FoundersStory,
  RealWorkGallery,
} from "@/components/site/Sections";
import { faqs } from "@/config/business";
import { business } from "@/config/business";
import { QuickAnswer } from "@/components/site/QuickAnswer";
import { webPageSchema } from "@/lib/schema";
import heroVideo from "@/assets/videos/hero-sliding-window-pigeon-net-installation-mumbai.mp4";
import heroPoster from "@/assets/images/hero-sliding-window-pigeon-net-installation-mumbai.jpg";

const title = "Window Repair Near Me in Powai | Pigeon Net, Invisible Grill";
const description =
  "Sliding window repair, uPVC & aluminium windows, pigeon nets, invisible grills and mosquito nets from our IIT Market, Powai workshop. Free WhatsApp diagnosis.";
const liveUrl = business.siteUrl;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: business.name },
      { property: "og:url", content: liveUrl },
      { property: "og:image", content: `${liveUrl}/og-image.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: title },
    ],
    links: [
      { rel: "canonical", href: `${liveUrl}/` },
      { rel: "preload", as: "image", href: heroPoster, fetchPriority: "high" },
    ],
    scripts: [
      webPageSchema(`${liveUrl}/`, title, description),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        {/* Phase 1: Hook, Agitation & The Epiphany */}
        <Hero />
        <QuickAnswer path="/" />
        <ProblemSelector />
        <FoundersStory />
        <UsVsThem />

        {/* Phase 2: The Godfather Offer & Solution */}
        <Offer />
        <Benefits />
        <HowItWorks />

        {/* Phase 3: Avalanche of Proof */}
        <RealWorkGallery />
        <Reviews />
        <WorkGallery />

        {/* Phase 4: Logical Justification & Takeaway */}
        <Services />
        <WhyChooseUs />
        <Disqualifiers />

        {/* Phase 5: Closing */}
        <ServiceAreas />
        <Faq />
        <FinalCTA />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
