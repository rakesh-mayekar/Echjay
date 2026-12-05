// Echjay Industries: prototype content model.
// Every value here is sourced from www.echjayindustries.com (fetched 5 Dec 2026)
// unless marked DRAFT. Items marked CONFIRM need client sign-off (see HANDOFF.md).
// In WordPress this maps to: Options page (site), CPT "product", CPT "award",
// CPT "certificate", CPT "plant", CPT "vacancy" and ACF fields per page.

export const site = {
  name: 'Echjay',
  legalName: 'Echjay Industries Pvt. Ltd.',
  tagline: 'Forgings the World Trusts',
  email: 'info@echjayindustries.com',
  hrEmail: 'hrd@echjayindustries.com',
  offices: [
    { label: 'Head office', lines: ['83, Bajaj Bhavan, Nariman Point', 'Mumbai 400021, India'], phones: ['+91 22 2202 4044', '+91 22 2202 1008'] },
    // CONFIRM: footer of current site lists +91-281-2387482/84/85/86; contact page lists 2387792.
    { label: 'Manufacturing plant', lines: ['Lalpari Lake Road, Rajkot 360003', 'Gujarat, India'], phones: ['+91 281 238 7792'] },
  ],
  // CONFIRM: no privacy / terms pages supplied. Legal links are hidden until supplied.
  legal: [],
};

export const nav = [
  { label: 'About', href: 'about.html', key: 'about' },
  { label: 'Sectors & Capabilities', key: 'sectors', children: [
    { label: 'Sectors overview', href: 'sectors.html', key: 'sectors' },
    { label: 'Automotive', href: 'automotive.html', key: 'automotive' },
    { label: 'Non-Automotive', href: 'non-automotive.html', key: 'non-automotive' },
  ] },
  { label: 'Products', href: 'products.html', key: 'products' },
  { label: 'Facilities', href: 'facilities.html', key: 'facilities' },
  { label: 'Quality', href: 'quality.html', key: 'quality' },
  { label: 'Careers', key: 'careers', children: [
    { label: 'Life at Echjay', href: 'life-at-echjay.html', key: 'life' },
    { label: 'Join Echjay', href: 'join-echjay.html', key: 'join' },
  ] },
];

export const utilityNav = [
  { label: 'Awards & Recognition', href: 'awards.html', key: 'awards' },
];

export const sectors = [
  { key: 'automotive', label: 'Automotive' },
  { key: 'non-automotive', label: 'Non-Automotive' },
];

// DRAFT taxonomy: proposed grouping of the existing product galleries. CONFIRM with client.
export const categories = [
  { key: 'gears', label: 'Gears' },
  { key: 'shafts', label: 'Shafts' },
  { key: 'axle', label: 'Axle & driveline' },
  { key: 'transmission', label: 'Transmission parts' },
  { key: 'rings-flanges', label: 'Rings & flanges' },
  { key: 'industrial', label: 'Industrial forgings' },
  { key: 'assemblies', label: 'Welded parts' },
];

// Captured from the machining page (Crown Wheel & Pinion gear cutting table).
const cwpRoute = {
  caption: 'Crown wheel and pinion manufacturing route',
  rows: [
    ['Blade grinding and cutter assembly', 'Klingelnberg B-24 and CS-200'],
    ['Gear cutting', 'Klingelnberg C-50, C-40, C-29 and Gleason HC-450'],
    ['Heat treatment', 'Twin-track electric CGC furnace'],
    ['Post heat treatment', 'CNC hard turning; CNC pinion OD and ID grinding'],
    ['Lapping and testing', 'Klingelnberg L-50, T-50 and T-60 with MTE'],
    ['Quality', 'Klingelnberg P-65'],
  ],
};
// Captured from the forging page (ring rolling). Facility capability, not a product spec.
const ringRolling = {
  caption: 'Ring rolling line capability',
  rows: [
    ['Ring rolling machine', 'Numerically controlled axial and radial, 63/80 t'],
    ['Rings', 'Rectangular and profile, up to 2.5 m diameter'],
    ['Flanges', 'Up to 80 in'],
  ],
};

