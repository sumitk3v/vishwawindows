import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

const title = "Soundproof Windows in Mumbai | Double Glazed & Noise Proof";
const description =
  "Soundproof, noise cancelling & double glazed windows for flats in Powai, Ghatkopar, Kanjurmarg & nearby. Aluminium or uPVC, new or upgraded. Price on WhatsApp.";

const sections = [
  {
    h2: "How Soundproof Windows Work",
    body: [
      "Soundproof windows (also called noise cancelling, noise proof or noise reduction windows) cut outside noise in three ways: heavier acoustic glass, an airtight frame, and good rubber seals. Most noise comes in through gaps and thin single glass, so sealing the gaps and upgrading the glass makes the biggest difference.",
      "This is the same idea behind sound insulation for windows: stop the air gaps, add mass to the glass, and separate the panes so sound cannot pass straight through.",
    ],
  },
  {
    h2: "Double Glazed Windows (DGU Glass)",
    body: [
      "A double glazed window has two panes of glass with a sealed air gap between them, called a DGU (double glazed unit). The gap breaks up sound and heat, so the room is quieter and stays cooler with the AC on.",
      "We fit double glazed glass in new aluminium and uPVC windows, and in many cases into existing window frames that are strong enough.",
    ],
  },
  {
    h2: "Laminated Acoustic Glass",
    body: [
      "Laminated glass has a plastic layer bonded between two sheets of glass. The layer damps vibration, so it is very good against low traffic rumble. It also holds together if the glass breaks, which makes it safer for high-rise windows.",
      "For the quietest result we combine laminated glass inside a double glazed unit.",
    ],
  },
  {
    h2: "Soundproof Sliding Windows vs Casement Windows",
    body: [
      "Sliding windows are the most common in Mumbai, but the gap where the two shutters meet lets noise through. We reduce this with tighter interlocks, brush and rubber seals, and heavier glass.",
      "Casement windows open on hinges and press against rubber gaskets when shut, so they seal tighter and block more noise. For a bedroom facing a main road, a casement or a well-sealed Domal sliding window gives the best result.",
    ],
  },
  {
    h2: "uPVC Soundproof Windows",
    body: [
      "uPVC frames have multiple chambers and press-fit gaskets, so they seal very tightly and are a strong choice for soundproofing. We supply and install uPVC soundproof windows with double glazed or laminated glass.",
    ],
  },
  {
    h2: "Upgrade Existing Windows or Install New",
    body: [
      "Upgrade: if your aluminium frame is in good condition, we can often fit acoustic or double glazed glass and new seals into it.",
      "New soundproof windows: for the best result we make new aluminium, Domal or uPVC windows with double glazed acoustic glass and fit them in your flat.",
    ],
  },
  {
    h2: "Where Soundproof Windows Help Most",
    body: [
      "Flats facing busy roads like LBS Marg, JVLR and the Eastern Express Highway, homes near metro lines and flyovers, and towers next to construction sites. Bedrooms and work-from-home rooms benefit the most.",
    ],
  },
  {
    h2: "Soundproof Windows Cost in Mumbai",
    body: [
      "We do not publish a fixed soundproof window price. It depends on the window size, glass type (laminated, double glazed or both), frame (aluminium, Domal or uPVC) and whether we upgrade your existing window or make a new one.",
      "Send a photo of the window on WhatsApp and tell us what noise bothers you. We recommend the right option and confirm the exact price on WhatsApp.",
    ],
  },
] as const;

const faqs = [
  {
    q: "Do soundproof windows really work?",
    a: "Yes. Laminated or double glazed acoustic glass in an airtight frame with good seals reduces traffic and street noise significantly.",
  },
  {
    q: "What is the difference between double glazed and laminated glass?",
    a: "Double glazed glass has two panes with a sealed air gap, which reduces noise and heat. Laminated glass has a plastic layer between two sheets, which damps low rumble and holds together if broken. Combining both gives the best soundproofing.",
  },
  {
    q: "Can you make my existing window soundproof?",
    a: "Often yes, by fitting acoustic or double glazed glass and new seals. If the frame is weak or very old, a new soundproof window works better.",
  },
  {
    q: "Are uPVC or aluminium soundproof windows better?",
    a: "uPVC seals very tightly and suits most bedrooms. Aluminium and Domal are slimmer and better for large openings. Both work well with double glazed glass. We recommend after seeing a photo.",
  },
  {
    q: "Will soundproof windows reduce my AC bill?",
    a: "Double glazed windows also insulate against heat, so rooms stay cooler and the AC works less.",
  },
  {
    q: "What is the cost of soundproof windows in Mumbai?",
    a: "It depends on the size, glass and frame, so we do not list a fixed rate. Send a photo on WhatsApp and we confirm the exact price there.",
  },
  {
    q: "Do you install soundproof windows near me?",
    a: "We are based at IIT Market, Powai and install soundproof windows in Powai, Hiranandani, Chandivali, Saki Vihar, Vikhroli, Ghatkopar, Kanjurmarg, Bhandup and Mulund.",
  },
] as const;

export const Route = createFileRoute("/soundproof-window-upgrades-mumbai")({
  head: () =>
    serviceHead({
      title,
      description,
      path: "/soundproof-window-upgrades-mumbai",
      serviceName: "Soundproof Windows",
      faqs,
    }),
  component: Page,
});

function Page() {
  return (
    <ServicePage
      content={{
        h1: "Soundproof Windows in Mumbai: Double Glazed & Noise Cancelling Windows",
        intro:
          "Traffic, metro or construction noise keeping you awake? We make bedrooms quieter with double glazed and laminated acoustic glass, airtight frames and new rubber seals, either by upgrading your existing windows or fitting new aluminium, Domal or uPVC soundproof windows. Cuts outside noise by up to 80%.",
        signs: [
          "Traffic horns, construction noise or metro sounds wake you up",
          "Wind whistling loudly through window gaps during the monsoon",
          "AC cooling escaping quickly, so electricity bills stay high",
          "Single thin glass vibrating under heavy traffic rumble",
          "Sliding window with no proper rubber seals or brush strips",
        ],
        photoTip:
          "Send one photo of the whole window and one close-up of the track and glass edge. Tell us what noise bothers you and which road or site it comes from.",
        whatsappMessage:
          "Hi, I want soundproof windows in Mumbai. I am sending a photo of my window. Please guide me on options and price.",
        locationKey: "service_soundproof",
        sections,
        areaKeyword: "Soundproof Windows",
        faqs,
      }}
    />
  );
}
