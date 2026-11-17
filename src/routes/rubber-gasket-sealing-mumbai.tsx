import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

const title = "Window Leakage Repair & Waterproofing in Mumbai | Gasket";
const description =
  "Window leaking in the rain? We replace window rubber gaskets and brushes and reseal with silicone to stop window water leakage, dust and wind noise in Powai & nearby areas.";

const sections = [
  {
    h2: "Why Windows Leak in the Monsoon",
    body: [
      "Windows leak when the rubber gasket around the glass dries out, the interlock brushes wear down, drain holes get blocked or the silicone around the frame cracks. Heavy Mumbai rain then pushes water inside along the sill.",
    ],
  },
  {
    h2: "How We Stop Window Leakage",
    body: [
      "Replacing the EPDM rubber gasket and beading around the glass.",
      "New wool-pile brushes on the interlock and sides.",
      "Clearing the track drain holes so water flows out.",
      "Removing old silicone and resealing the frame with weatherproof silicone.",
    ],
  },
  {
    h2: "Signs Your Window Seals Need Replacing",
    body: [
      "Water comes in around the glass or frame during heavy rain.",
      "Rubber around the glass is cracked, hard or coming out.",
      "Black dust keeps collecting near the window.",
      "Wind whistles through the window and outside noise is louder than before.",
    ],
  },
] as const;

const faqs = [
  {
    q: "Can window leakage be fixed without replacing the window?",
    a: "Yes. In most cases new gaskets, brushes and silicone stop the leak completely.",
  },
  {
    q: "When should I do window waterproofing?",
    a: "Ideally before the monsoon, but we fix leaks in the rainy season too.",
  },
  {
    q: "What is a window gasket?",
    a: "A gasket is the rubber strip that holds the glass in the frame and seals the gaps. When it dries and cracks, water, dust and noise come in.",
  },
  {
    q: "Will new gaskets reduce dust and noise?",
    a: "Yes. New gaskets and seals close the gaps, which reduces dust, drafts and outside noise.",
  },
] as const;

export const Route = createFileRoute("/rubber-gasket-sealing-mumbai")({
  head: () =>
    serviceHead({
      title,
      description,
      path: "/rubber-gasket-sealing-mumbai",
      serviceName: "Rubber, Gasket & Silicone Sealing",
      faqs,
    }),
  component: Page,
});

function Page() {
  return (
    <ServicePage
      content={{
        h1: "Window Leakage Repair, Window Waterproofing & Rubber Gasket Replacement in Mumbai",
        intro:
          "Over time, sun exposure and Mumbai weather dry out rubber gaskets and shrink weatherpile brushes. We replace degraded EPDM rubber beadings and apply commercial-grade silicone weatherproofing to keep your home 100% leak-proof and dust-free.",
        signs: [
          "Rainwater seeping along window sills or bottom tracks during heavy monsoons",
          "Black dust and pollution constantly settling inside window frames",
          "Loud wind howling or whistling through window crevices",
          "Glass rattling inside the aluminium frame when wind blows",
          "Cracked, brittle, or missing rubber seal beadings",
        ],
        photoTip:
          "Send a photo showing the edge where the glass meets the frame, or where water/dust enters during rain.",
        whatsappMessage:
          "Hi, I have window water seepage/dust sealing issues in Mumbai. Sending photos for gasket and silicone sealing.",
        locationKey: "service_gasket_sealing",
        sections,
        areaKeyword: "Window Leakage Repair",
        faqs,
      }}
    />
  );
}
