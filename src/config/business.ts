/**
 * CENTRAL BUSINESS CONFIGURATION
 * Change these values in one place — every button, link and text updates.
 */

export const business = {
  // Business details
  name: "Vishwakarma Windows",
  // Other names the same business uses (Google Business Profile, review replies).
  alternateNames: ["Vishwa Windows", "Vishwakarma Furnitures", "Vishwakarma Works"],
  founder: "Sumit Vishwakarma",
  tagline: "Show Us The Problem.",
  siteUrl: "https://vishwawindows.com",
  googleAnalyticsId: "G-SGTEKGVKG5",

  whatsappNumber: "919004515924",
  // Phone number used for the CALL NOW buttons
  phone: "+91 90045 15924",
  phoneHref: "tel:+919004515924",
  // International format for structured data (schema.org telephone).
  phoneE164: "+919004515924",
  // Square logo for structured data.
  logoPath: "/favicon-512x512.png",

  // Leave address empty until it is verified. Empty = not shown.
  address: "Shop no S/159/160 IIT MARKET, Near IIT Mumbai College, Jyotiba Phule Nagar, Powai, Mumbai 400076",
  // Paste the Google Business Profile short link here once the listing is live
  // (looks like https://g.page/r/XXXXXXXX or https://maps.app.goo.gl/XXXXXXXX).
  googleBusinessProfileUrl: "https://share.google/27mPvbYlLW7SoJ3rP",
  // Shown until the profile link above is added.
  googleMapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Vishwa+Windows+IIT+Market+Powai+Mumbai",
  // Leave empty until the real working hours are confirmed. Empty = not shown.
  hours: "",

  primaryArea: "Mumbai",
  areaLine: "Serving Powai, Chandivali, Vikhroli, Ghatkopar, Kanjurmarg, Bhandup & Mulund",

  // Must match the service areas listed on the Google Business Profile.
  serviceAreas: [
    "Powai",
    "Hiranandani Gardens",
    "Chandivali",
    "Saki Vihar",
    "Vikhroli East",
    "Ghatkopar",
    "Kanjurmarg East",
    "Kanjurmarg West",
    "Bhandup East",
    "Bhandup West",
    "Mulund",
  ],
} as const;

/** Schema.org PostalAddress for the real workshop. Used in all structured data. */
export const businessPostalAddress = {
  "@type": "PostalAddress",
  streetAddress: "Shop no S/159/160 IIT Market, Near IIT Mumbai College, Jyotiba Phule Nagar",
  addressLocality: "Powai, Mumbai",
  addressRegion: "Maharashtra",
  postalCode: "400076",
  addressCountry: "IN",
} as const;

export const whatsappMessages = {
  default:
    "Hi, I have a window problem in Mumbai. I am sending a photo/video of the problem. Please help me understand what may be wrong and what I should do next.",
  area:
    "Hi, I want to check if you serve my area in Mumbai. I have a window problem and I will send a photo.",
} as const;

