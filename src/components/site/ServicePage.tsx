import type { ReactNode } from "react";

import { Header } from "@/components/site/Header";
import {
  Benefits,
  Disqualifiers,
  Faq,
  FinalCTA,
  Footer,
  FoundersStory,
  HowItWorks,
  Offer,
  RealWorkGallery,
  Reviews,
  Services,
  StickyMobileCTA,
  UsVsThem,
  WhyChooseUs,
  WorkGallery,
} from "@/components/site/Sections";
import {
  CardGrid,
  InfoCards,
  PageHero,
  PhotoTipBand,
  SignsGrid,
  cardClass,
} from "@/components/site/PageBlocks";
import { business, businessPostalAddress } from "@/config/business";
import { getHeroImage } from "@/config/heroImages";
import { getAreaByName } from "@/config/areas";
import { useRouterState } from "@tanstack/react-router";

export type ServicePageContent = {
  h1: string;
  title?: string;
  intro: string;
  signs: readonly string[];
  photoTip: string;
  whatsappMessage: string;
  locationKey: string;
  /** Long-form keyword content: each becomes an H2 section. */
  sections?: readonly { h2: string; body: readonly string[] }[];
  /** Service keyword used for per-area H2s, e.g. "Pigeon Net Installation". */
  areaKeyword?: string;
  faqs?: readonly ServiceFaq[];
};

export type ServiceFaq = { q: string; a: string };

const serviceAreaGroups = [
  {
    name: "Powai & Hiranandani",
    text: "Hiranandani Gardens, Hiranandani Highland, Regent Hill, Tivoli CHS, Lake Florence, L&T Elixir Reserve and L&T Emerald Isle, minutes from our workshop.",
  },
  {
    name: "Chandivali & Saki Vihar",
    text: "Nahar Amrit Shakti, Shapoorji Pallonji Vicinia, Mahindra Alcove, Godrej Urban Park, Amaryllis Towers, Raheja Vihar, NG Complex, Boomerang and L&T Business Park.",
  },
  {
    name: "Vikhroli & Ghatkopar",
    text: "Godrej Platinum, Godrej The Trees, MICL Aaradhya EastWind, The Address by Wadhwa, Kalpataru Aura, Hubtown Rising City and MICL Aaradhya OnePark.",
  },
  {
    name: "Kanjurmarg & Bhandup",
    text: "Runwal Forests, Runwal Bliss, Runwal Avenue, Lodha Aurum Grande, Arkade Earth, Mahindra Splendour, Dreams Complex, DSS Mahavir Universe Phoenix, Arkade Rare and Neelam Senroofs.",
  },
  {
    name: "Mulund",
    text: "The Prestige City, Prestige Mulund, Eternia by Oberoi Realty, Kalpataru Elitus and Runwal Greens in Mulund West.",
  },
] as const;

export function ServicePage({
  content,
  children,
}: {
  content: ServicePageContent;
  children?: ReactNode;
}) {
  const pathname = useRouterState({ select: (st) => st.location.pathname });
  const heroImage = getHeroImage(pathname);
  const keyword = content.areaKeyword ?? "Window & Glass Work";
  const isRepair = /repair|servicing|alignment|sealing|gasket/i.test(`${pathname} ${keyword}`);

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow={`${keyword} · Powai & Nearby Areas`}
          h1={content.h1}
          intro={content.intro}
          image={heroImage}
          whatsappMessage={content.whatsappMessage}
          locationKey={content.locationKey}
          ctaLabel={isRepair ? "GET MY FREE 15-MIN DIAGNOSIS ➔" : "GET MY FREE QUOTE ➔"}
        />

        <SignsGrid
          title={isRepair ? "Signs you need" : "Is this"}
          highlight={isRepair ? `${keyword}.` : "you?"}
          sub="Tap the WhatsApp button and send a photo. We tell you what is needed and the price."
          items={content.signs}
          whatsappMessage={content.whatsappMessage}
          locationKey={content.locationKey}
          notSure={isRepair ? "Not sure what the exact problem is?" : "Not sure what you need?"}
          {...(isRepair ? {} : { ctaLabel: "GET MY FREE QUOTE ➔" })}
        />

        {content.sections && content.sections.length > 0 && (
          <InfoCards
            title={keyword}
            highlight="explained."
            sub="Everything you need to know before you message us."
            cards={content.sections}
            tone="tint"
          />
        )}

        <FoundersStory />
        <UsVsThem />

        <Offer />
        <Benefits />
        <HowItWorks />

        <PhotoTipBand
          tip={content.photoTip}
          whatsappMessage={content.whatsappMessage}
          locationKey={content.locationKey}
        />

        <RealWorkGallery />
        <Reviews />
        <WorkGallery />

        {content.areaKeyword && (
          <CardGrid
            title={content.areaKeyword}
            highlight="near you."
            sub="Societies we serve from our IIT Market, Powai workshop."
          >
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {serviceAreaGroups.map((g) => {
                const areaPath = getAreaByName(g.name)?.path ?? "/window-repair-mumbai";
                return (
                  <a key={g.name} href={areaPath} className={`${cardClass} group block`}>
                    <h3 className="text-[18px] font-black leading-tight tracking-wide text-primary font-display uppercase group-hover:underline underline-offset-4">
                      {content.areaKeyword} in {g.name}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed font-medium text-slate-700">{g.text}</p>
                    <span className="mt-3 inline-block text-[13px] font-bold text-emerald-700">
                      See all work in {g.name} →
                    </span>
                  </a>
                );
              })}
            </div>
          </CardGrid>
        )}

        {children}

        <Services />
        <WhyChooseUs />
        <Disqualifiers />
        {content.faqs && content.faqs.length > 0 ? (
          <Faq items={content.faqs} sub={`Common questions about ${keyword.toLowerCase()}.`} />
        ) : (
          <Faq />
        )}
        <FinalCTA
          line1={isRepair ? "STOP STRUGGLING WITH" : "READY FOR"}
          line2={isRepair ? "STUCK WINDOWS." : `${keyword.toUpperCase()}?`}
          text="Send a photo on WhatsApp right now. We confirm what is needed and the exact price before anyone visits."
          message={content.whatsappMessage}
          location={`${content.locationKey}_final`}
        />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}

export function serviceHead({
  title,
  description,
  path,
  serviceName,
  faqs,
}: {
  title: string;
  description: string;
  path: string;
  serviceName: string;
  faqs?: readonly ServiceFaq[];
}) {
  const fullUrl = `${business.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: business.name },
      { property: "og:url", content: fullUrl },
      { property: "og:image", content: `${business.siteUrl}/og-image.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: title },
    ],
    links: [{ rel: "canonical", href: fullUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: serviceName,
          description,
          url: fullUrl,
          areaServed: business.serviceAreas.map((a) => ({
            "@type": "Place",
            name: `${a}, Mumbai`,
          })),
          provider: {
            "@type": "HomeAndConstructionBusiness",
            "@id": `${business.siteUrl}/#business`,
            name: business.name,
            alternateName: business.alternateNames,
            url: business.siteUrl,
            telephone: business.phoneE164,
            address: businessPostalAddress,
            hasMap: business.googleBusinessProfileUrl,
            sameAs: [business.googleBusinessProfileUrl],
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${business.siteUrl}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: serviceName,
              item: fullUrl,
            },
          ],
        }),
      },
      ...(faqs && faqs.length > 0
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: faqs.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              }),
            },
          ]
        : []),
    ],
  };
}
