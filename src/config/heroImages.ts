/**
 * Hero image for each service and area page, keyed by page path.
 * Real job / workshop photos only. Pages not listed use `defaultHeroImage`.
 */
import slidingWindowRepair from "@/assets/images/new images/sliding-window-repair-mumbai.jpg";
import aluminiumBedroomWindow from "@/assets/images/aluminium-sliding-window-bedroom-mumbai.jpeg";
import balconyDoorHighrise from "@/assets/images/balcony-sliding-door-repair-highrise-mumbai.webp";
import rollerBearing from "@/assets/images/sliding-window-bearing-roller-replacement.jpg";
import highriseWindowRepair from "@/assets/images/mumbai-highrise-sliding-window-repair.jpg";
import lockHandle from "@/assets/images/sliding-window-lock-handle-hardware.jpg";
import damagedGlass from "@/assets/images/poster-damaged-window-glass-replacement-mumbai.jpg";
import soundproofDomal from "@/assets/images/soundproof-domal-sliding-window-mumbai.webp";
import domalGlide from "@/assets/images/domal-sliding-window-glide-closeup.jpg";
import highriseNet from "@/assets/images/highrise-balcony-pigeon-net-mumbai.webp";
import gasket from "@/assets/images/window-glass-sealing-gasket-materials.jpg";
import officePartition2 from "@/assets/images/office-aluminium-partition-mumbai-2.webp";
import kitchenExhaust from "@/assets/images/kitchen-window-exhaust-fan-mumbai-1.webp";
import livingRoomWindow1 from "@/assets/images/aluminium-sliding-window-living-room-mumbai-1.webp";
import livingRoomWindow2 from "@/assets/images/aluminium-sliding-window-living-room-mumbai-2.webp";
import invisibleGrill1 from "@/assets/images/invisible-grill-balcony-mumbai-1.webp";
import invisibleGrill3 from "@/assets/images/invisible-grill-balcony-mumbai-3.webp";
import blackBalconyDoor from "@/assets/images/new images/black-aluminium-sliding-balcony-door-mumbai.jpg";
import pigeonNetBalcony from "@/assets/images/new images/pigeon-net-for-balcony-mumbai.jpg";
import balconyPigeonNet from "@/assets/images/balcony-pigeon-net-installation-mumbai-1.webp";
import mosquitoNet from "@/assets/images/new images/mosquito-net-window-shutter-mumbai.jpg";
import bathroomDoor from "@/assets/images/new images/aluminium-bathroom-door-mumbai.jpg";
import officePartition1 from "@/assets/images/office-aluminium-partition-mumbai-1.webp";
import windowServicing from "@/assets/images/kitchen-aluminium-sliding-door-mumbai.webp";
import terraceGlass from "@/assets/images/new images/toughened-glass-terrace-railing-mumbai.jpg";
import louvreWindow from "@/assets/images/poster-louvre-shutter-window-installation-mumbai.jpg";
import showerPartition from "@/assets/images/shower-glass-partition-bathroom-mumbai.jpeg";
import glassRailing from "@/assets/images/new images/glass-balcony-railing-mumbai.jpeg";
import frameFabrication from "@/assets/images/aluminium-frame-fabrication-mumbai.jpg";
import upvcSoundproof from "@/assets/images/poster-soundproof-upvc-window-installation-mumbai.webp";
import technicians from "@/assets/images/highrise-sliding-window-repair-technicians-mumbai.webp";
import balconyDoor from "@/assets/images/balcony-sliding-door-repair-mumbai.webp";
import heroPoster from "@/assets/images/hero-sliding-window-pigeon-net-installation-mumbai.jpg";

export type HeroImage = { src: string; alt: string };

export const defaultHeroImage: HeroImage = {
  src: heroPoster,
  alt: "Sliding window repair and pigeon net installation by Vishwakarma Windows in Mumbai",
};