// Product families. desc = DRAFT (max two sentences, only sourced facts). CONFIRM all.
// Optional fields the template supports: applications[], tech{caption, rows}, datasheet (URL).
// photo: 'vignette' marks source photos shot on a grey vignette (not cutouts): shown full-bleed until reshot.
export const products = [
  { slug: 'crown-wheels', name: 'Crown Wheels', category: 'gears', sectors: ['automotive'], featured: true,
    images: ['crown-wheel-1', 'crown-wheel-2', 'crown-wheel-3'],
    desc: 'Forged and fully finished crown wheels for automotive applications. Gear cutting, heat treatment and lapping are carried out in-house.',
    tech: cwpRoute },
  { slug: 'pinions', name: 'Pinions', category: 'gears', sectors: ['automotive'],
    images: ['pinion-1', 'pinion-2', 'pinion-3'],
    desc: 'Forged and machined pinions for automotive applications. Echjay installed India’s first cold forging press for pinions and shafts in 2007.',
    tech: cwpRoute },
  { slug: 'transmission-gears', name: 'Transmission Gears', category: 'gears', sectors: ['automotive'], featured: true,
    images: ['trans-gear-1', 'trans-gear-2', 'trans-gear-3'],
    desc: 'Forged and machined transmission gears, finished in Echjay’s CNC and gear shop.' },
  { slug: 'transmission-shafts', name: 'Transmission Shafts', category: 'shafts', sectors: ['automotive'], featured: true,
    images: ['trans-shaft-1', 'trans-shaft-2', 'trans-shaft-3'],
    desc: 'Forged and machined transmission shafts for automotive applications.' },
  { slug: 'bull-gears-bull-shafts', name: 'Bull Gears & Bull Shafts', category: 'gears', sectors: ['automotive'],
    images: ['bull-gear-1', 'bull-gear-2', 'bull-gear-3'],
    desc: 'Forged and machined bull gears and bull shafts, finished in the CNC and gear shop.' },
  { slug: 'spindles-axle-yokes', name: 'Spindles & Axle Yokes', category: 'axle', sectors: ['automotive'], featured: true,
    images: ['spindle-1', 'spindle-2', 'spindle-3'],
    desc: 'Forged and machined spindles and axle yokes for automotive applications.' },
  { slug: 'hubs-sleeves', name: 'Hubs & Sleeves', category: 'transmission', sectors: ['automotive'],
    images: ['hub-1', 'hub-2'],
    desc: 'Forged and machined hubs and sleeves for automotive applications.' },
  { slug: 'clutch-body-rings', name: 'Clutch Body Rings', category: 'transmission', sectors: ['automotive'],
    images: ['clutch-1', 'clutch-2'],
    desc: 'Forged and machined clutch body rings for automotive applications.' },
  { slug: 'input-motor-shafts', name: 'Input & Motor Shafts', category: 'shafts', sectors: ['automotive'],
    images: ['input-shaft-1', 'input-shaft-2'],
    desc: 'Input shafts, motor shafts and input disconnect shafts, forged and machined to customer specifications.' },
  { slug: 'output-shafts', name: 'Fully Finished Output Shafts', category: 'shafts', sectors: ['automotive'],
    images: ['output-shaft-1', 'output-shaft-2'],
    desc: 'Fully finished output shafts, forged and machined to customer specifications.' },
  { slug: 'laser-welded-parts', name: 'Laser Welded Parts', category: 'assemblies', sectors: ['automotive'],
    images: ['laser-1', 'laser-2'],
    desc: 'Laser welded parts supplied to customer specifications.' },
  // CONFIRM sector: shown in the non-automotive gallery but stored under /automotive/ on the current site.
  { slug: 'exhaust-flanges', name: 'Exhaust Flanges', category: 'rings-flanges', sectors: ['automotive', 'non-automotive'],
    images: ['exhaust-1', 'exhaust-2'],
    desc: 'Forged and machined exhaust flanges.' },
  { slug: 'flanges-railway-tyres', name: 'Flanges & Railway Tyres', category: 'rings-flanges', sectors: ['non-automotive'], photo: 'vignette',
    images: ['flanges-rly-1', 'flanges-rly-2'],
    desc: 'Forged flanges and railway tyres for industrial applications.',
    tech: ringRolling },
  { slug: 'rings-nozzles-tube-sheets', name: 'Rings, Nozzles & Tube Sheets', category: 'rings-flanges', sectors: ['non-automotive'], photo: 'vignette',
    images: ['nozzles-1', 'nozzles-2'],
    desc: 'Rings, nozzles and tube sheets for industrial applications.',
    tech: ringRolling },
  { slug: 'rings-flanges', name: 'Rings & Flanges', category: 'rings-flanges', sectors: ['non-automotive'], featured: true,
    images: ['rings-1', 'rings-2'],
    desc: 'Rolled rings and forged flanges for industrial applications.',
    tech: ringRolling },
  { slug: 'legs-cones', name: 'Legs & Cones', category: 'industrial', sectors: ['non-automotive'], photo: 'vignette',
    images: ['legs-1', 'legs-2'],
    desc: 'Forged legs and cones for industrial applications.' },
  { slug: 'valves-couplings', name: 'Valves & Couplings', category: 'industrial', sectors: ['non-automotive'], featured: true,
    images: ['valves-1', 'valves-2'],
    desc: 'Valve and coupling components, forged and machined for industrial applications.' },
];

