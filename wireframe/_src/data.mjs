// Echjay wireframe: content model.
// SOURCE OF TRUTH: "Website Content.pdf" (client content sheet), transcribed verbatim.
// PENDING = not in the sheet or disputed; shown on page as [ ... pending ].
// LOREM   = a necessary text slot the sheet does not cover.
// See CHECKLIST.md for every pending item.

export const P = (t) => `<span class="tbc">[${t}]</span>`;            // pending marker
export const L = (t = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.') => `<span class="lorem">${t}</span>`;

export const nav = [
  { label: 'About', href: 'about.html', key: 'about' },
  { label: 'Sectors & Capabilities', key: 'sectors', children: [
    { label: 'Sectors Overview', href: 'sectors.html', key: 'sectors' },
    { label: 'Automotive', href: 'automotive.html', key: 'automotive' },
    { label: 'Non-Automotive', href: 'non-automotive.html', key: 'non-automotive' },
  ] },
  { label: 'Products', href: 'products.html', key: 'products' },
  { label: 'Facilities', href: 'facilities.html', key: 'facilities' },
  { label: 'Quality', href: 'quality.html', key: 'quality' },
  { label: 'Sustainability', href: 'sustainability.html', key: 'sustainability' },
  { label: 'Careers', key: 'careers', children: [
    { label: 'Life at Echjay', href: 'life-at-echjay.html', key: 'life' },
    { label: 'Join Echjay', href: 'join-echjay.html', key: 'join' },
  ] },
  { label: 'Awards & Recognition', href: 'awards.html', key: 'awards' },
];

// ---------- About (sheet pp. 1–9) ----------
export const glance = {
  headline: 'Forgings the World Trusts',
  paras: [
    'Echjay Industries is a leading manufacturer of steel forgings and precision-machined components, serving automotive and non-automotive industries across the world.',
    'With over five decades of manufacturing experience, we combine advanced technology, engineering expertise and integrated manufacturing capabilities to deliver reliable, high-quality and cost-effective solutions.',
    'Our capabilities encompass hot forging, warm forging, cold forging, ring rolling, heat treatment and precision machining, supported by comprehensive engineering and quality assurance facilities.',
    'Working closely with our customers, we develop solutions tailored to their specific requirements, with a consistent focus on quality, performance and timely delivery.',
  ],
};
// "*" figures carry an asterisk in the sheet; footnote meaning is PENDING.
export const numbers = [
  ['50+', 'Years of manufacturing expertise'],
  ['3', 'Generations of family leadership'],
  ['2,000+', 'Dedicated workforce'],
  ['300,000+', 'Gears manufactured monthly*'],
  ['9,000 MT', 'Monthly forging capacity*'],
  ['500,000+', 'Shafts manufactured monthly*'],
];
export const apart = [
  ['Integrated Manufacturing', 'Comprehensive capabilities spanning forging, heat treatment, machining and quality assurance.'],
  ['Commitment to Quality', 'Rigorous quality systems and consistent manufacturing standards across our operations.'],
  ['Engineering Expertise', 'Experienced engineering teams developing solutions tailored to customer specifications.'],
  ['Global Partnerships', 'Longstanding relationships with leading manufacturers across domestic and international markets.'],
  ['Advanced Technology', 'Continuous investment in manufacturing technology, automation and process innovation.'],
  ['Responsible Manufacturing', 'A commitment to environmental responsibility, resource efficiency and sustainable growth.'],
];
export const legacy = {
  title: 'A Legacy of Engineering and Enterprise',
  paras: [
    'Established in 1970 in Rajkot, Gujarat, Echjay Industries began with a vision to build a manufacturing business rooted in quality, integrity and innovation.',
    "Under the leadership of Shri Vinod Doshi, Echjay pioneered several advancements in India's forging industry, introducing technologies that laid the foundation for its growth and evolution.",
    'Over the decades, the company has expanded its manufacturing capabilities, invested in advanced engineering and technology, and established lasting partnerships with customers across the world.',
    'Today, as a third-generation family-owned business, Echjay continues to build on its heritage while adapting to the evolving needs of global industries.',
    'Guided by the values on which we were founded, we remain committed to continuous improvement, responsible growth and delivering lasting value to our customers, employees and communities.',
  ],
};
export const vision = 'To be a trusted global manufacturing partner, recognised for engineering expertise, quality, technological innovation and a commitment to sustainable growth.';
export const mission = 'To deliver high-quality forged and machined components through advanced manufacturing, continuous improvement and customer-focused engineering, while creating lasting value for our customers, employees and communities.';
export const valuesIntro = 'The principles that guide our decisions, shape our culture and define the way we do business.';
export const values = [
  ['Customer First', 'We place our customers at the centre of everything we do, building lasting relationships through reliability, responsiveness and mutual trust.'],
  ['Quality in Everything We Do', 'We uphold consistent standards of quality across our products, processes and operations.'],
  ['Integrity & Transparency', 'We conduct our business with honesty, fairness and accountability, fostering trust among all our stakeholders.'],
  ['Innovation & Continuous Improvement', 'We embrace new technologies, encourage progressive thinking and continuously improve the way we work.'],
  ['People & Teamwork', 'We invest in our people, encourage collaboration and foster a safe, inclusive and empowering work environment.'],
  ['Environmental & Social Responsibility', 'We are committed to responsible manufacturing, environmental conservation and contributing positively to the communities in which we operate.'],
];
export const leadership = {
  title: 'Leadership with Purpose and Perspective',
  paras: [
    "Echjay's leadership brings together generations of industry experience, technical expertise and a shared vision for the future.",
    'As a family-owned business, our approach to leadership is rooted in integrity, long-term thinking and a deep understanding of the industries we serve.',
    'With a focus on technological advancement, operational efficiency and customer satisfaction, our leadership continues to guide Echjay towards sustainable growth while preserving the values that have defined the company since its inception.',
  ],
  people: [
    ['Shri Vinod Doshi', 'Chairman & Managing Director'],
    ['Deven Doshi', 'Director'],
    ['Paras Doshi', 'Director'],
    ['Nikita Doshi', null],
    ['Mihir Doshi', null],
  ],
  philosophy: [
    'We believe that sustainable success is built on strong relationships, sound decisions and a willingness to continuously evolve.',
    'Our leadership philosophy is centred on empowering people, investing in technology and maintaining the highest standards of business integrity. By balancing experience with forward-thinking perspectives, we aim to build an organisation that remains resilient, competitive and relevant for generations to come.',
  ],
};
export const journeyIntro = {
  title: 'Five Decades of Progress',
  paras: [
    "Since our establishment in 1970, Echjay's journey has been shaped by continuous innovation, strategic investments and a commitment to manufacturing excellence.",
    'From pioneering forging technologies in India to expanding our capabilities across global markets, each milestone reflects our ability to evolve with the industries we serve.',
    'Our journey continues as we invest in new technologies, strengthen our capabilities and prepare for the opportunities of tomorrow.',
  ],
};
export const milestones = [
  ['1970', 'The Beginning', 'Establishment of Echjay Industries in Rajkot, Gujarat.'],
  ['1976', 'Pioneering Ring Rolling', "Installation of India's first ring rolling line."],
  ['1980', 'Expanding Manufacturing Capabilities', 'Commissioning of our first machine shop.'],
  ['1991', 'Introduction of Gear Manufacturing', 'Establishment of a dedicated gear shop.'],
  ['1994', 'Advancing Forging Technology', "Installation of India's first axial closed-die rolling line."],
  ['2007', 'Pioneering Cold Forging', "Installation of India's first cold forging press for pinions and shafts."],
  ['2007', 'Expansion into Pune', 'Establishment of a dedicated crown wheel and pinion division.'],
  ['2008', 'Expansion of Rolling Capabilities', 'Commissioning of a hot rolling line.'],
  ['2013', 'Embracing Automation', 'Introduction of robotic automation across machine shop operations.'],
  ['2015', 'Advancing Hot Forging', 'Installation of screw press hot forging technology.'],
  // PENDING: Facilities sheet says Jiyana was "Established in 2016".
  ['2018', 'Expanding Global Manufacturing Capabilities', 'Opening of an export-oriented manufacturing facility in Jiyana, Gujarat.', 'Year to confirm: Facilities section says 2016'],
  ['2024', 'Introduction of Warm Forging', 'Expansion of manufacturing capabilities through warm forging technology.'],
];
export const sustainability = {
  title: 'Manufacturing with Responsibility',
  paras: [
    'At Echjay, we recognise that long-term industrial growth must go hand in hand with environmental responsibility.',
    'Our approach to sustainability focuses on reducing our environmental footprint through renewable energy, efficient resource utilisation, responsible manufacturing practices and continuous process improvement.',
    'Through strategic investments in cleaner technologies and energy-efficient infrastructure, we are working towards a more sustainable manufacturing ecosystem while maintaining the quality and reliability our customers expect.',
  ],
  initiatives: [
    ['Renewable Energy', ['We have made significant investments in solar and wind energy to reduce our dependence on conventional energy sources.', 'Today, 80 per cent of the energy we use comes from renewable sources, reflecting our commitment to responsible manufacturing and reducing our environmental footprint.']],
    ['Water Conservation & Recycling', ['We promote responsible water management through rainwater harvesting, wastewater treatment and water recycling initiatives.', 'These measures enable us to reduce freshwater consumption and reuse treated water across suitable applications within our manufacturing facilities.']],
    ['Energy Efficiency & Emission Reduction', ['Through investments in energy-efficient equipment, cleaner fuel alternatives and manufacturing process improvements, we are working to reduce energy consumption and minimise emissions across our operations.']],
    ['Resource Efficiency', ['Our manufacturing processes are continually refined to improve material utilisation, minimise waste and optimise resource consumption.', 'By integrating efficient technologies and responsible practices, we aim to reduce the environmental impact of our operations.']],
  ],
  figures: [['80%', 'Energy from renewable sources*'], ['13.5 MW', 'Wind energy project capacity'], ['1.2 MW', 'Rooftop solar installation in Rajkot'], ['953,000 L', 'Rainwater harvesting storage capacity']],
  timeline: [
    ['2006', 'Wind Energy', 'Investment in wind energy infrastructure in Gujarat.'],
    ['2016', 'Water Recycling', 'Introduction of treated wastewater reuse across facility operations.'],
    ['2021', 'Rainwater Harvesting', 'Development of underground rainwater storage infrastructure.'],
    ['2024', 'Solar Energy', 'Installation of rooftop solar power systems across both Rajkot plants.'],
    ['2024', 'Cleaner Manufacturing Processes', 'Transition of heat treatment furnaces from conventional liquid fuels to gas.'],
    ['2025', 'Hybrid Renewable Energy', 'Initiation of an integrated solar and wind power project.'],
  ],
};
export const csr = {
  title: 'Beyond Manufacturing',
  paras: [
    'Our commitment extends beyond manufacturing.',
    'At Echjay, we believe that the growth of an organisation should contribute positively to the communities in which it operates.',
    'Guided by the philanthropic vision of our founder, we have maintained a longstanding commitment to community welfare, with healthcare being a central part of our social responsibility initiatives.',
  ],
  trust: 'H.J. Doshi Hospital Trust',
  trustTitle: 'A Legacy of Care',
  trustParas: [
    'Established in 1979, H.J. Doshi Hospital has been serving the healthcare needs of the people of Rajkot for over 45 years.',
    "The hospital reflects our family's longstanding commitment to making quality healthcare accessible to the community.",
    'Spread across 180,000 square feet, the 200-bed multispeciality hospital offers a comprehensive range of medical services, supported by experienced healthcare professionals and advanced medical infrastructure.',
    'With facilities spanning emergency care, diagnostics, specialised treatments and inpatient services, H.J. Doshi Hospital continues to address the evolving healthcare needs of the region.',
    'Through this initiative, we remain committed to contributing to the health and well-being of the community that has been an integral part of our journey.',
  ],
  figures: [['1979', 'Year of establishment'], ['45+', 'Years of serving the community'], ['200', 'Hospital beds'], ['180,000', 'Square feet of healthcare infrastructure']],
};

// ---------- Sectors (sheet pp. 10–12) ----------
export const sectorOverview = [
  'With over five decades of manufacturing expertise, Echjay Industries delivers precision-forged and machined components across automotive and non-automotive industries.',
  'Combining advanced manufacturing capabilities with engineering expertise, we cater to established industries while adapting to emerging technologies and evolving market requirements.',
];
export const automotive = {
  title: 'Automotive: HCV / MCV / LCV',
  intro: 'A core business vertical at Echjay Industries, our automotive division supplies precision-engineered components to leading OEMs and automotive manufacturers globally. Our product portfolio spans transmission, axle, drivetrain and powertrain applications.',
  short: 'Precision-engineered components to leading OEMs and automotive manufacturers globally.',
  classes: [
    ['Heavy Commercial Vehicles (HCV)', 'High-strength components engineered for heavy-duty applications, demanding operating conditions and long-term durability.'],
    ['Medium Commercial Vehicles (MCV)', 'Reliable components designed to support performance, efficiency and durability across diverse commercial applications.'],
    ['Light Commercial Vehicles (LCV)', 'Precision-engineered components catering to the evolving requirements of urban mobility, transportation and last-mile logistics.'],
  ],
};
export const nonAutomotive = {
  title: 'Non-Automotive',
  intro: 'Extending our expertise beyond automotive, Echjay Industries manufactures specialised forgings and machined components for diverse industrial applications, with a focus on precision, material integrity and reliability.',
  short: 'Specialised forgings and machined components for diverse industrial applications.',
  industries: [
    ['Oil & Natural Gas', 'High-integrity forgings for oil and gas equipment and infrastructure.'],
    ['Petrochemicals', 'Precision components for industrial processing equipment.'],
    ['Heavy & General Engineering', 'Customised forging solutions for industrial machinery and equipment.'],
    ['Construction & Earthmoving', 'High-strength components for demanding operating environments.'],
    ['Railways', 'Durable forged components for railway applications.'],
    ['Defence', 'Specialised forgings aligned with stringent technical requirements.'],
    ['Agriculture & Off-Highway', 'Reliable components for agricultural machinery and off-highway equipment.'],
    ['Cable Cars & Ropeway Systems', 'Specialised forged components for ropeway infrastructure.'],
  ],
};
export const emerging = {
  title: 'New & Emerging',
  paras: [
    'As industries evolve, Echjay Industries continues to expand its engineering and manufacturing capabilities to address new technologies and emerging applications.',
    'Through product development, process innovation and customer collaboration, we are exploring opportunities across next-generation mobility and advanced industrial sectors.',
  ],
  areas: [
    ['Electric & Hybrid Mobility', 'Precision-engineered components for next-generation powertrain and drivetrain systems.'],
    ['Aerospace & Space Applications', 'Specialised forging opportunities requiring high precision and material integrity.'],
    ['Renewable Energy', 'Exploring manufacturing solutions for clean energy technologies and infrastructure.'],
    ['Advanced Industrial Applications', 'Innovative forging and machining solutions for evolving industrial requirements.'],
  ],
};

export const sectorList = [
  { key: 'automotive', label: 'Automotive' },
  { key: 'non-automotive', label: 'Non-Automotive' },
  { key: 'emerging', label: 'New & Emerging' },
];

// Product families: names exactly as in the sheet's portfolio lists.
// "Laser-Welded Components" appears under Automotive and Emerging: one product, two sectors.
const mk = (name, sectors) => ({ name, sectors, slug: name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') });
export const products = [
  mk('Crown Wheels & Pinions', ['automotive']),
  mk('Transmission Gears & Shafts', ['automotive']),
  mk('Spindles & Axle Yokes', ['automotive']),
  mk('Bull Gears & Bull Shafts', ['automotive']),
  mk('Hubs & Sleeves', ['automotive']),
  mk('Clutch Body Rings', ['automotive']),
  mk('Input & Output Shafts', ['automotive']),
  mk('Laser-Welded Components', ['automotive', 'emerging']),
  mk('Rings & Flanges', ['non-automotive']),
  mk('Railway Tyres', ['non-automotive']),
  mk('Legs & Cones', ['non-automotive']),
  mk('Nozzles & Tube Sheets', ['non-automotive']),
  mk('Valves & Couplings', ['non-automotive']),
  mk('Exhaust Flanges', ['non-automotive']),
  mk('Custom Industrial Forgings', ['non-automotive']),
  mk('Motor Shafts', ['emerging']),
  mk('Input Disconnect Shafts', ['emerging']),
  mk('Fully Finished Output Shafts', ['emerging']),
  mk('Precision-Machined Powertrain Components', ['emerging']),
];
export const featured = ['crown-wheels-and-pinions', 'transmission-gears-and-shafts', 'spindles-and-axle-yokes', 'rings-and-flanges', 'railway-tyres', 'valves-and-couplings'];

// ---------- Facilities (sheet pp. 13–17) ----------
export const facilities = {
  title: 'Integrated Infrastructure. Engineered for Precision.',
  paras: [
    'Echjay’s manufacturing facilities bring together advanced forging technologies, precision machining, heat treatment and engineering expertise to deliver high-quality components across diverse industries.',
    // DISPUTED: sheet text says "three"; note says "04 manufacturing facilities".
    `With ${P('number of facilities pending')} manufacturing facilities across Gujarat and Maharashtra, our integrated operations enable us to meet complex customer requirements while ensuring consistency, efficiency and reliability.`,
    'From product development to fully finished components, our in-house capabilities allow us to maintain control over every stage of manufacturing.',
  ],
  figures: [[null, 'Manufacturing facilities'], ['2,000+', 'Workforce'], ['600,000+', 'Components machined monthly at the CNC and Gear Shop'], ['04', 'Core forging technologies']],
  plantsTitle: 'Strategically Located. Built for Scale.',
  plantsIntro: 'Our manufacturing network across Gujarat and Maharashtra combines specialised infrastructure, advanced technology and skilled teams to serve customers in India and across the world.',
  plants: [
    { name: 'Plant 1 – Rajkot, Gujarat', text: 'Our primary manufacturing facility houses an extensive range of forging and machining technologies, supported by integrated engineering and quality control infrastructure. The facility caters to both automotive and non-automotive industries globally.',
      points: ['Annual forging capacity of 70,000 MT', 'Hot forging, cold forging and ring rolling', 'Precision machining and engineering infrastructure', 'Workforce of approximately 1,600'] },
    { name: 'Plant 2 – Jiyana, Gujarat', text: `Established in ${P('year pending: 2016 here, 2018 in timeline')}, our Jiyana facility was developed to strengthen manufacturing capacity and cater to growing international demand. The plant integrates automated production technologies with specialised forging and machining capabilities.`,
      points: ['Monthly production capacity of 3,000 MT', 'Manufacturing infrastructure spanning 10 acres', 'Additional 20 acres earmarked for expansion', 'Specialisation in cold-forged shafts, press forgings, upset forgings and ring rolling', 'Component weight range of 1–30 kg'] },
    { name: 'Crown Wheel & Pinion Division – Pune, Maharashtra', text: 'Established in 2007, our Pune facility specialises in manufacturing fully finished crown wheels and pinions. With integrated design, machining and engineering capabilities, the facility serves domestic and international automotive manufacturers.',
      points: ['Annual production capacity of 150,000 crown wheels and pinions', 'Advanced gear cutting and precision machining', 'Integrated design and product development', 'Specialised heat treatment and testing infrastructure'] },
    { name: 'Palanpur Engineering & Fabrications – Navi Mumbai, Maharashtra', tag: 'Sister company', text: "Established in 1989, Echjay's sister company, Palanpur Engineering & Fabrications, specialises in upset forgings and machined components for automotive and non-automotive applications.",
      points: ['Monthly production capacity of 600 MT', 'Specialised upset forging capabilities', 'Integrated machining and heat treatment facilities', 'Manufacturing of shafts, pinions, spindle housings and other engineering components'] },
  ],
  capTitle: 'From Raw Material to Finished Component.',
  capIntro: 'Our comprehensive manufacturing capabilities enable us to deliver customised solutions across a wide range of component sizes, complexities and applications. Supported by advanced machinery, automation and engineering expertise, our processes are designed to ensure precision, quality and operational efficiency.',
};
export const capabilities = [
  { key: 'forging', letter: 'A', name: 'Forging', intro: 'Echjay offers four core forging technologies, providing the flexibility to manufacture components across diverse industry requirements.',
    table: [['Hot Forging', 'Manufacturing of complex components through closed-die forging, presses, hammers and upsetters.'], ['Cold Forging', 'High-precision manufacturing with improved material utilisation, dimensional accuracy and reduced machining requirements.'], ['Warm Forging', 'Combines the advantages of hot and cold forging to achieve an effective balance of precision, formability and material efficiency.'], ['Ring Rolling', 'Production of seamless rings, flanges and profiled components for specialised industrial applications.']],
    listTitle: 'Technical highlights', list: ['Hydraulic presses of up to 2,500 tonnes', 'Cold-forged components weighing up to 17 kg', 'Select closed-die forgings weighing up to 350 kg', 'Ring rolling diameters of up to 2.5 metres', 'Automated and robotic production systems'] },
  { key: 'machining', letter: 'B', name: 'Precision Machining', intro: 'Our machining facilities transform forged components into precision-engineered, fully finished products that meet specific customer requirements.',
    listTitle: 'Core capabilities', list: ['CNC turning and machining', 'Vertical machining centres', 'Gear cutting, hobbing and shaping', 'Spline rolling and broaching', 'Precision grinding and honing', 'Crown wheel and pinion manufacturing'],
    note: 'Our CNC and Gear Shop produces over 600,000 machined components every month.' },
  { key: 'heat-treatment', letter: 'C', name: 'Heat Treatment', intro: 'Our in-house heat treatment facilities enhance the strength, durability and mechanical properties of components, ensuring reliable performance across demanding applications.',
    listTitle: 'Core capabilities', list: ['Isothermal annealing', 'Normalising', 'Hardening and tempering', 'Gas carburising', 'Gas nitriding', 'Induction hardening', 'Water, polymer and oil quenching'] },
  { key: 'engineering', letter: 'D', name: 'Engineering & Development', intro: 'Our engineering team works closely with customers from the initial design stage through to production, developing solutions that optimise component performance, manufacturability and cost.',
    listTitle: 'Core capabilities', list: ['Product and process development', 'CAD, CAM and CAE capabilities', 'Design and process optimisation', 'Value engineering', 'Production Part Approval Process (PPAP)', 'Customer-specific engineering solutions'] },
  { key: 'quality-testing', letter: 'E', name: 'Quality & Testing Infrastructure', intro: 'Quality is integrated into every stage of our manufacturing process. Our in-house laboratories and inspection facilities ensure that components meet stringent dimensional, metallurgical and performance requirements.',
    listTitle: 'Core capabilities', list: ['Mechanical and metallurgical testing', 'Chemical and spectrometric analysis', 'Precision dimensional inspection', 'Non-destructive testing (NDT)', 'In-house calibration and metrology', 'Computer-aided process and quality control', 'Precision gear measurement'] },
];