/** Build a wa.me link with a pre-filled message. */
export function whatsappLink(message: string = whatsappMessages.default) {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const problems = [
  { title: "Sliding Glass Door Not Moving", desc: "Lifting a heavy balcony door with both hands just to walk out? Ruining your back every day." },
  { title: "Window Won't Slide Or Jammed", desc: "Stuck halfway? Pushing with all your strength and worrying the glass panel might shatter." },
  { title: "Crushed Rollers & Screeching Sound", desc: "Horrible grinding noise every time you touch it. Flattened wheels are cutting into the track." },
  { title: "Bent Track Or Window Jumping Off", desc: "Track is dented, warped, or full of grime. Window wobbles and jumps off the channel." },
  { title: "Broken Lock, Latch Or Handle", desc: "Can't lock it securely at night? Or broken handles cutting your fingers every time you pull." },
  { title: "Cracked Or Broken Window Glass", desc: "Dangerous safety hazard waiting to fall, especially in high-rise winds and around kids." },
  { title: "Monsoon Rain Leakage & Drafts", desc: "Water pooling on the sill during heavy Mumbai rains, or expensive AC cooling escaping." },
  { title: "Loud Street Traffic & Rattling Noise", desc: "Traffic horns and construction noise keeping you awake. Single glass window rattles in the wind." },
  { title: "Torn Mosquito Net Or Bird Menace", desc: "Mosquitoes entering your home every evening, or pigeons nesting on your balcony tracks." },
  { title: "Kitchen Exhaust Duct Or Ventilator", desc: "Chimney duct won't fit through the glass, or bathroom ventilator louvers need repair." },
  { title: "Heavy Domal Sliding Door Issues", desc: "Heavy luxury Domal panel tilted, dragging on the marble frame, or extremely stiff to slide." },
  { title: "Need Brand New Custom Windows", desc: "Old wooden/iron frames are rusted. Want brand new Jindal aluminium sliding windows custom fitted." },
] as const;

export const serviceCategories = [
  {
    category: "Core Window & Door Repairs",
    items: [
      { name: "Sliding Glass Door Repair Mumbai", path: "/sliding-door-repair-powai", desc: "Looking for sliding glass door repair near me? Heavy balcony door stuck, off-track, or dragging? We fix it fast." },
      { name: "Aluminium Sliding Window Repair", path: "/sliding-window-repair-powai", desc: "Trouble opening or closing? We fix jammed sliding windows and window sliders instantly. Send a photo for quick diagnosis." },
      { name: "Aluminium Window Repair", path: "/aluminium-window-repair-powai", desc: "Repair for aluminium sliding and Domal windows: rollers, corner joints, rubber and fittings, without replacing the frame." },
      { name: "Sliding Window Roller & Wheels Replacement", path: "/window-roller-repair-powai", desc: "We provide sliding window wheels replacement, new rollers for sliding glass doors, and track repair to restore effortless sliding." },
      { name: "Sliding Window Track Repair", path: "/window-track-repair-powai", desc: "Bent, worn or dirty bottom tracks repaired or replaced so shutters stop jumping off and slide smoothly." },
      { name: "Lock & Latch Replacement", path: "/window-lock-repair-powai", desc: "Replace sliding glass door locks, aluminium latches and handles for smooth & secure operation." },
      { name: "Window Glass Replacement", path: "/window-glass-replacement-powai", desc: "Cracked or broken sliding door glass repair and window glass pane replacement with safe cleanup." },
      { name: "Glass Shop & Toughened Glass", path: "/glass-shop-powai", desc: "Window glass, toughened (tuffen) glass, frosted bathroom glass and mirrors cut to size and fitted from our IIT Market, Powai workshop." },
      { name: "Window Alignment & Maintenance", path: "/window-alignment-maintenance-mumbai", desc: "Perfect alignment for smooth operation, track degreasing, and complete servicing for effortless glide." },
    ]
  },
  {
    category: "Specialty Upgrades & Installations",
    items: [
      { name: "Soundproof & Double Glazed Windows", path: "/soundproof-window-upgrades-mumbai", desc: "Improve noise insulation with acoustic double glass. Sleep peacefully without traffic or monsoon noise." },
      { name: "Domal & Slim Domal Windows", path: "/domal-window-repair-mumbai", desc: "New Domal and slim Domal sliding windows and doors made to size, plus Domal bearing, lock and track repair." },
      { name: "Invisible Grills For Balconies & Windows", path: "/invisible-grills-mumbai", desc: "SS316 marine-grade stainless steel invisible grills for high-rise balconies and windows. Child-safe, rust-proof and keeps your open view." },
      { name: "Pigeon Net Installation", path: "/pigeon-net-installation-mumbai", desc: "UV-stabilized pigeon & bird nets for balconies, windows, AC ducts and building shafts. Stops nesting and droppings for good." },
      { name: "Balcony Safety Nets", path: "/safety-nets-installation-mumbai", desc: "Child and pet safety nets for balconies, windows and ducts, plus anti-bird spikes." },
      { name: "Mosquito Net For Windows & Balcony", path: "/mosquito-net-sliding-window-mumbai", desc: "Sliding, pleated, magnetic and fixed insect mesh for windows, balcony doors and open balconies." },
      { name: "Rubber, Gasket & Silicone Sealing", path: "/rubber-gasket-sealing-mumbai", desc: "Stop water leakage, drafts & black dust. High-durability EPDM rubber seals and monsoon waterproofing." },
      { name: "Aluminium Partition & Shutter Repair", path: "/aluminium-partition-repair-mumbai", desc: "Fix loose, jammed or damaged commercial office partitions, floor springs, and aluminium frames." },
      { name: "Custom Window Modification", path: "/custom-window-modification-mumbai", desc: "Upgrade old windows with custom sizing, extra mosquito tracks, and modern security hardware." },
    ]
  },
  {
    category: "New Window Fabrication & Installation",
    items: [
      { name: "Brand New Aluminium Sliding Windows", path: "/new-window-installation-mumbai", desc: "Custom designed, fabricated & installed from our Powai workshop. High-grade Jindal aluminium, smooth-glide rollers, and premium powder-coated finishes." },
      { name: "uPVC Windows & Doors", path: "/upvc-windows-mumbai", desc: "uPVC sliding and casement windows and doors supplied, installed and repaired, including soundproof uPVC with double-glazed glass." },
      { name: "New Domal & Slim Profile Systems", path: "/domal-window-repair-mumbai", desc: "Heavy-duty luxury Domal sliding systems for high-rises and large balcony openings. Maximum wind resistance and acoustic sound isolation." },
      { name: "Aluminium Doors & Bathroom Doors", path: "/aluminium-door-installation-mumbai", desc: "Waterproof aluminium bathroom doors, sliding & swing glass doors and balcony doors, custom fabricated and installed." },
      { name: "Bathroom Windows & Exhaust Fan Ventilators", path: "/bathroom-window-mumbai", desc: "Aluminium bathroom windows, louvre ventilators, frosted glass and exhaust fan panels for damp-free washrooms." },
      { name: "Shower & Bathroom Glass Partitions", path: "/glass-partition-mumbai", desc: "Toughened glass shower partitions, bathroom separators and sliding glass shower doors with rust-free fittings." },
      { name: "Glass Balcony Railings", path: "/glass-balcony-railing-mumbai", desc: "Toughened glass balcony railings and handrails with rust-free SS fittings for balconies, terraces and staircases." },
      { name: "Aluminium Kitchen Cupboards", path: "/aluminium-kitchen-cupboard-mumbai", desc: "Waterproof, termite-proof aluminium kitchen cabinets, trolleys and utility cupboards made to measure." },
      { name: "Aluminium & Glass Office Partitions", path: "/aluminium-partition-installation-mumbai", desc: "New aluminium and toughened glass partitions, cabins and room dividers for offices, shops and homes." },
      { name: "French Windows, Sliding Folding Doors & Balcony Enclosures", path: "/french-windows-mumbai", desc: "Transform your balcony or living space with full-height floor-to-ceiling glass, custom partitions, and sliding folding systems." },
      { name: "Double-Glazed Soundproof Window Installation", path: "/soundproof-window-upgrades-mumbai", desc: "Brand new acoustic double-glazed (DGU) window systems engineered to eliminate 80%+ of Mumbai traffic and street noise." },
    ]
  }
] as const;

export const problemOptions = [
  "Need Brand New Windows / Installation",
  "Sliding door problem",
  "Window stuck",
  "Won't slide",
  "Roller / Track problem",
  "Lock / Handle broken",
  "Broken glass",
  "Need Soundproofing",
  "Need Invisible Grill",
  "Need Pigeon Net",
  "Need Mosquito Net",
  "Need Aluminium Door / Partition",
  "Other",
] as const;

export const faqs = [
  {
    q: "A local mistri told me I must replace the whole window for ₹20,000. Is that true?",
    a: "95% of the time, NO. When your window gets stuck or screechy, the aluminium frame inside your wall is completely fine! Only the cheap bottom nylon wheels have crushed, or dirt has clogged the track. Replacing just the wheels and bearings in 45 minutes restores 1-finger glide and saves you ₹15,000+ in cold hard cash.",
  },
  {
    q: "How much will my repair cost? Are there any hidden fees?",
    a: "Zero hidden fees. Costs depend on whether it's a standard bedroom window or a heavy 70kg balcony sliding door. When you send a 5-second video on WhatsApp, our technicians see the exact roller size and give you an upfront, fixed price before visiting. What we quote is what you pay.",
  },
  {
    q: "Do you give a warranty on repairs and installations?",
    a: "Yes. Every repair and installation comes with a 6-month warranty on parts and work.",
  },
  {
    q: "What if you come to my house and cannot fix the problem?",
    a: "You pay ₹0. Zero. Nada. We operate on a strict 'No Fix, No Fee' guarantee. If our technicians cannot get your sliding window or door to glide smoothly, you do not owe us a single rupee for the visit. All the risk is on us.",
  },
  {
    q: "I don't know what's broken or what technical words to use. How do I get help?",
    a: "You don't need any technical words at all. Forget terms like 'tandem rollers' or 'interlock'. Just point your phone, take a 5-second video or photo of the problem, and send it to our WhatsApp. We will diagnose it and tell you exactly what's wrong within 5 minutes.",
  },
  {
    q: "Will the repair make a mess, break tiles, or leave cement dust in my home?",
    a: "Zero civil mess. We are precision hardware restoration specialists, not wall-breakers. We lift the sliding shutter, replace the worn-out rollers, service the track, and put it right back. The entire job takes 45 minutes with no broken tiles, no cement, and no dust on your furniture.",
  },
  {
    q: "Which areas in Mumbai do you cover, and how quickly can you visit?",
    a: "We provide doorstep service across Powai, Hiranandani, Chandivali, Saki Vihar, Vikhroli East, Ghatkopar, Kanjurmarg, Bhandup and Mulund — all close to our IIT Market, Powai workshop. Because our service vans carry heavy-duty replacement parts, we offer same-day doorstep visits. Message us early to lock in today's slot.",
  },
  {
    q: "Do you install invisible grills and pigeon nets?",
    a: "Yes. We install SS316 stainless steel invisible grills and UV-stabilized pigeon nets for balconies, windows and AC ducts across Powai and Mumbai. Send a photo of the balcony or window on WhatsApp and we will share the measurement visit slot and a per sq. ft. quote.",
  },
  {
    q: "What if I actually need brand new windows or soundproof glass?",
    a: "We do that too! If you are renovating or your old wooden/iron frames are completely rusted, we custom-fabricate brand new Jindal Aluminium, luxury Domal sliding systems, and acoustic soundproof DGU glass directly from our Powai workshop.",
  },
] as const;