// Non-automotive application sectors, labels and images from the current site.
// CONFIRM: "Agriculture & Off-Highway" appears in supplied scope but has no image or classification yet.
export const nonAutoSectors = [
  { label: 'Oil & Gas', img: 'sectors/oil-and-gas-refineries2.jpg' },
  { label: 'Petrochemicals', img: 'sectors/petrochemical-industries2.jpg' },
  { label: 'Heavy & General Engineering', img: 'sectors/heavy-and-general-engineering2.jpg' },
  { label: 'Construction', img: 'sectors/construction.jpg' },
  { label: 'Railways & Defence', img: 'sectors/railway-and-defence_new2.jpeg' },
  { label: 'Ropeway Systems', img: 'sectors/cable-cars-4.jpg' },
];

// Vehicle classes named on the current site ("HCV, MCV, LCV and Tractors").
export const vehicleClasses = [
  { code: 'HCV', label: 'Heavy commercial vehicles' },
  { code: 'MCV', label: 'Medium commercial vehicles' },
  { code: 'LCV', label: 'Light commercial vehicles' },
  { code: 'Tractors', label: 'Farm and off-road' },
];

// Process names and one-line summaries from the Facilities pages.
export const capabilities = [
  { key: 'forging', name: 'Forging', line: 'Hot, warm, cold and ring rolling under one roof.' },
  { key: 'heat-treatment', name: 'Heat treatment', line: 'Annealing and normalising through gas carburising and induction hardening.' },
  { key: 'machining', name: 'Machining', line: 'CNC and gear shop for fully finished components.' },
  { key: 'engineering', name: 'Engineering & development', line: 'CAD/CAM/CAE capability and PPAP-led development.' },
];

export const certificates = [
  { name: 'IATF 16949', file: 'https://www.echjayindustries.com/assets/images/certification/IATF%2016949%20-%20Certificate%202023-26%20(P1%20&%20P2).pdf' },
  { name: 'ISO 9001:2015', file: 'https://www.echjayindustries.com/assets/images/certification/ISO%209001%20-%20Certificate%202023-26.pdf' },
  { name: 'ISO 14001:2015', file: 'https://www.echjayindustries.com/assets/images/certification/ISO%2014001.pdf' },
  { name: 'ISO 45001:2018', file: 'https://www.echjayindustries.com/assets/images/certification/ISO%2045001.pdf' },
  { name: 'TISAX', file: 'https://www.echjayindustries.com/assets/images/certification/TISAX.pdf' },
  { name: 'IBR Certificate', file: 'https://www.echjayindustries.com/assets/images/certification/IBR%20Certificate.pdf' },
  { name: 'EIL Certificate', file: 'https://www.echjayindustries.com/assets/images/certification/EIL%20Certificate.pdf' },
];

