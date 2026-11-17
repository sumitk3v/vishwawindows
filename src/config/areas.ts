export type AreaDetail = {
  name: string;
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  commonIssues: string[];
  whatsappMessage: string;
  locationKey: string;
  /** Localities from the Google Business Profile that this page covers. */
  localities: string[];
  /** Housing societies we serve in this area. */
  popularComplexes: string[];
  /** Area-specific paragraphs shown on the area page. */
  localGuide: string[];
  /** Area-specific FAQs (also output as FAQPage structured data). */
  faqs: { q: string; a: string }[];
};

export const areasList: AreaDetail[] = [
  {
    name: "Powai & Hiranandani",
    slug: "window-repair-powai-hiranandani",
    path: "/window-repair-powai-hiranandani",
    title: "Window Repair in Powai & Hiranandani | Pigeon Net & Invisible Grill",
    description:
      "Window repair near me in Powai & Hiranandani: sliding window repair, pigeon net, invisible grill, mosquito net, glass & aluminium doors. Send a photo on WhatsApp for a free quote.",
    h1: "Window Repair, Pigeon Nets & Invisible Grills in Powai & Hiranandani",
    intro:
      "Stuck or noisy sliding windows in Hiranandani Gardens, Hiranandani Highland, Regent Hill, Lake Florence, L&T Elixir Reserve or L&T Emerald Isle? Send us a quick photo or video on WhatsApp for an upfront estimate and fast on-site repair.",
    commonIssues: [
      "Jammed heavy balcony sliding doors in high-rise towers",
      "Worn-out nylon rollers grinding on aluminium tracks",
      "Faulty latch locks and loose handles failing to seal",
      "Monsoon water seepage and whistling wind noise through gaps",
    ],
    whatsappMessage:
      "Hi, I live in Powai / Hiranandani and have a window/sliding door problem. I am sending a photo/video. Please give me an estimate.",
    locationKey: "area_powai_hiranandani",
    localities: ["Powai", "Hiranandani Gardens"],
    popularComplexes: ["Hiranandani Highland", "Hiranandani Regent Hill", "Tivoli Cooperative Housing Society", "Lake Florence Phase One", "L&T Elixir Reserve", "L&T Emerald Isle"],
    localGuide: [
      "Our workshop is at IIT Market, Powai, so Powai and Hiranandani Gardens are the areas we reach fastest. Most calls here are for heavy balcony sliding doors and bedroom sliding windows in high-rise towers that have become stiff, noisy or have jumped off the track.",
      "Hiranandani towers like Highland, Regent Hill and Lake Florence, and newer projects like L&T Emerald Isle and L&T Elixir Reserve, also ask us for invisible grills on balconies, pigeon nets for utility areas, and toughened glass cut and fitted from our glass shop.",
      "Recent work here includes window barrel and fitting replacement in Hiranandani, Powai."
    ],
    faqs: [
      { q: "How fast can you reach Powai and Hiranandani?", a: "Our workshop is at IIT Market, Powai, so this is our closest area. Send a photo on WhatsApp and we usually offer a same-day visit." },
      { q: "Do you have a glass shop near Hiranandani?", a: "Yes. Our glass shop at IIT Market, Powai cuts window glass, toughened glass, frosted bathroom glass and mirrors to size and fits them on site." },
      { q: "Can you install invisible grills in Hiranandani towers?", a: "Yes. We fit SS316 invisible grills on balconies and windows in Hiranandani Gardens and Powai towers. Send a balcony photo and the floor number for the price." },
    ],
  },
  {
    name: "Chandivali & Saki Vihar",
    slug: "window-repair-chandivali-saki-vihar",
    path: "/window-repair-chandivali-saki-vihar",
    title: "Window Repair in Chandivali & Saki Vihar | Pigeon Net & Invisible Grill",
    description:
      "Window repair near me in Chandivali & Saki Vihar: sliding window repair, pigeon net, invisible grill, mosquito net, glass & aluminium doors. Send a photo on WhatsApp for a free quote.",
    h1: "Window Repair, Pigeon Nets & Invisible Grills in Chandivali & Saki Vihar",
    intro:
      "Serving Nahar Amrit Shakti, Shapoorji Pallonji Vicinia, Mahindra Alcove, Godrej Urban Park, Amaryllis Towers, Raheja Vihar, NG Complex and offices at Boomerang and L&T Business Park across Chandivali and Saki Vihar. We restore jammed sliding panels and heavy glass balcony doors to smooth operation.",
    commonIssues: [
      "Sliding windows stuck or requiring heavy effort to push",
      "Corroded bearings due to dust and moisture",
      "Broken window glass pane replacement",
      "Mosquito mesh and pigeon net installation & repairs",
    ],
    whatsappMessage:
      "Hi, I need window repair service in Chandivali / Saki Vihar. Sending a photo of the issue.",
    locationKey: "area_chandivali",
    localities: ["Chandivali", "Saki Vihar"],
    popularComplexes: ["Nahar Amrit Shakti", "Shapoorji Pallonji Vicinia", "Mahindra Alcove", "Godrej Urban Park", "Amaryllis Towers and Plaza", "Raheja Vihar", "NG Complex", "Boomerang (Commercial)", "L&T Business Park (Commercial)"],
    localGuide: [
      "Chandivali and Saki Vihar have a mix of large residential towers and offices. Homes in Nahar Amrit Shakti, Raheja Vihar, Shapoorji Pallonji Vicinia, Mahindra Alcove, Godrej Urban Park and Amaryllis usually call us for sliding window repair, pigeon nets for balconies and invisible grills.",
      "Offices in Boomerang, L&T Business Park and NG Complex call us for aluminium and glass partitions, cabin doors, floor-spring glass door repair and sliding window servicing."
    ],
    faqs: [
      { q: "Do you install office partitions in Chandivali and Saki Vihar?", a: "Yes. We make and fit aluminium and toughened glass partitions, cabins and partition doors for offices, including in Boomerang and L&T Business Park." },
      { q: "Do you fit pigeon nets in Chandivali societies?", a: "Yes. We fit UV-stabilised pigeon nets on balconies, windows, ducts and AC ledges. Send a photo and the floor number for the price." },
      { q: "Can you repair a balcony sliding door in Raheja Vihar or Nahar?", a: "Yes. Heavy balcony sliding doors that are stiff or off-track are usually fixed with new rollers and track alignment in one visit." },
    ],
  },
  {
    name: "Vikhroli & Ghatkopar",
    slug: "window-repair-vikhroli-ghatkopar",
    path: "/window-repair-vikhroli-ghatkopar",
    title: "Window Repair in Vikhroli & Ghatkopar | Pigeon Net & Invisible Grill",
    description:
      "Window repair near me in Vikhroli & Ghatkopar: sliding window repair, pigeon net, invisible grill, mosquito net, glass & aluminium doors. Send a photo on WhatsApp for a free quote.",
    h1: "Window Repair, Pigeon Nets & Invisible Grills in Vikhroli & Ghatkopar",
    intro:
      "Serving Godrej Platinum, Godrej The Trees and MICL Aaradhya EastWind in Vikhroli East, plus The Address by Wadhwa, Kalpataru Aura, Hubtown Rising City and MICL Aaradhya OnePark along LBS Marg, Ghatkopar. We eliminate screeching noise and hard-to-push window panels fast.",
    commonIssues: [
      "Loud screeching noise when opening balcony windows",
      "Uneven gap at the top allowing dust and insects inside",
      "Loose or broken locking mechanisms on aluminium frames",
      "Track realignment and heavy-duty bearing upgrades",
    ],
    whatsappMessage: "Hi, I have a window problem in Ghatkopar / Vikhroli. Sending photo.",
    locationKey: "area_vikhroli_ghatkopar",
    localities: ["Vikhroli East", "Ghatkopar"],
    popularComplexes: ["Godrej Platinum", "Godrej The Trees", "MICL Aaradhya EastWind", "The Address by Wadhwa Group", "Kalpataru Aura", "Hubtown Rising City", "MICL Aaradhya OnePark"],
    localGuide: [
      "In Vikhroli East, societies like Godrej Platinum, Godrej The Trees and MICL Aaradhya EastWind call us for pigeon nets, invisible grills and mosquito nets for windows and balconies.",
      "Along LBS Marg in Ghatkopar, towers like The Address by Wadhwa, Kalpataru Aura, Hubtown Rising City and MICL Aaradhya OnePark need sliding window repair, soundproof window upgrades against road noise, and glass work."
    ],
    faqs: [
      { q: "Do you have a glass shop for Ghatkopar?", a: "Our glass shop is at IIT Market, Powai. We cut window glass, toughened glass and mirrors to size and fit them in Ghatkopar and Vikhroli." },
      { q: "Can you reduce road noise in my Ghatkopar flat?", a: "Yes. We upgrade windows with laminated or double-glazed glass and new seals, or fit new soundproof aluminium or uPVC windows." },
      { q: "Do you fit mosquito nets in Vikhroli East?", a: "Yes. We fit sliding, pleated, magnetic and fixed mosquito nets on windows, balcony doors and balconies." },
    ],
  },
  {
    name: "Kanjurmarg & Bhandup",
    slug: "window-repair-kanjurmarg-bhandup",
    path: "/window-repair-kanjurmarg-bhandup",
    title: "Window Repair in Kanjurmarg & Bhandup | Pigeon Net & Invisible Grill",
    description:
      "Window repair near me in Kanjurmarg & Bhandup: sliding window repair, pigeon net, invisible grill, mosquito net, glass & aluminium doors. Send a photo on WhatsApp for a free quote.",
    h1: "Window Repair, Pigeon Nets & Invisible Grills in Kanjurmarg & Bhandup",
    intro:
      "Serving Runwal Forests, Runwal Bliss, Runwal Avenue, Lodha Aurum Grande and Arkade Earth in Kanjurmarg, plus Mahindra Splendour, Dreams Complex, DSS Mahavir Universe Phoenix, Arkade Rare and Neelam Senroofs in Bhandup East & West with fast, dependable on-site hardware repairs.",
    commonIssues: [
      "Stuck high-rise sliding windows exposed to heavy winds",
      "Broken plastic or metal roller wheels inside the frame",
      "Aluminium lock replacement and handle tightening",
      "Complete track cleaning, adjustment and lubrication",
    ],
    whatsappMessage:
      "Hi, I live in Kanjurmarg / Bhandup and need my window repaired. Here is a photo.",
    locationKey: "area_kanjurmarg_bhandup",
    localities: ["Kanjurmarg East", "Kanjurmarg West", "Bhandup East", "Bhandup West"],
    popularComplexes: ["Runwal Forests", "Runwal Bliss", "Runwal Avenue", "Lodha Aurum Grande", "Arkade Earth", "Mahindra Splendour", "Dheeraj Dreams / Dreams Complex", "DSS Mahavir Universe Phoenix", "Arkade Rare", "Neelam Senroofs"],
    localGuide: [
      "Kanjurmarg and Bhandup are full of high-rise towers like Runwal Forests, Runwal Bliss, Runwal Avenue, Lodha Aurum Grande, Arkade Earth, Mahindra Splendour, Dreams Complex, DSS Mahavir Universe Phoenix, Arkade Rare and Neelam Senroofs. Most calls are for invisible grills, pigeon nets for balconies and stuck sliding windows.",
      "Recent work here includes a soundproof window installed in Kanjurmarg, with a noticeable drop in outside noise."
    ],
    faqs: [
      { q: "Do you install soundproof windows in Kanjurmarg?", a: "Yes. We install soundproof windows with laminated or double-glazed glass and tight seals in Kanjurmarg and Bhandup flats." },
      { q: "Do you fit invisible grills in Runwal and Lodha towers?", a: "Yes. We fit SS316 invisible grills on balconies and windows in Kanjurmarg and Bhandup towers. Send a balcony photo and the floor number for the price." },
      { q: "Do you cover both Bhandup East and Bhandup West?", a: "Yes. We cover Kanjurmarg East and West and Bhandup East and West." },
    ],
  },
  {
    name: "Mulund",
    slug: "window-repair-mulund",
    path: "/window-repair-mulund",
    title: "Window Repair in Mulund | Pigeon Net & Invisible Grill",
    description:
      "Window repair near me in Mulund: sliding window repair, pigeon net, invisible grill, mosquito net, glass & aluminium doors. Send a photo on WhatsApp for a free quote.",
    h1: "Window Repair, Pigeon Nets & Invisible Grills in Mulund",
    intro:
      "Serving The Prestige City, Prestige Mulund, Eternia by Oberoi Realty, Kalpataru Elitus, Runwal Greens and other societies in Mulund West. We arrive equipped with replacement parts to fix your window in a single quick visit.",
    commonIssues: [
      "Windows hard to slide or jumping out of the bottom track",
      "Shattered or cracked window glass needing urgent replacement",
      "Faulty latch locks leaving windows unlocked",
      "Sealing gaps to stop monsoon rain leaks",
    ],
    whatsappMessage: "Hi, I need window repair in Mulund. Sending photos of the issue.",
    locationKey: "area_mulund",
    localities: ["Mulund"],
    popularComplexes: ["The Prestige City", "Prestige Mulund", "Eternia by Oberoi Realty", "Kalpataru Elitus", "Runwal Greens"],
    localGuide: [
      "In Mulund West, large projects like The Prestige City, Prestige Mulund, Eternia by Oberoi Realty, Kalpataru Elitus and Runwal Greens ask us for invisible grills, pigeon nets and new uPVC or aluminium windows.",
      "Older Mulund buildings mostly need sliding window repair: new rollers, locks and tracks instead of replacing the whole window."
    ],
    faqs: [
      { q: "Do you install invisible grills in Mulund?", a: "Yes. We fit SS316 invisible grills on balconies and windows in Mulund towers. Send a balcony photo and the floor number for the price." },
      { q: "Do you supply uPVC windows in Mulund?", a: "Yes. We supply, install and repair uPVC sliding and casement windows and doors in Mulund." },
      { q: "Can you repair old sliding windows in Mulund instead of replacing them?", a: "Usually yes. Most stuck windows only need new rollers, locks or track repair. Send a photo on WhatsApp and we tell you what is needed." },
    ],
  },
  {
    name: "Mumbai",
    slug: "window-repair-mumbai",
    path: "/window-repair-mumbai",
    title: "Window Repair Near Me in Mumbai | Pigeon Net & Invisible Grill",
    description:
      "Window repair near me in Mumbai: sliding window repair, pigeon net, invisible grill, mosquito net, glass & aluminium doors. Send a photo on WhatsApp for a free quote.",
    h1: "Window Repair, Pigeon Nets & Invisible Grills in Mumbai",
    intro:
      "Covering high-rises and societies in Powai, Chandivali, Saki Vihar, Vikhroli, Ghatkopar, Kanjurmarg, Bhandup and Mulund. Don't replace your entire frame — our technicians restore 90% of stuck windows in under 45 minutes.",
    commonIssues: [
      "Jammed or stuck sliding windows and balcony doors",
      "Screeching or broken roller wheels destroying bottom tracks",
      "Broken window glass and cracked panels",
      "Lock and handle repairs with child safety options",
    ],
    whatsappMessage:
      "Hi, I am in Mumbai and need sliding window repair. Sending a photo of the problem.",
    locationKey: "area_mumbai_all",
    localities: [],
    popularComplexes: [],
    localGuide: [
      "We are based at IIT Market, Powai and serve Powai, Hiranandani Gardens, Chandivali, Saki Vihar, Vikhroli East, Ghatkopar, Kanjurmarg, Bhandup and Mulund. Pick your area below for local details and societies we serve."
    ],
    faqs: [
      { q: "Which areas do you serve?", a: "Powai, Hiranandani Gardens, Chandivali, Saki Vihar, Vikhroli East, Ghatkopar, Kanjurmarg East and West, Bhandup East and West, and Mulund." },
    ],
  },
];

export function getAreaBySlug(slug: string): AreaDetail | undefined {
  return areasList.find((a) => a.slug === slug || a.path === `/${slug}` || a.path === slug);
}

export function getAreaByName(name: string): AreaDetail | undefined {
  const n = name.toLowerCase();
  return areasList.find(
    (a) => a.name.toLowerCase() === n || a.localities.some((l) => l.toLowerCase() === n),
  );
}

/** Every society and complex we list, across all areas. */
export const allPopularComplexes: string[] = areasList.flatMap((a) => a.popularComplexes);
