import { business, whatsappLink } from "@/config/business";
import { track } from "@/lib/analytics";
import { Phone } from "lucide-react";
import {
  FacebookColorIcon,
  InstagramColorIcon,
  WhatsAppColorIcon,
  WhatsAppIcon,
  YouTubeColorIcon,
} from "./icons";

const headerSocialLinks = [
  {
    network: "whatsapp",
    label: "Contact Vishwakarma Windows on WhatsApp for Free Window Repair Diagnosis",
    title: "WhatsApp",
    href: whatsappLink(),
    Icon: WhatsAppColorIcon,
  },
  {
    network: "instagram",
    label: "Follow Vishwakarma Windows on Instagram",
    title: "Instagram",
    href: business.instagramUrl,
    Icon: InstagramColorIcon,
  },
  {
    network: "facebook",
    label: "Follow Vishwakarma Windows on Facebook",
    title: "Facebook",
    href: business.facebookUrl,
    Icon: FacebookColorIcon,
  },
  {
    network: "youtube",
    label: "Subscribe to Vishwakarma Windows on YouTube",
    title: "YouTube",
    href: business.youtubeUrl,
    Icon: YouTubeColorIcon,
  },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur shadow-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 min-[360px]:gap-3 px-4">
        <a href="/" className="flex flex-col leading-none">
          <span className="whitespace-nowrap font-display text-[13px] min-[360px]:text-[15px] min-[390px]:text-lg sm:text-xl font-extrabold text-primary tracking-tight">
            {business.name}
          </span>
          <span className="hidden min-[360px]:block text-[11px] font-bold text-emerald-900">
            ⚡ Same-Day Mumbai Service
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={business.phoneHref}
            aria-label={`Call Vishwakarma Windows at ${business.phone}`}
            onClick={() => track("call_click", { location: "header" })}
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-primary hover:bg-secondary/20 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-primary" />
            <span>{business.phone}</span>
          </a>

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact Vishwakarma Windows on WhatsApp for Free Window Repair Diagnosis"
            onClick={() => track("whatsapp_click", { location: "header" })}
            className="inline-flex h-10 sm:h-11 items-center gap-1.5 sm:gap-2 rounded-xl bg-whatsapp px-2.5 min-[360px]:px-3 sm:px-5 text-xs sm:text-sm font-black text-white shadow-[var(--shadow-cta)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 shrink-0"
          >
            <WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5 text-white fill-current shrink-0" />
            <span className="font-display uppercase tracking-wide">
              <span className="sm:hidden">FREE DIAGNOSIS ➔</span>
              <span className="hidden sm:inline">FREE 15-MIN DIAGNOSIS ➔</span>
            </span>
          </a>

          <nav
            aria-label="Social media links"
            className="hidden md:flex items-center gap-1 border-l border-border/70 pl-2 sm:pl-3"
          >
            {headerSocialLinks.map(({ network, label, title, href, Icon }) => (
              <a
                key={network}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={title}
                aria-label={label}
                onClick={() =>
                  network === "whatsapp"
                    ? track("whatsapp_click", { location: "header_social" })
                    : track("social_click", { network, location: "header" })
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-secondary/40 transition-colors"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </nav>
        </div>
      </div>

      <nav
        aria-label="Social media links"
        className="flex md:hidden items-center justify-end gap-2 border-t border-border/50 bg-background/90 px-4 py-1.5"
      >
        <span className="text-[11px] font-semibold text-muted-foreground">
          Follow us
        </span>
        <div className="flex items-center gap-1.5">
          {headerSocialLinks.map(({ network, label, title, href, Icon }) => (
            <a
              key={network}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              title={title}
              aria-label={label}
              onClick={() =>
                network === "whatsapp"
                  ? track("whatsapp_click", { location: "header_social_mobile" })
                  : track("social_click", { network, location: "header_mobile" })
              }
              className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-secondary/40 transition-colors"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

