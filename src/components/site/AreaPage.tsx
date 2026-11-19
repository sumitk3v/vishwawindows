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
  StickyMobileCTA,
  UsVsThem,
  WhyChooseUs,
  WorkGallery,
} from "@/components/site/Sections";
import { CardGrid, MarqueeRow, PageHero, SignsGrid, cardClass } from "@/components/site/PageBlocks";
import { business, businessPostalAddress, faqs, serviceCategories } from "@/config/business";
import { areasList } from "@/config/areas";
import { getHeroImage } from "@/config/heroImages";
import { Wrench, ArrowRight } from "lucide-react";

/** Highest-search services, each given an area-specific H3 on every area page. */
const topAreaServices = [
  {
    name: "Soundproof Windows",
    path: "/soundproof-window-upgrades-mumbai",
    text: (a: string) =>
      `Double glazed and laminated soundproof windows for flats in ${a} facing traffic, metro or construction noise.`,
  },
  {
    name: "Domal Windows",
    path: "/domal-window-repair-mumbai",
    text: (a: string) =>
      `New Domal and slim Domal sliding windows and balcony doors made to size and fitted in ${a}.`,
  },
  {
    name: "Mosquito Net for Windows & Balcony",
    path: "/mosquito-net-sliding-window-mumbai",
    text: (a: string) =>
      `Sliding, pleated, magnetic and fixed mosquito nets for windows, balcony doors and balconies in ${a}.`,
  },
  {
    name: "Pigeon Net",
    path: "/pigeon-net-installation-mumbai",
    text: (a: string) =>
      `Pigeon net (kabutar jali) and bird net for balconies, windows and AC ledges in ${a}. UV-stabilized and tight-fitted. Price confirmed on WhatsApp.`,
  },
  {
    name: "Invisible Grill",
    path: "/invisible-grills-mumbai",
    text: (a: string) =>
      `Stainless steel invisible grill and balcony safety grill for flats in ${a}. Child-safe, rust-proof and keeps your view open.`,
  },
  {
    name: "Sliding Window Repair",
    path: "/sliding-window-repair-powai",
    text: (a: string) =>
      `Stuck, heavy or noisy sliding windows in ${a} fixed with new rollers, tracks and locks, usually in one visit.`,
  },
  {
    name: "New Aluminium Sliding Windows",
    path: "/new-window-installation-mumbai",
    text: (a: string) =>
      `2-track and 3-track aluminium and Domal sliding windows made in our Powai workshop and fitted in ${a}.`,
  },
  {
    name: "French Windows",
    path: "/french-windows-mumbai",
    text: (a: string) =>
      `Floor-to-ceiling French windows and sliding folding doors for balconies in ${a}.`,
  },
  {
    name: "Aluminium Bathroom Door",
    path: "/aluminium-door-installation-mumbai",
    text: (a: string) =>
      `Waterproof, termite-proof aluminium bathroom and washroom doors made to measure for homes in ${a}.`,
  },
  {
    name: "Glass Work & Toughened Glass",
    path: "/glass-shop-powai",
    text: (a: string) =>
      `Window glass, toughened glass, shower partitions and glass railings measured and fitted in ${a}.`,
  },
  {
    name: "uPVC Windows",
    path: "/upvc-windows-mumbai",
    text: (a: string) =>
      `uPVC sliding and casement windows and doors supplied, fitted and repaired in ${a}, including soundproof uPVC.`,
  },
] as const;

const areaServiceLinks = (
  serviceCategories.flatMap((c) => [...c.items]) as ReadonlyArray<{ name: string; path?: string }>
)
  .filter((s): s is { name: string; path: string } => Boolean(s.path))
  .filter((s, i, all) => all.findIndex((x) => x.path === s.path) === i);

export type AreaPageContent = {
  areaName: string;
  slug: string;
  h1: string;
  intro: string;
  popularComplexes?: string[];
  localGuide?: string[];
  faqs?: { q: string; a: string }[];
  commonIssues: readonly string[];
  whatsappMessage: string;
  locationKey: string;
};

