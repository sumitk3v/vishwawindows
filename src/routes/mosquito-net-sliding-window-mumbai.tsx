import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

const title = "Mosquito Net for Windows & Balcony in Powai, Mumbai";
const description =
  "Mosquito net for windows, sliding windows & balconies in Powai and nearby: sliding, pleated, magnetic and fixed mesh. Send a photo on WhatsApp for the price.";

const sections = [
  {
    h2: "Mosquito Net for Windows: Options We Fit",
    body: [
      "Sliding mosquito net shutter: an extra aluminium shutter with fine insect mesh that slides in its own track, the most common sliding window net in Mumbai.",
      "Pleated mosquito net: a folding mesh that opens and closes like an accordion, ideal for balcony doors and French windows.",
      "Fixed mesh: fitted permanently on windows that you rarely open.",
      "Mesh replacement: new mesh on old torn or rusted mosquito net shutters.",
    ],
  },
  {
    h2: "Magnetic Mosquito Net for Windows & Doors",
    body: [
      "A magnetic mosquito net has a mesh panel held on the frame with magnetic strips, so it can be taken off for cleaning and put back in seconds. It suits casement windows, bathroom windows and doors where a sliding shutter will not fit.",
    ],
  },
  {
    h2: "Mosquito Net for Doors",
    body: [
      "Magnetic mosquito net for doors: a mesh curtain with magnets down the middle that closes by itself after you walk through. Good for kitchen and utility doors.",
      "Pleated or sliding mosquito net doors: an aluminium frame mosquito net door fitted to balcony and main doors, so you can keep the door open in the evening.",
    ],
  },
  {
    h2: "Mosquito Net for Balcony",
    body: [
      "For open balconies we fit a full insect mesh enclosure on an aluminium frame, or a pleated mesh door at the balcony entrance, so you can keep the balcony door open in the evening. If pigeons are also a problem, we can combine it with a pigeon net.",
    ],
  },
  {
    h2: "Sliding Mosquito Net & Pleated (Foldable) Mosquito Net",
    body: [
      "Sliding mosquito net: an aluminium mesh shutter in its own track, added to 2-track windows or built into new 3-track windows.",
      "Pleated or foldable mosquito net: a folding insect mesh that slides sideways and folds away, ideal for large balcony doors and French windows.",
    ],
  },
  {
    h2: "Mosquito Net for Windows Price in Mumbai",
    body: [
      "We do not publish a fixed mosquito net price. It depends on the window or balcony size, the type (sliding, pleated, magnetic or fixed), whether a new track is needed and the mesh quality.",
      "Send a photo of the window and its bottom track on WhatsApp. We confirm the exact price there before visiting.",
    ],
  },
] as const;

const faqs = [
  {
    q: "Can you add a mosquito net to a 2-track sliding window?",
    a: "Yes. We can add an extra track for a sliding mosquito net shutter or fit a pleated or fixed mesh instead.",
  },
  {
    q: "What is the price of a mosquito net for windows?",
    a: "It depends on the size, the net type and whether a new track is needed, so we do not list a fixed rate. Send a photo on WhatsApp and we confirm the exact price there.",
  },
  {
    q: "Do you fit magnetic mosquito nets?",
    a: "Yes. Magnetic mosquito nets suit casement and bathroom windows and doors where a sliding shutter will not fit. They come off easily for cleaning.",
  },
  {
    q: "Do you fit mosquito nets for doors?",
    a: "Yes. We fit magnetic mosquito nets for kitchen and utility doors, and pleated or sliding aluminium frame mosquito net doors for balcony and main doors.",
  },
  {
    q: "Do you install mosquito nets near me in Powai?",
    a: "We are based at IIT Market, Powai and fit mosquito nets in Powai, Hiranandani, Chandivali, Saki Vihar, Vikhroli, Ghatkopar, Kanjurmarg, Bhandup and Mulund.",
  },
  {
    q: "Can you put a mosquito net on my balcony?",
    a: "Yes. We fit a full insect mesh on an aluminium frame across the balcony, or a pleated mesh door at the balcony entrance.",
  },
  {
    q: "Do you replace torn mosquito mesh?",
    a: "Yes. We replace torn or rusted mesh on existing aluminium mosquito net shutters.",
  },
] as const;

export const Route = createFileRoute("/mosquito-net-sliding-window-mumbai")({
  head: () =>
    serviceHead({
      title,
      description,
      path: "/mosquito-net-sliding-window-mumbai",
      serviceName: "Mosquito Net For Windows & Balcony",
      faqs,
    }),
  component: Page,
});

function Page() {
  return (
    <ServicePage
      content={{
        h1: "Mosquito Net for Windows, Sliding Windows & Balcony in Mumbai",
        intro:
          "Mosquitoes come in every evening the moment you open a window. We fit mosquito mesh to your existing aluminium sliding windows. We can add a third track for a sliding mesh shutter, fit pleated mesh to balcony doors, or replace torn and rusted mesh on your current shutters.",
        signs: [
          "Can't open windows in the evening because of mosquitoes",
          "Existing mesh torn, rusted or coming out of the frame",
          "2-track sliding window with no space for a mesh shutter",
          "Large balcony door that needs a pleated or roll-up mesh",
          "Want insect protection without blocking light and air",
        ],
        photoTip:
          "Send a photo of the full window and a close-up of the bottom track so we can see how many tracks you have.",
        whatsappMessage:
          "Hi, I need a mosquito net for my sliding window in Mumbai. Sending a photo.",
        locationKey: "service_mosquito_net_sliding_window_mumbai",
        sections,
        areaKeyword: "Mosquito Net for Windows",
        faqs,
      }}
    />
  );
}