export const pageHeroImages: Record<string, HeroImage> = {
  // Service pages
  "/sliding-window-repair-powai": { src: slidingWindowRepair, alt: "Sliding window repair in a Powai flat" },
  "/aluminium-window-repair-powai": { src: aluminiumBedroomWindow, alt: "Aluminium sliding window repaired in a Mumbai bedroom" },
  "/sliding-door-repair-powai": { src: balconyDoorHighrise, alt: "Balcony sliding glass door repair in a Mumbai high-rise" },
  "/window-roller-repair-powai": { src: rollerBearing, alt: "Sliding window roller and bearing replacement" },
  "/window-track-repair-powai": { src: highriseWindowRepair, alt: "Sliding window track repair in a Mumbai high-rise" },
  "/window-lock-repair-powai": { src: lockHandle, alt: "Sliding window lock and handle hardware" },
  "/window-glass-replacement-powai": { src: damagedGlass, alt: "Damaged window glass being replaced" },
  "/soundproof-window-upgrades-mumbai": { src: soundproofDomal, alt: "Soundproof Domal sliding window in Mumbai" },
  "/domal-window-repair-mumbai": { src: domalGlide, alt: "Domal sliding window glide close-up" },
  "/safety-nets-installation-mumbai": { src: highriseNet, alt: "Balcony safety net on a Mumbai high-rise" },
  "/rubber-gasket-sealing-mumbai": { src: gasket, alt: "Window rubber gasket and sealing materials" },
  "/aluminium-partition-repair-mumbai": { src: officePartition2, alt: "Office aluminium partition repair" },
  "/custom-window-modification-mumbai": { src: kitchenExhaust, alt: "Kitchen window modified with exhaust fan" },
  "/new-window-installation-mumbai": { src: livingRoomWindow1, alt: "New aluminium sliding window in a Mumbai living room" },
  "/upvc-windows-mumbai": { src: upvcSoundproof, alt: "Soundproof uPVC window installation in Mumbai" },
  "/invisible-grills-mumbai": { src: invisibleGrill1, alt: "Invisible grill on a Mumbai balcony" },
  "/french-windows-mumbai": { src: blackBalconyDoor, alt: "Black aluminium sliding balcony door" },
  "/pigeon-net-installation-mumbai": { src: pigeonNetBalcony, alt: "Pigeon net installed on a balcony" },
  "/mosquito-net-sliding-window-mumbai": { src: mosquitoNet, alt: "Mosquito net shutter on a sliding window" },
  "/aluminium-door-installation-mumbai": { src: bathroomDoor, alt: "Aluminium bathroom door installed in Mumbai" },
  "/aluminium-partition-installation-mumbai": { src: officePartition1, alt: "Aluminium and glass office partition" },
  "/window-alignment-maintenance-mumbai": { src: windowServicing, alt: "Technician servicing an aluminium sliding window" },
  "/glass-shop-powai": { src: terraceGlass, alt: "Toughened glass fitted on a terrace" },
  "/bathroom-window-mumbai": { src: louvreWindow, alt: "Louvre shutter window installation" },
  "/glass-partition-mumbai": { src: showerPartition, alt: "Shower glass partition in a bathroom" },
  "/glass-balcony-railing-mumbai": { src: glassRailing, alt: "Glass balcony railing in Mumbai" },
  "/aluminium-kitchen-cupboard-mumbai": { src: frameFabrication, alt: "Aluminium frame fabrication in our Powai workshop" },

  // Area pages
  "/window-repair-powai-hiranandani": { src: technicians, alt: "Our technicians repairing a sliding window in a high-rise" },
  "/window-repair-chandivali-saki-vihar": { src: balconyDoor, alt: "Balcony sliding door repair" },
  "/window-repair-vikhroli-ghatkopar": { src: balconyPigeonNet, alt: "Balcony pigeon net installation" },
  "/window-repair-kanjurmarg-bhandup": { src: invisibleGrill3, alt: "Invisible grill on a high-rise balcony" },
  "/window-repair-mulund": { src: livingRoomWindow2, alt: "Aluminium sliding window in a living room" },
};

export function getHeroImage(path: string): HeroImage {
  return pageHeroImages[path] ?? defaultHeroImage;
}