export function AreaPage({
  content,
  children,
}: {
  content: AreaPageContent;
  children?: ReactNode;
}) {
  const heroImage = getHeroImage(`/${content.slug}`);
  const isHub = content.areaName === "Mumbai";
  const place = isHub ? "Mumbai" : `${content.areaName}, Mumbai`;

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow={`Serving ${place} · Workshop at IIT Market, Powai`}
          h1={content.h1}
          intro={content.intro}
          image={heroImage}
          whatsappMessage={content.whatsappMessage}
          locationKey={content.locationKey}
          ctaLabel={`GET FREE QUOTE IN ${content.areaName.toUpperCase()} ➔`}
        />

        <SignsGrid
          title="Common problems we solve in"
          highlight={`${content.areaName}.`}
          sub="Send a photo on WhatsApp. We tell you what is wrong and what it costs before we visit."
          items={content.commonIssues}
          whatsappMessage={content.whatsappMessage}
          locationKey={content.locationKey}
          notSure="Not sure what the exact problem is?"
        />

        {content.localGuide && content.localGuide.length > 0 && (
          <CardGrid
            title={isHub ? "Areas" : "Window & glass work in"}
            highlight={isHub ? "we serve." : `${content.areaName}.`}
            tone="tint"
          >
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              {content.localGuide.map((p) => (
                <p key={p} className="text-[17px] leading-relaxed font-medium text-slate-800">
                  {p}
                </p>
              ))}
            </div>
            {content.popularComplexes && content.popularComplexes.length > 0 && (
              <div className="mt-12">
                <h2 className="text-center text-xl sm:text-2xl font-black uppercase tracking-wide text-primary font-display">
                  Societies &amp; complexes we serve in {content.areaName}
                </h2>
                <div className="relative left-1/2 mt-6 w-screen -translate-x-1/2">
                  <MarqueeRow items={content.popularComplexes.map((c) => ({ label: c }))} />
                </div>
              </div>
            )}
          </CardGrid>
        )}


        <FoundersStory />
        <UsVsThem />

        <Offer />
        <Benefits />
        <HowItWorks />

        <CardGrid
          title="Popular services in"
          highlight={`${content.areaName}.`}
          sub="Tap a service for details, photos and FAQs."
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topAreaServices.map((s) => (
              <a key={s.path} href={s.path} className={`${cardClass} group block`}>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/20">
                  <Wrench aria-hidden="true" className="h-5 w-5 text-primary" strokeWidth={2.5} />
                </span>
                <h3 className="mt-4 text-[18px] font-black leading-tight tracking-wide text-primary font-display uppercase group-hover:underline underline-offset-4">
                  {s.name} in {content.areaName}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed font-medium text-slate-700">
                  {s.text(content.areaName)}
                </p>
              </a>
            ))}
          </div>
          <h2 className="mt-16 text-center text-xl sm:text-2xl font-black uppercase tracking-wide text-primary font-display">
            All services in {content.areaName}
          </h2>
          <div className="relative left-1/2 mt-6 flex w-screen -translate-x-1/2 flex-col gap-2">
            {[0, 1].map((row) => (
              <MarqueeRow
                key={row}
                direction={row === 0 ? "left" : "right"}
                tone="navy"
                items={areaServiceLinks
                  .filter((_, i) => i % 2 === row)
                  .map((s) => ({ label: s.name.replace(/ Mumbai$/, ""), href: s.path }))}
              />
            ))}
          </div>
        </CardGrid>

        <RealWorkGallery />
        <Reviews />
        <WorkGallery />

        {children}

        <WhyChooseUs />
        <Disqualifiers />

        <Faq
          items={[...(content.faqs ?? []), ...faqs]}
          sub={`Questions from homeowners in ${content.areaName}.`}
        />

        <CardGrid
          title={isHub ? "Choose" : "Other areas"}
          highlight={isHub ? "your area." : "we serve."}
          tone="tint"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {areasList
              .filter((a) => a.slug !== content.slug)
              .map((a) => (
                <a
                  key={a.path}
                  href={a.path}
                  className={`${cardClass} flex items-center justify-between gap-3`}
                >
                  <span className="text-[16px] font-black uppercase tracking-wide text-primary font-display">
                    {a.name === "Mumbai" ? "All areas we serve" : `Window repair in ${a.name}`}
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                </a>
              ))}
          </div>
        </CardGrid>

        <FinalCTA
          line1="NEED WINDOW WORK IN"
          line2={`${content.areaName.toUpperCase()}?`}
          text="Send a photo on WhatsApp right now. We confirm what is needed and the exact price before anyone visits."
          message={content.whatsappMessage}
          location={`${content.locationKey}_bottom_cta`}
        />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}

export function areaHead({
  title,
  description,
  path,
  areaName,
  faqs = [],
}: {
  title: string;
  description: string;
  path: string;
  areaName: string;
  faqs?: { q: string; a: string }[];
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
          name: `Window repair, invisible grills & pigeon nets in ${areaName}`,
          description,
          url: fullUrl,
          areaServed: {
            "@type": "Place",
            name: areaName === "Mumbai" ? "Mumbai" : `${areaName}, Mumbai`,
          },
          provider: {
            "@type": "HomeAndConstructionBusiness",
            "@id": `${business.siteUrl}/#business`,
            name: business.name,
            alternateName: business.alternateNames,
            url: business.siteUrl,
            telephone: business.phoneE164,
            priceRange: "₹₹",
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
              name: `${areaName} Window Repair`,
              item: fullUrl,
            },
          ],
        }),
      },
      ...(faqs.length > 0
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