// Awards from the current Certifications & Awards page. Titles lightly normalised (spelling).
export const awards = [
  { title: 'Supplier Partnership Meet', org: 'Automotive Axles', year: 2026, img: 'awards/Photo20.jpeg' },
  { title: 'Best Supplier of the Year', org: 'Automotive Axles', year: 2025, img: 'awards/Photo19.jpg' },
  { title: 'Special Appreciation Award, Yuvo Tech+', org: 'M&M', year: 2025, img: 'awards/Picture4.jpg' },
  { title: 'Best Forging Supplier, Automotive Division', org: 'M&M', year: 2024, img: 'awards/Picture2.jpg' },
  { title: 'Best Forging Supplier, Farm Division', org: 'M&M', year: 2024, img: 'awards/Picture3.jpg' },
  { title: 'Pioneer in Value Engineering & Cost Optimisation', org: 'Automotive Axles', year: 2024, img: 'awards/Picture5.jpg' },
  // CONFIRM: awarded to the PEFL (sister company) team.
  { title: 'Supplier Meet award to the PEFL team', org: 'Automotive Axles', year: 2024, img: 'awards/Picture6.jpg' },
  { title: 'Best Supply Chain Management Performance', org: 'M&M', year: 2023, img: 'awards/Picture1.jpg' },
  { title: 'Supplier Quality Excellence Process', org: 'Caterpillar', year: 2017, img: 'awards/Picture10.jpg' },
  { title: 'TML Award', org: 'TML', year: 2015, img: 'awards/Picture8.jpg' },
  { title: 'Recognition for contribution towards PSLV', org: 'ISRO', year: null, img: 'awards/Picture9.jpg' },
];

// Facilities. CONFIRM: plant count, ownership, capacity figures. Capacities intentionally not shown.
export const plants = [
  { name: 'Plant 1', place: 'Rajkot, Gujarat', line: 'Hot, cold and ring rolling forging with machining and engineering under one roof.' },
  { name: 'Plant 2', place: 'Jiyana, Rajkot, Gujarat', line: 'Export-focused hot, warm and cold forging, heat treatment and automated machining.' },
  { name: 'Crown Wheel & Pinion Division', place: 'Pune, Maharashtra', line: 'Design and machining of fully finished crown wheels and pinions.' },
  // Palanpur Engineering & Fabrications (Navi Mumbai) is a sister company: excluded pending approval.
];

// Journey timeline: verbatim from journey.php.
export const journey = [
  [1970, 'Established Echjay Industries, marking our inception'],
  [1976, 'Installation of first Ring Rolling Line in India'],
  [1980, 'Commissioned our first Machine Shop'],
  [1991, 'Set up of our Gear Shop'],
  [1994, 'First Axial Close Die Rolling Line installed in India'],
  [2007, 'Installation of first Cold Forging Press for Pinions and Shafts in India'],
  [2008, 'Set up of Hot Rolling Line'],
  [2013, 'Introduction of robotic automation in machine shops'],
  [2015, 'Installation of Screw Press Hot Forging'],
  [2018, 'Opened export-oriented unit at Jiyana'],
  [2024, 'Introduction of Warm Forging'],
];

export const leaders = [
  { name: 'Vinod Doshi', role: 'CMD', img: 'people/person1.jpg' },
  { name: 'Deven Doshi', role: 'Director', img: 'people/person2.jpg' },
  { name: 'Paras Doshi', role: 'Director', img: 'people/person3.jpg' },
];

// Vacancies: none supplied. Add objects { title, location, department, summary, points[] } to list roles.
export const vacancies = [];
