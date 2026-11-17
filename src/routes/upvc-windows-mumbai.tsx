import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

const title = "uPVC Windows in Powai, Mumbai | Supply, Fitting & Repair";
const description =
  "uPVC sliding & casement windows and doors supplied, fitted and repaired in Powai, Chandivali, Vikhroli, Kanjurmarg, Bhandup & Mulund. Price on WhatsApp.";

const sections = [
  {
    h2: "What Are uPVC Windows?",
    body: [
      "uPVC (unplasticised PVC) windows have a strong, rigid plastic frame with steel reinforcement inside. They do not rust, rot or need painting, and their multi-chamber frames and rubber gaskets seal tightly, which keeps out rain, dust and traffic noise better than ordinary single-glass windows.",
      "In Mumbai flats, uPVC windows are popular for bedrooms facing busy roads, sea-facing homes where salt air damages metal, and anyone who wants a low-maintenance window that seals well in the monsoon.",
    ],
  },
  {
    h2: "uPVC Sliding Windows, Casement Windows & Doors",
    body: [
      "uPVC sliding windows: 2-track and 3-track sliding windows, with a mosquito net track if you want one. The most common choice for Mumbai bedrooms and halls.",
      "uPVC casement windows: open outward on hinges and seal very tightly. Good for noise reduction and for kitchens and bathrooms.",
      "uPVC doors: sliding balcony doors and openable doors with multi-point locks.",
      "Soundproof uPVC windows: uPVC frames with laminated or double-glazed (DGU) glass for flats near highways, metro lines and construction.",
    ],
  },
  {
    h2: "uPVC vs Aluminium Windows",
    body: [
      "uPVC seals tighter and insulates better against noise and heat, and it never corrodes. Aluminium is slimmer, stronger for very large openings and available in more colours and finishes. We supply and fit both, so we will tell you honestly which suits your flat after seeing a photo.",
    ],
  },
  {
    h2: "uPVC Window Repair",
    body: [
      "We also repair existing uPVC windows: broken handles and locks, worn sliding rollers, hard-to-slide or dropped sashes, torn rubber gaskets that let in rain and noise, and cracked glass.",
    ],
  },
  {
    h2: "uPVC Windows Price in Mumbai",
    body: [
      "We do not publish a fixed uPVC window price because it changes with every window. It depends on the size, sliding or casement style, profile, glass type (single, toughened, laminated or double glazed), hardware and whether old windows need to be removed.",
      "Send a photo of the window opening on WhatsApp with the rough width and height. We confirm the exact price on WhatsApp before the measurement visit.",
    ],
  },
] as const;

const faqs = [
  {
    q: "Do you supply and install new uPVC windows?",
    a: "Yes. We supply and install uPVC sliding windows, casement windows and doors, including soundproof uPVC windows with laminated or double-glazed glass.",
  },
  {
    q: "What is the uPVC window price in Mumbai?",
    a: "It depends on the size, style, profile, glass and hardware, so we do not list a fixed rate. Send a photo with the rough size on WhatsApp and we confirm the exact price there.",
  },
  {
    q: "Are uPVC windows better than aluminium windows?",
    a: "uPVC seals better against noise, rain and heat and never rusts. Aluminium is slimmer and better for very large openings. We fit both and will recommend the right one for your flat.",
  },
  {
    q: "Can you repair my existing uPVC window?",
    a: "Yes. We replace uPVC window handles, locks, rollers, gaskets and glass, and fix sashes that are hard to slide or have dropped.",
  },
  {
    q: "Do uPVC windows reduce noise?",
    a: "Yes. uPVC frames with tight gaskets reduce noise well, and with laminated or double-glazed glass they make a big difference for rooms facing busy roads.",
  },
  {
    q: "Do you install uPVC windows in Powai and nearby areas?",
    a: "Yes. We are based at IIT Market, Powai and install uPVC windows across Hiranandani, Chandivali, Saki Vihar, Vikhroli, Ghatkopar, Kanjurmarg, Bhandup and Mulund.",
  },
] as const;

export const Route = createFileRoute("/upvc-windows-mumbai")({
  head: () =>
    serviceHead({
      title,
      description,
      path: "/upvc-windows-mumbai",
      serviceName: "uPVC Windows",
      faqs,
    }),
  component: Page,
});

function Page() {
  return (
    <ServicePage
      content={{
        h1: "uPVC Windows & Doors in Mumbai: Supply, Installation & Repair",
        intro:
          "Want windows that never rust, seal out monsoon rain and cut traffic noise? We supply and install uPVC sliding windows, casement windows and doors, including soundproof uPVC with double-glazed glass, and we repair existing uPVC windows too.",
        signs: [
          "Old aluminium or wooden windows leaking in the monsoon",
          "Traffic, metro or construction noise coming into the bedroom",
          "Sea-facing flat where metal frames and hardware keep rusting",
          "Existing uPVC window handle, lock or roller broken",
          "Renovating and want low-maintenance windows that seal tightly",
        ],
        photoTip:
          "Send a photo of the full window opening from inside, mention the floor number and the rough width and height, and tell us if noise or leakage is the main problem.",
        whatsappMessage: "Hi, I need uPVC windows in Mumbai. Sending a photo of the window opening.",
        locationKey: "service_upvc_windows_mumbai",
        sections,
        areaKeyword: "uPVC Windows",
        faqs,
      }}
    />
  );
}
