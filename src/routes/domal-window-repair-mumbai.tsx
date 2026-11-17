import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

const title = "Domal Windows in Mumbai | Domal Sliding Window & Slim Domal";
const description =
  "Domal sliding windows, slim Domal and Domal doors made in our Powai workshop and fitted in Powai, Chandivali, Kanjurmarg & nearby. Repairs too. Price on WhatsApp.";

const sections = [
  {
    h2: "What Is a Domal Window?",
    body: [
      "A Domal window is a heavy-duty aluminium sliding window made from wider, thicker Domal sections with high-capacity bearings. It carries larger and heavier glass than a normal sliding window, slides smoothly and handles strong wind, which is why it is the most popular choice for new flats and renovations in Mumbai high-rises.",
    ],
  },
  {
    h2: "Domal Sliding Windows",
    body: [
      "We make 2-track Domal sliding windows, and 3-track Domal windows with a dedicated mosquito net track, to the exact size of your opening.",
      "Choose toughened, frosted, laminated or double glazed glass, and powder-coated finishes such as white, black or grey.",
    ],
  },
  {
    h2: "Slim Domal Windows",
    body: [
      "Slim Domal uses the same strong Domal system with thinner interlocks, so you see more glass and less frame. It suits living rooms and balconies where you want a wide, modern view.",
    ],
  },
  {
    h2: "Domal Sliding Doors for Balconies",
    body: [
      "Domal sliding doors handle large, heavy glass panels for balcony and terrace openings. With good bearings and a multipoint lock they glide easily and lock securely.",
    ],
  },
  {
    h2: "Domal Section Windows: Jindal and Other Sections",
    body: [
      "Domal windows are made from extruded aluminium Domal sections. We fabricate with quality sections, including Jindal aluminium, in our IIT Market, Powai workshop. Tell us if you want a specific section or brand and we will match it.",
    ],
  },
  {
    h2: "Domal Window vs Normal Aluminium Sliding Window",
    body: [
      "A normal aluminium sliding window uses lighter sections and suits regular bedroom and kitchen windows.",
      "A Domal window uses heavier, wider sections and high-capacity bearings, so it can carry larger, heavier glass. It suits big balcony openings and high-rise flats facing strong wind.",
      "Slim Domal gives the same strength with thinner interlocks, so you see more glass and less frame.",
    ],
  },
  {
    h2: "Domal Window Price in Mumbai",
    body: [
      "We do not publish a fixed Domal window price. It depends on the size, Domal section, number of tracks, glass type, finish and hardware.",
      "Send a photo of the opening on WhatsApp with the rough width and height. We confirm the exact price on WhatsApp before the measurement visit.",
    ],
  },
  {
    h2: "Domal Window Repair",
    body: [
      "Domal windows need Domal-compatible bearings and locks. Generic rollers fail quickly under their weight. We replace bearings, multipoint locks, guide tracks, brushes and gaskets with matching parts.",
    ],
  },
] as const;

const faqs = [
  {
    q: "Do you make and install new Domal windows?",
    a: "Yes. We make Domal and slim Domal sliding windows and doors to size in our Powai workshop and install them in your flat.",
  },
  {
    q: "What is the Domal window price in Mumbai?",
    a: "It depends on the size, section, tracks, glass and finish, so we do not list a fixed rate. Send a photo with the rough size on WhatsApp and we confirm the exact price there.",
  },
  {
    q: "What is the difference between Domal and slim Domal?",
    a: "Both use strong Domal sections. Slim Domal has thinner interlocks, so you get more glass and a more modern look.",
  },
  {
    q: "Can I get a mosquito net with a Domal window?",
    a: "Yes. A 3-track Domal window has a dedicated track for a sliding mosquito net shutter.",
  },
  {
    q: "Can Domal windows be soundproof?",
    a: "Yes. With laminated or double glazed glass and good seals, Domal windows reduce outside noise well.",
  },
  {
    q: "Is a Domal window good for high-rise flats?",
    a: "Yes. Its heavier sections and bearings handle large glass and wind pressure better than normal sliding windows.",
  },
  {
    q: "Why is my Domal sliding door so heavy?",
    a: "Usually the bearings are worn or the track is dirty. Replacing them with Domal-grade bearings restores smooth sliding.",
  },
  {
    q: "Is there a warranty on Domal window work?",
    a: "Yes. New windows and repairs come with a 6-month warranty on parts and work.",
  },
] as const;

export const Route = createFileRoute("/domal-window-repair-mumbai")({
  head: () =>
    serviceHead({
      title,
      description,
      path: "/domal-window-repair-mumbai",
      serviceName: "Domal Windows",
      faqs,
    }),
  component: Page,
});

function Page() {
  return (
    <ServicePage
      content={{
        h1: "Domal Windows in Mumbai: Domal Sliding Windows, Slim Domal & Repair",
        intro:
          "Renovating or replacing old windows? We make Domal and slim Domal sliding windows and balcony doors to size in our Powai workshop, with 2 or 3 tracks, your choice of glass and colour, and fit them in your flat. We also repair existing Domal windows with proper Domal-grade bearings and locks.",
        signs: [
          "Renovating your flat and want strong, modern sliding windows",
          "Old wooden or iron windows rusting, leaking or rattling",
          "Large balcony opening that needs heavy glass and smooth sliding",
          "Want a built-in mosquito net track or soundproof glass",
          "Existing Domal door dragging, heavy or not locking",
        ],
        photoTip:
          "For new windows, send a photo of the opening and the rough width and height. For repairs, send a photo of the bottom track and lock, or a short video of the window sliding.",
        whatsappMessage:
          "Hi, I need Domal windows in Mumbai. Sending a photo of the window opening.",
        locationKey: "service_domal",
        sections,
        areaKeyword: "Domal Windows",
        faqs,
      }}
    />
  );
}
