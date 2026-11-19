/**
 * Building blocks for service and area pages, styled to match the home page
 * (dark hero with pill badge + rating badge, centred highlighted headings,
 * bordered card grids, dark photo-tip band).
 */
import type { ReactNode } from "react";
import {
  AppWindow,
  Bath,
  Bird,
  Briefcase,
  Bug,
  Camera,
  ChefHat,
  CloudRain,
  Cog,
  DoorOpen,
  Eye,
  Grid2x2X,
  Hammer,
  LockOpen,
  MoveHorizontal,
  ShieldAlert,
  ShieldCheck,
  Thermometer,
  TriangleAlert,
  Volume2,
  Wind,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { business, whatsappLink } from "@/config/business";
import { track } from "@/lib/analytics";
import type { HeroImage } from "@/config/heroImages";
import { CallButton, WhatsAppButton } from "./cta";
import { GoogleRatingBadge } from "./Hero";
import { Heading } from "./Sections";

export function PageHero({
  eyebrow,
  h1,
  intro,
  image,
  whatsappMessage,
  locationKey,
  ctaLabel = "GET MY FREE QUOTE ➔",
}: {
  eyebrow: string;
  h1: string;
  intro: string;
  image: HeroImage;
  whatsappMessage: string;
  locationKey: string;
  ctaLabel?: string;
}) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-6 pb-12 sm:px-5 sm:py-16 md:grid-cols-2 md:items-stretch md:gap-16 md:py-20">
        <div className="order-last h-full">
          <img
            src={image.src}
            alt={image.alt}
            width={800}
            height={600}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="aspect-square md:aspect-auto h-full min-h-[300px] w-full rounded-2xl border border-primary-foreground/10 object-cover shadow-2xl"
          />
        </div>
        <div>
          <div className="mb-4 sm:mb-6 inline-flex items-center gap-2.5 sm:gap-3 rounded-full bg-black px-3.5 py-1.5 sm:px-4 sm:py-2 border border-white/15 shadow-xl max-w-full text-left">
            <span className="relative flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full bg-[#521616] border border-[#782222]">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500/30 opacity-75" />
              <span className="relative inline-flex h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full bg-[#e84141] shadow-[0_0_8px_rgba(232,65,65,0.8)]" />
            </span>
            <span className="tracking-wide sm:tracking-wider text-white font-extrabold text-[11px] sm:text-xs md:text-sm uppercase leading-tight font-sans">
              {eyebrow}
            </span>
          </div>

          <h1 className="hero-h1 max-w-2xl font-extrabold uppercase tracking-tight text-white font-display">
            {h1}
          </h1>
          <p className="hero-sub mt-4 sm:mt-6 max-w-lg font-medium text-primary-foreground/90">{intro}</p>

          <div className="mt-8 flex flex-col gap-4">
            <WhatsAppButton
              location={locationKey}
              message={whatsappMessage}
              ariaLabel={`Get a free quote for ${h1} on WhatsApp`}
              className="cta-live pulse shadow-[var(--shadow-cta)]"
            >
              <span className="flex flex-col items-center leading-tight">
                <span className="text-sm sm:text-[16px] md:text-[17px] font-black tracking-tight uppercase text-white font-display">
                  {ctaLabel}
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-white mt-0.5">
                  Send Photo • Price Confirmed On WhatsApp
                </span>
              </span>
            </WhatsAppButton>
            <CallButton
              location={locationKey}
              className="w-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:border-primary-foreground/60"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3 text-xs font-medium text-primary-foreground/75">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 6-Month Warranty
            </span>
            <span className="w-1 h-1 rounded-full bg-primary-foreground/30 hidden sm:inline-block" />
            <span>⚡ Replies in 5 mins</span>
            <span className="w-1 h-1 rounded-full bg-primary-foreground/30 hidden sm:inline-block" />
            <span>✅ No Fix, No Fee</span>
          </div>

          <div className="mt-6 flex max-w-sm items-start gap-2 rounded-lg border-2 border-dashed border-red-500/50 bg-black/20 p-3 text-left backdrop-blur-sm">
            <span className="mt-0.5 text-sm font-bold text-red-500">⚠️</span>
            <span className="text-sm font-medium leading-snug text-primary-foreground/90">
              <b>URGENT:</b> We take a limited number of same-day visits.{" "}
              <span className="highlighter px-1 text-black">Message early to lock in today's slot.</span>
            </span>
          </div>

          <div className="mt-6">
            <GoogleRatingBadge location={`${locationKey}_hero`} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Pick an icon that matches the wording of a problem / sign. First match wins. */
const signIconRules: [RegExp, LucideIcon][] = [
  [/pigeon|bird|dropping|nest|feather/i, Bird],
  [/mosquito|insect|mesh/i, Bug],
  [/child|pet|safety|safe |restrictor|barrier|grill/i, ShieldAlert],
  [/roller|bearing|wheel/i, Cog],
  [/\b(un)?lock(s|ed|ing)?\b|latch|handle|\bkeys?\b/i, LockOpen],
  [/screw/i, Wrench],
  [/in the track/i, MoveHorizontal],
  [/crack|shatter|chip|\bhole\b|broken .*glass|glass .*broken|missing piece/i, Grid2x2X],
  [/rain|monsoon|leak|water|seep|damp|mould/i, CloudRain],
  [/noise|traffic|horn|metro|screech|rumble|grind|click|scrap|whistl|howl|rattl|vibrat/i, Volume2],
  [/dust|grime|grit|grease|pollution|clean/i, Wind],
  [/track|groove|derail|jump|slips|lifts out/i, MoveHorizontal],
  [/gap|seal|brush|flush|uneven|lean|wobbl|loose|joint|fitting|beading|ventilator/i, Wrench],
  [/\bAC\b|electricity|cooling|heat/i, Thermometer],
  [/termite|swollen|rott|rust|corrod/i, TriangleAlert],
  [/kitchen|cupboard|cabinet|drawer|sink/i, ChefHat],
  [/bathroom|shower|washroom|exhaust|louvre/i, Bath],
  [/office|cabin|partition|shop|clinic|conference/i, Briefcase],
  [/frost|privacy|\bview\b|\blight\b/i, Eye],
  [/door/i, DoorOpen],
  [/renovat|new |upgrad|modern|replace|install|want|need/i, Hammer],
  [/stuck|jam|heavy|force|slide|stiff|stops/i, AppWindow],
];

function iconForSign(text: string): LucideIcon {
  return signIconRules.find(([re]) => re.test(text))?.[1] ?? TriangleAlert;
}

/** Problem / signs cards, styled like the home "daily headaches" grid. Each card opens WhatsApp. */
export function SignsGrid({
  title,
  highlight,
  sub,
  items,
  whatsappMessage,
  locationKey,
  notSure = "Not sure what you need?",
  ctaLabel,
}: {
  title: string;
  highlight: string;
  sub?: string;
  items: readonly string[];
  whatsappMessage: string;
  locationKey: string;
  notSure?: string;
  /** Overrides the default "free diagnosis" button text, e.g. "GET MY FREE QUOTE ➔". */
  ctaLabel?: string;
}) {
  return (
    <section className="reveal-section bg-secondary/5 py-20 sm:py-28 border-y border-border/50">
      <Heading {...(sub ? { sub } : {})}>
        {title} <span className="highlighter px-2 text-black">{highlight}</span>
      </Heading>
      <div className="mx-auto mt-10 max-w-3xl px-4">
      <div className="rounded-3xl border-[3px] border-[#ef4444]/40 bg-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#ef4444]/10 rounded-bl-[100px] -z-10" />
        <ul className="space-y-5 sm:space-y-6">
          {items.map((t) => {
            const Icon = iconForSign(t);
            return (
              <li key={t}>
                <a
                  href={whatsappLink(`${whatsappMessage} Problem: ${t}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    track("problem_selected", { problem: t, location: locationKey });
                    track("whatsapp_click", { location: `${locationKey}_signs` });
                  }}
                  aria-label={`Ask about "${t}" on WhatsApp`}
                  className="group flex items-start gap-4"
                >
                  <Icon aria-hidden="true" className="h-7 w-7 text-[#dc2626] shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span className="text-[17px] leading-relaxed text-slate-700 font-medium group-hover:text-primary">
                    {t}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      </div>

      <div className="mt-14 flex flex-col items-center px-4 text-center">
        <h3 className="card-h3 mb-2 text-primary font-display">{notSure}</h3>
        <p className="mb-8 text-lg font-bold sm:text-xl">
          <span className="highlighter px-2 text-black">That's completely fine.</span>
        </p>
        <WhatsAppButton
          location={`${locationKey}_signs_cta`}
          message={whatsappMessage}
          className="mx-auto max-w-md cta-live"
        >
          {ctaLabel ? (
            <span className="flex flex-col items-center leading-tight">
              <span className="text-sm sm:text-[16px] md:text-[17px] font-black tracking-tight uppercase text-white font-display">
                {ctaLabel}
              </span>
              <span className="text-[11px] sm:text-xs font-bold text-white mt-0.5">
                Send Photo • Price Confirmed On WhatsApp
              </span>
            </span>
          ) : undefined}
        </WhatsAppButton>
      </div>
    </section>
  );
}

/** Long-form content as a grid of cards, each with its own H2. */
export function InfoCards({
  title,
  highlight,
  sub,
  cards,
  tone = "light",
}: {
  title: string;
  highlight: string;
  sub?: string;
  cards: readonly { h2: string; body: readonly string[] }[];
  tone?: "light" | "tint";
}) {
  return (
    <section
      className={`reveal-section py-20 sm:py-24 ${tone === "tint" ? "bg-secondary/20" : "bg-background"}`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <Heading {...(sub ? { sub } : {})}>
          {title} <span className="highlighter px-2 text-black">{highlight}</span>
        </Heading>
        <div className="mt-12 grid gap-5 sm:gap-6 md:grid-cols-2">
          {cards.map((c) => (
            <div
              key={c.h2}
              className="rounded-3xl border-2 border-border/60 bg-white p-6 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
            >
              <h2 className="text-[19px] sm:text-[21px] font-black leading-tight tracking-wide text-primary font-display uppercase">
                {c.h2}
              </h2>
              {c.body.map((p) => (
                <p key={p} className="mt-3 text-[15px] leading-relaxed font-medium text-slate-800">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Dark band asking for a photo on WhatsApp. */
export function PhotoTipBand({
  tip,
  whatsappMessage,
  locationKey,
}: {
  tip: string;
  whatsappMessage: string;
  locationKey: string;
}) {
  return (
    <section className="reveal-section bg-primary py-16 text-primary-foreground sm:py-20">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-black shadow-lg">
          <Camera aria-hidden="true" className="h-7 w-7" />
        </span>
        <h2 className="section-h2 mt-6 text-white">
          What photo should <span className="text-accent">you send?</span>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-[17px] font-medium text-primary-foreground/90">{tip}</p>
        <div className="mt-8 mx-auto max-w-md">
          <WhatsAppButton location={`${locationKey}_photo_tip`} message={whatsappMessage} className="cta-live">
            <span className="flex flex-col items-center leading-tight">
              <span className="text-sm sm:text-base font-black tracking-tight uppercase text-white font-display">
                SEND MY PHOTO ON WHATSAPP ➔
              </span>
              <span className="text-[11px] sm:text-xs font-bold text-white mt-0.5">
                We reply with options and the price
              </span>
            </span>
          </WhatsAppButton>
        </div>
        <p className="mt-8 text-sm text-primary-foreground/50 font-bold uppercase tracking-widest">
          {business.areaLine}
        </p>
      </div>
    </section>
  );
}

/** Generic titled card grid (used for area groups, local services, other areas). */
export function CardGrid({
  title,
  highlight,
  sub,
  children,
  tone = "light",
}: {
  title: string;
  highlight: string;
  sub?: string;
  children: ReactNode;
  tone?: "light" | "tint";
}) {
  return (
    <section
      className={`reveal-section overflow-x-clip py-20 sm:py-24 ${tone === "tint" ? "bg-secondary/20" : "bg-background"}`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <Heading {...(sub ? { sub } : {})}>
          {title} <span className="highlighter px-2 text-black">{highlight}</span>
        </Heading>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

export const cardClass =
  "rounded-3xl border-2 border-border/60 bg-white p-5 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl";

/**
 * Endless scrolling row of slanted chips, styled like the home page area marquee.
 * Items repeat so one copy is always wider than the screen; the second copy is
 * hidden from screen readers and keyboard focus.
 */
export function MarqueeRow({
  items,
  direction = "left",
  tone = "red",
  minPerCopy = 12,
}: {
  items: readonly { label: string; href?: string }[];
  direction?: "left" | "right";
  tone?: "red" | "navy";
  minPerCopy?: number;
}) {
  if (items.length === 0) return null;
  const copy: { label: string; href?: string }[] = [];
  while (copy.length < Math.max(minPerCopy, items.length)) copy.push(...items);
  const chip = `block shrink-0 -skew-x-[12deg] px-5 py-2 sm:px-7 sm:py-2.5 shadow-sm transition-transform hover:scale-105 ${
    tone === "red" ? "bg-[#e63c15]" : "bg-primary"
  }`;
  const render = (hidden: boolean) =>
    copy.map((it, i) => {
      const inner = (
        <span className="block skew-x-[12deg] whitespace-nowrap text-base sm:text-xl font-black italic uppercase tracking-wider text-white">
          {it.label}
        </span>
      );
      const key = `${hidden ? "b" : "a"}${i}`;
      return it.href ? (
        <a key={key} href={it.href} tabIndex={hidden ? -1 : undefined} className={chip}>
          {inner}
        </a>
      ) : (
        <span key={key} className={chip}>
          {inner}
        </span>
      );
    });
  return (
    <div className="flex w-full overflow-hidden py-1">
      <div
        className={`flex w-max gap-4 px-2 ${direction === "left" ? "animate-marquee-left" : "animate-marquee-right"} pause-on-hover`}
      >
        <div className="flex gap-4">{render(false)}</div>
        <div className="flex gap-4" aria-hidden="true">
          {render(true)}
        </div>
      </div>
    </div>
  );
}
