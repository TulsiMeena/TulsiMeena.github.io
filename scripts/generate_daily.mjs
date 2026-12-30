import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, escapeHtml, buildSeo } from './build_seo.mjs';

const NICHES = [
  {
    slug: 'suryagrid-solar',
    brand: 'SuryaGrid Solar',
    tagline: 'Clean rooftop energy engineered for Indian homes.',
    category: 'Business',
    bg: '#F8F6F1',
    surface: '#FFFFFF',
    ink: '#18211C',
    muted: '#536158',
    accent: '#C95A12',
    accentDark: '#1E352B',
    unit: 'System Size',
    cityHint: 'Jaipur, Rajasthan',
    description: 'Rooftop solar showcase featuring residential and commercial system tiers, subsidy-aware planning estimates, and a copyable site survey brief.',
    keywords: 'rooftop solar calculator India, solar panels Jaipur, home solar estimate',
    tags: ['Solar Energy', '₹ Calculator', 'Survey Brief'],
    items: [
      { id: 's1', group: 'Residential', name: '3 kW Home Starter', price: 165000, note: 'Ideal for 2–3 BHK homes running fans, fridge, lights, and one AC.' },
      { id: 's2', group: 'Residential', name: '5 kW Family Grid', price: 255000, note: 'Balanced generation for modern homes with two ACs and water pump.' },
      { id: 's3', group: 'Commercial', name: '10 kW Office Array', price: 490000, note: 'High-efficiency monocrystalline array for clinics, shops, and offices.' },
      { id: 's4', group: 'Storage', name: 'Lithium Backup Add-On', price: 85000, note: 'Compact LiFePO4 battery module for seamless evening backup.' },
      { id: 's5', group: 'Maintenance', name: 'Annual Care Plan', price: 9500, note: 'Scheduled cleaning visits, inverter diagnostics, and output reporting.' },
      { id: 's6', group: 'Commercial', name: 'Net-Metering Desk', price: 18000, note: 'Documentation coordination and DISCOM commissioning support.' }
    ],
    faqs: [
      { q: 'Are these solar system prices final quotes?', a: 'No. Values are illustrative Indian-rupee benchmarks created for demonstration only; real pricing depends on roof structure, brand choice, and local subsidies.' },
      { q: 'How does the planning estimator work?', a: 'Select one or more solar packages to preview combined illustrative cost, then copy your brief locally. Nothing is submitted online.' },
      { q: 'Who built this demonstration website?', a: 'Developed by Amit Meena with TECHNICAL (@_Technical_01), owned by Aman Meena.' }
    ]
  },
  {
    slug: 'ivory-dental-care',
    brand: 'Ivory Dental Care',
    tagline: 'Calm, transparent dentistry designed around comfort.',
    category: 'Editorial',
    bg: '#F7F8F7',
    surface: '#FFFFFF',
    ink: '#172226',
    muted: '#53656B',
    accent: '#2A6F72',
    accentDark: '#163B3D',
    cityHint: 'Jaipur',
    description: 'Minimalist dental clinic showcase with treatment filtering, transparent illustrative ₹ care estimates, and an appointment visit planner.',
    keywords: 'dental clinic website design, dentist cost planner India, smile care demo',
    tags: ['Healthcare', 'Care Planner', 'Accessible UI'],
    items: [
      { id: 'd1', group: 'Preventive', name: 'Full Checkup & Scaling', price: 1200, note: 'Consultation, digital screening review, and ultrasonic cleaning.' },
      { id: 'd2', group: 'Cosmetic', name: 'Enamel Brightening', price: 6500, note: 'Gentle in-clinic polishing and shade-matched brightening plan.' },
      { id: 'd3', group: 'Restorative', name: 'Composite Filling', price: 1800, note: 'Tooth-coloured restoration shaped for a natural bite finish.' },
      { id: 'd4', group: 'Orthodontics', name: 'Aligner Consultation', price: 900, note: 'Smile alignment assessment and staged treatment roadmap.' },
      { id: 'd5', group: 'Restorative', name: 'Ceramic Crown', price: 7800, note: 'Custom-milled metal-free crown for durable strength.' },
      { id: 'd6', group: 'Preventive', name: 'Pediatric Wellness Visit', price: 850, note: 'Friendly checkup and preventive hygiene guidance for kids.' }
    ],
    faqs: [
      { q: 'Can I book a real dental appointment here?', a: 'No. This is a fictional clinic interface demonstrating responsive UX, structured SEO, and interactive visit planning.' },
      { q: 'Are clinical fees real medical advice?', a: 'No. Every fee shown is an illustrative sample figure in INR for demonstration purposes only.' },
      { q: 'Who owns the TECHNICAL brand credited below?', a: 'TECHNICAL (@_Technical_01) is owned by Aman Meena; web development is by Amit Meena.' }
    ]
  },
  {
    slug: 'mitti-bakehouse',
    brand: 'Mitti Bakehouse',
    tagline: 'Slow-fermented sourdough, seasonal tarts, and warm loaves.',
    category: 'Hospitality',
    bg: '#FAF5EE',
    surface: '#FFFFFF',
    ink: '#241A14',
    muted: '#695547',
    accent: '#A94F22',
    accentDark: '#3B1F12',
    cityHint: 'Udaipur',
    description: 'Artisanal bakery storefront concept featuring daily bake categories, eggless filtering, and a custom celebration box planner.',
    keywords: 'artisan bakery website, sourdough menu demo, party box calculator',
    tags: ['Bakery', 'Box Planner', 'Responsive'],
    items: [
      { id: 'b1', group: 'Sourdough', name: 'Country Seeded Loaf', price: 320, note: '36-hour naturally leavened boule toasted with flax and sesame.' },
      { id: 'b2', group: 'Pastry', name: 'Cardamom Morning Bun', price: 180, note: 'Flaky laminated swirl scented with freshly crushed green cardamom.' },
      { id: 'b3', group: 'Cake', name: 'Dark Chocolate Tart', price: 1150, note: 'Single-origin ganache in a crisp roasted-cocoa shortcrust shell.' },
      { id: 'b4', group: 'Pastry', name: 'Almond Frangipane Croissant', price: 240, note: 'Twice-baked butter croissant filled with toasted almond cream.' },
      { id: 'b5', group: 'Sourdough', name: 'Roasted Garlic Focaccia', price: 360, note: 'Olive-oil slab topped with rosemary and sweet confit garlic.' },
      { id: 'b6', group: 'Gift Box', name: 'Weekend Tasting Box (6)', price: 980, note: 'Curated assortment of morning pastries and seasonal mini tarts.' }
    ],
    faqs: [
      { q: 'Does Mitti Bakehouse take live food orders?', a: 'No. This page is a fictional hospitality portfolio demo designed by Amit Meena.' },
      { q: 'Is the tasting box estimator stored on a server?', a: 'No. Everything runs strictly in your browser with copy-to-clipboard support.' },
      { q: 'Where can I follow new daily demos?', a: 'Follow TECHNICAL (@_Technical_01), owned by Aman Meena, or browse the hub sitemap.' }
    ]
  },
  {
    slug: 'kinetix-athletics',
    brand: 'Kinetix Athletics',
    tagline: 'Strength, mobility, and endurance training without noise.',
    category: 'Business',
    bg: '#F4F4F2',
    surface: '#FFFFFF',
    ink: '#15171A',
    muted: '#525860',
    accent: '#C4451D',
    accentDark: '#161A20',
    cityHint: 'Jaipur',
    description: 'Modern fitness studio concept with program filtering, membership pass selection, and an interactive monthly training budget builder.',
    keywords: 'fitness studio website, gym membership planner India, training demo',
    tags: ['Fitness', 'Pass Builder', 'SEO Ready'],
    items: [
      { id: 'k1', group: 'Membership', name: 'Open Floor Monthly', price: 2800, note: 'Full access to free weights, racks, and conditioning turf.' },
      { id: 'k2', group: 'Classes', name: 'Mobility & Core Pack', price: 1900, note: 'Eight guided evening sessions focused on posture and joint health.' },
      { id: 'k3', group: 'Coaching', name: 'Personal Training (12)', price: 9600, note: 'Structured 1-on-1 block tailored around progressive strength goals.' },
      { id: 'k4', group: 'Membership', name: 'Quarterly All-Access', price: 7800, note: 'Floor access plus group conditioning classes for three months.' },
      { id: 'k5', group: 'Recovery', name: 'Sports Assessment', price: 1500, note: 'Baseline movement screen and customized warm-up blueprint.' },
      { id: 'k6', group: 'Classes', name: 'Weekend Run Club', price: 700, note: 'Coached pacing sessions with route planning and cooldown drills.' }
    ],
    faqs: [
      { q: 'Are these active gym memberships?', a: 'No. Kinetix Athletics is an illustrative web design showcase by Amit Meena.' },
      { q: 'How are totals computed?', a: 'Selected sample items are summed locally inside your browser in Indian rupees.' },
      { q: 'What SEO standards are included?', a: 'Semantic HTML5, canonical URL, Open Graph tags, JSON-LD graph, and sitemap updates.' }
    ]
  },
  {
    slug: 'northline-digital',
    brand: 'Northline Digital',
    tagline: 'Focused web engineering and search systems for growing teams.',
    category: 'Business',
    bg: '#F6F7F9',
    surface: '#FFFFFF',
    ink: '#151922',
    muted: '#4E5869',
    accent: '#2352A3',
    accentDark: '#10213E',
    cityHint: 'New Delhi',
    description: 'Clean digital studio website concept with service filtering, sprint package selection, and an instant project scope estimator.',
    keywords: 'digital agency template, web development package estimator, SEO agency demo',
    tags: ['Agency', 'Scope Estimator', 'Schema'],
    items: [
      { id: 'n1', group: 'Design', name: 'Brand & UI System', price: 24000, note: 'Typography, color tokens, responsive grid specs, and core components.' },
      { id: 'n2', group: 'Engineering', name: 'Landing Page Build', price: 18000, note: 'Fast static HTML/CSS/JS site with accessibility and animations.' },
      { id: 'n3', group: 'SEO', name: 'Technical SEO Audit', price: 12000, note: 'Crawl review, canonical fixes, Core Web Vitals, and schema markup.' },
      { id: 'n4', group: 'Engineering', name: 'Interactive Web Tool', price: 32000, note: 'Custom browser calculator, configurator, or filterable catalogue.' },
      { id: 'n5', group: 'SEO', name: 'Content & Schema Pack', price: 15000, note: 'Structured JSON-LD templates, sitemaps, and internal linking plan.' },
      { id: 'n6', group: 'Design', name: 'UX Refresh Sprint', price: 21000, note: 'Targeted conversion and mobile layout polish for an existing site.' }
    ],
    faqs: [
      { q: 'Is Northline Digital an actual agency?', a: 'No. This is a fictional demonstration site generated for the Amit Meena daily portfolio hub.' },
      { q: 'How can I contact the actual developer?', a: 'Email Amit Meena at amitda@proton.me or visit TECHNICAL (@_Technical_01) owned by Aman Meena.' },
      { q: 'Can this layout be customized for a real company?', a: 'Yes, the clean modular HTML/CSS structure adapts easily to real client branding and domains.' }
    ]
  },
  {
    slug: 'prana-courtyard',
    brand: 'Prana Courtyard',
    tagline: 'Breath, posture, and unhurried morning practice.',
    category: 'Editorial',
    bg: '#F4F5F0',
    surface: '#FFFFFF',
    ink: '#1C221A',
    muted: '#576153',
    accent: '#4A6B41',
    accentDark: '#20301C',
    cityHint: 'Rishikesh',
    description: 'Serene yoga and breathwork studio showcase with class type filters, retreat modules, and a flexible pass planner.',
    keywords: 'yoga studio website, wellness retreat planner, calm editorial web design',
    tags: ['Wellness', 'Pass Planner', 'Editorial'],
    items: [
      { id: 'p1', group: 'Daily', name: 'Sunrise Hatha (12)', price: 2600, note: 'Alignment-led morning sessions suitable for beginners and regulars.' },
      { id: 'p2', group: 'Daily', name: 'Evening Breathwork', price: 1800, note: 'Guided pranayama and quiet restorative relaxation.' },
      { id: 'p3', group: 'Retreat', name: 'Weekend Reset Pass', price: 6800, note: 'Four immersive sessions, herbal tea circle, and practice journal.' },
      { id: 'p4', group: 'Private', name: '1-on-1 Posture Session', price: 1600, note: 'Tailored mobility flow addressing desk tension and breathing.' },
      { id: 'p5', group: 'Retreat', name: 'Sound & Stillness Evening', price: 950, note: 'Acoustic wind-down designed for deeper rest.' },
      { id: 'p6', group: 'Private', name: 'Home Practice Blueprint', price: 2100, note: 'Custom 20-minute daily sequence recorded as a reference guide.' }
    ],
    faqs: [
      { q: 'Is this a live booking system?', a: 'No. Prana Courtyard is a fictional wellness showcase demonstrating clean design and SEO.' },
      { q: 'Are prices actual retreat fees?', a: 'No. All values are illustrative INR sample figures.' },
      { q: 'Who maintains this daily showcase series?', a: 'Amit Meena (Web Development) with TECHNICAL (@_Technical_01), owned by Aman Meena.' }
    ]
  },
  {
    slug: 'frame-and-salt',
    brand: 'Frame & Salt',
    tagline: 'Documentary portraits, brand stories, and quiet light.',
    category: 'Editorial',
    bg: '#F6F4F0',
    surface: '#FFFFFF',
    ink: '#1A1917',
    muted: '#5D5952',
    accent: '#8D5A31',
    accentDark: '#231A13',
    cityHint: 'Jodhpur',
    description: 'Photography studio portfolio concept featuring shoot category filters, print add-ons, and a transparent session brief estimator.',
    keywords: 'photography portfolio website, shoot quote calculator India, editorial layout',
    tags: ['Photography', 'Quote Tool', 'Minimal UI'],
    items: [
      { id: 'f1', group: 'Editorial', name: 'Portrait Session', price: 8500, note: 'Two-hour natural-light shoot with 25 graded high-resolution frames.' },
      { id: 'f2', group: 'Brand', name: 'Product Lookbook', price: 18500, note: 'Half-day styled tabletop session crafted for e-commerce launches.' },
      { id: 'f3', group: 'Events', name: 'Intimate Gathering', price: 24000, note: 'Candid documentary coverage up to five hours with online gallery.' },
      { id: 'f4', group: 'Print', name: 'Archival Linen Album', price: 9500, note: 'Lay-flat cotton rag photo book handcrafted for lasting preservation.' },
      { id: 'f5', group: 'Brand', name: 'Architectural Series', price: 22000, note: 'Dawn-to-dusk interior and courtyard compositions for studios.' },
      { id: 'f6', group: 'Print', name: 'Framed Fine-Art Set', price: 6200, note: 'Trio of museum-grade matte prints in solid oak frames.' }
    ],
    faqs: [
      { q: 'Are these active studio bookings?', a: 'No. Frame & Salt is a portfolio demonstration website built by Amit Meena.' },
      { q: 'Does the brief copy form upload images or info?', a: 'No. All planner actions stay entirely local inside your browser.' },
      { q: 'How do I reach TECHNICAL?', a: 'Visit @_Technical_01 on Instagram, owned by Aman Meena.' }
    ]
  },
  {
    slug: 'codebridge-academy',
    brand: 'CodeBridge Academy',
    tagline: 'Hands-on web engineering cohorts built from real projects.',
    category: 'Tools',
    bg: '#F5F6FA',
    surface: '#FFFFFF',
    ink: '#161B29',
    muted: '#505A70',
    accent: '#2F55B8',
    accentDark: '#121E3D',
    cityHint: 'Jaipur',
    description: 'EdTech learning portal concept with track filtering, self-paced vs mentor bundles, and an interactive tuition estimator.',
    keywords: 'coding bootcamp website demo, web development syllabus planner, EdTech UI',
    tags: ['EdTech', 'Track Planner', 'Structured SEO'],
    items: [
      { id: 'c1', group: 'Frontend', name: 'HTML, CSS & Responsive Lab', price: 2400, note: 'Semantic markup, modern grids, accessibility, and clean motion.' },
      { id: 'c2', group: 'Frontend', name: 'JavaScript Projects Track', price: 3600, note: 'Build interactive planners, APIs, state logic, and DOM utilities.' },
      { id: 'c3', group: 'SEO', name: 'Technical SEO Bootcamp', price: 2200, note: 'Core Web Vitals, schema graphs, sitemaps, and search audits.' },
      { id: 'c4', group: 'Backend', name: 'Node.js & Automation', price: 4200, note: 'CLI scripts, GitHub Actions scheduling, and static site pipelines.' },
      { id: 'c5', group: 'Career', name: 'Portfolio Review Clinic', price: 1400, note: 'Focused feedback on live GitHub projects and README craft.' },
      { id: 'c6', group: 'Frontend', name: 'UI Systems Workshop', price: 2900, note: 'Design tokens, spacing rhythm, and contrast verification.' }
    ],
    faqs: [
      { q: 'Can I enroll in real classes here?', a: 'No. This is an educational demo interface crafted for Amit Meena’s daily web series.' },
      { q: 'Are course prices real?', a: 'No. All tuition numbers are sample INR placeholders.' },
      { q: 'Who curates the tech community?', a: 'Aman Meena leads TECHNICAL (@_Technical_01) with web development by Amit Meena.' }
    ]
  },
  {
    slug: 'vana-botanicals',
    brand: 'Vana Botanicals',
    tagline: 'Simple plant-forward skincare formulated for humid climates.',
    category: 'Business',
    bg: '#F7F6F1',
    surface: '#FFFFFF',
    ink: '#1E211B',
    muted: '#5D6156',
    accent: '#6E7238',
    accentDark: '#262916',
    cityHint: 'Jaipur',
    description: 'Clean skincare storefront concept with skin-concern filters, ingredient highlights, and a custom daily routine builder.',
    keywords: 'skincare store website demo, routine builder tool, botanical UI design',
    tags: ['Skincare', 'Routine Builder', 'Clean UI'],
    items: [
      { id: 'v1', group: 'Cleanse', name: 'Oat & Vetiver Gel Wash', price: 540, note: 'Low-foam daily cleanser that leaves the skin barrier calm.' },
      { id: 'v2', group: 'Treat', name: 'Niacinamide Mist', price: 680, note: 'Lightweight balancing essence suited for warm afternoons.' },
      { id: 'v3', group: 'Moisturise', name: 'Cloud Rice Cream', price: 890, note: 'Breathable gel-cream with ceramides and soothing rice extract.' },
      { id: 'v4', group: 'Protect', name: 'Fluid Mineral SPF 50', price: 960, note: 'Zero-cast matte daily sun fluid for outdoor commutes.' },
      { id: 'v5', group: 'Treat', name: 'Rosehip Night Elixir', price: 1120, note: 'Cold-pressed botanical oil blend for overnight comfort.' },
      { id: 'v6', group: 'Cleanse', name: 'Kaolin Clay Mask', price: 720, note: 'Weekly gentle polish formulated without harsh fragrance.' }
    ],
    faqs: [
      { q: 'Does Vana Botanicals ship real cosmetics?', a: 'No. This is a fictional e-commerce demonstration built for portfolio and SEO study.' },
      { q: 'Is any personal info stored?', a: 'No. Selecting products updates only local browser memory.' },
      { q: 'Who built this site?', a: 'Web Development by Amit Meena; official brand partner TECHNICAL (@_Technical_01), owner Aman Meena.' }
    ]
  },
  {
    slug: 'horizon-trails',
    brand: 'Horizon Trails',
    tagline: 'Slow regional journeys across forts, dunes, and hills.',
    category: 'Hospitality',
    bg: '#F7F5F0',
    surface: '#FFFFFF',
    ink: '#1C1E1C',
    muted: '#575B55',
    accent: '#B55B24',
    accentDark: '#1F2F34',
    cityHint: 'Rajasthan',
    description: 'Boutique travel showcase with destination filtering, curated heritage circuits, and an instant trip budget estimator.',
    keywords: 'Rajasthan travel website demo, itinerary planner India, boutique tour UI',
    tags: ['Travel', 'Trip Planner', 'Editorial'],
    items: [
      { id: 'h1', group: 'Heritage', name: 'Jaipur–Amber Weekend', price: 12500, note: 'Guided architecture walks, sunrise fort visit, and artisan studios.' },
      { id: 'h2', group: 'Desert', name: 'Jaisalmer Starlight Camp', price: 18400, note: 'Quiet dune stay with acoustic folk evening and morning trail.' },
      { id: 'h3', group: 'Lakes', name: 'Udaipur Courtyard Escape', price: 16200, note: 'Three days of heritage havelis, boat crossings, and slow dining.' },
      { id: 'h4', group: 'Hills', name: 'Mount Abu Forest Walk', price: 10900, note: 'Cool-climate trails, viewpoint sunrise, and local cafe map.' },
      { id: 'h5', group: 'Add-On', name: 'Private Chauffeur Sedan', price: 4800, note: 'Intercity pickup and comfortable air-conditioned transfers.' },
      { id: 'h6', group: 'Heritage', name: 'Bundi Stepwell Trail', price: 9600, note: 'Offbeat mural palaces, baoris, and peaceful rooftop stays.' }
    ],
    faqs: [
      { q: 'Are these real tour packages?', a: 'No. Horizon Trails is an original fictional showcase created by Amit Meena.' },
      { q: 'How are trip estimates calculated?', a: 'Choose routes and add-ons to preview a sample INR total directly in your browser.' },
      { q: 'Where can I see more designs?', a: 'Return to the Amit Meena Studio hub or follow TECHNICAL (@_Technical_01).' }
    ]
  },
  {
    slug: 'harit-farms',
    brand: 'Harit Farms',
    tagline: 'Fresh seasonal produce harvested within twelve hours of delivery.',
    category: 'Business',
    bg: '#F4F7F2',
    surface: '#FFFFFF',
    ink: '#1A2418',
    muted: '#53624F',
    accent: '#3F7230',
    accentDark: '#1A3015',
    cityHint: 'Jaipur',
    description: 'Farm-to-table produce store concept with harvest filters and an interactive weekly kitchen basket calculator.',
    keywords: 'organic farm website demo, vegetable basket planner India, grocery UI',
    tags: ['Organic', 'Basket Planner', 'Mobile First'],
    items: [
      { id: 'g1', group: 'Greens', name: 'Hydroponic Salad Box', price: 290, note: 'Crisp lettuce, baby spinach, and rocket rinsed in cool spring water.' },
      { id: 'g2', group: 'Staples', name: 'Heirloom Sharbati Atta (5kg)', price: 420, note: 'Stone-ground whole wheat milled in small weekly batches.' },
      { id: 'g3', group: 'Dairy', name: 'Bilona Desi Ghee (500ml)', price: 850, note: 'Slow-churned small-batch farm ghee in reusable glass jars.' },
      { id: 'g4', group: 'Fruits', name: 'Seasonal Citrus Crate', price: 510, note: 'Tree-ripened oranges and sweet lime selected at peak flavor.' },
      { id: 'g5', group: 'Pantry', name: 'Raw Forest Honey', price: 460, note: 'Unheated floral honey harvested responsibly from Rajasthan belts.' },
      { id: 'g6', group: 'Staples', name: 'Cold-Pressed Mustard Oil', price: 340, note: 'Wood-pressed pure mustard oil bottled fresh every week.' }
    ],
    faqs: [
      { q: 'Does Harit Farms accept orders?', a: 'No. This page is a fictional agricultural storefront demo by Amit Meena.' },
      { q: 'Are basket items saved anywhere?', a: 'Nothing leaves your device; the basket calculates purely client-side.' },
      { q: 'Who owns the channel badge?', a: 'TECHNICAL (@_Technical_01) is owned by Aman Meena.' }
    ]
  },
  {
    slug: 'ledgercraft-india',
    brand: 'LedgerCraft India',
    tagline: 'Clear bookkeeping, GST filings, and startup compliance.',
    category: 'Tools',
    bg: '#F6F7F6',
    surface: '#FFFFFF',
    ink: '#171C1B',
    muted: '#4E5A58',
    accent: '#1E635A',
    accentDark: '#122E2B',
    cityHint: 'Jaipur',
    description: 'Modern CA & compliance advisory concept with service filtering, startup checklists, and an annual retainer estimator.',
    keywords: 'CA firm website design, GST compliance planner India, accounting UI demo',
    tags: ['Finance', 'Retainer Tool', 'SEO Schema'],
    items: [
      { id: 'l1', group: 'Tax', name: 'GST Monthly Filing', price: 2500, note: 'Reconciliation, return preparation, and timely filing calendar.' },
      { id: 'l2', group: 'Tax', name: 'Income Tax Review', price: 3500, note: 'Personal or proprietorship filing with deduction walkthrough.' },
      { id: 'l3', group: 'Setup', name: 'MSME & Registration Desk', price: 4800, note: 'Guided documentation checklist for new digital businesses.' },
      { id: 'l4', group: 'Advisory', name: 'Quarterly Bookkeeping', price: 8500, note: 'Clean ledger reviews, cash-flow summaries, and invoice hygiene.' },
      { id: 'l5', group: 'Setup', name: 'Startup Pitch Model', price: 11000, note: 'Simple 12-month revenue and runway spreadsheet review.' },
      { id: 'l6', group: 'Advisory', name: 'TDS Compliance Pack', price: 3200, note: 'Quarterly deduction verification and return preparation.' }
    ],
    faqs: [
      { q: 'Is this financial or legal advice?', a: 'No. LedgerCraft India is a fictional interface concept demonstrating clean UX and SEO.' },
      { q: 'Are retainer prices real?', a: 'No. Every INR fee is an illustrative sample value.' },
      { q: 'Who built the daily site generator?', a: 'Web Development by Amit Meena with TECHNICAL (@_Technical_01), owner Aman Meena.' }
    ]
  },
  {
    slug: 'chak-pottery',
    brand: 'Chak Pottery',
    tagline: 'Wheel-thrown stoneware and calm weekend clay workshops.',
    category: 'Editorial',
    bg: '#F7F3EE',
    surface: '#FFFFFF',
    ink: '#221B16',
    muted: '#64574D',
    accent: '#9C5232',
    accentDark: '#2E2119',
    cityHint: 'Alwar',
    description: 'Ceramic workshop showcase featuring studio classes, tableware collections, and an easy session & piece shortlist.',
    keywords: 'pottery studio website, ceramic workshop planner, minimalist craft UI',
    tags: ['Craft', 'Workshop Plan', 'Artisan UI'],
    items: [
      { id: 'p1', group: 'Workshop', name: 'Wheel Trial (2 Hours)', price: 1450, note: 'Guided introduction covering centering, pulling walls, and trimming.' },
      { id: 'p2', group: 'Workshop', name: 'Hand-Building Intensive', price: 2200, note: 'Craft custom mugs or incense holders with textured natural clay.' },
      { id: 'p3', group: 'Tableware', name: 'Speckled Pour-Over Mug', price: 680, note: 'Dishwasher-safe stoneware finished in warm ash glaze.' },
      { id: 'p4', group: 'Tableware', name: 'Nesting Bowl Trio', price: 1850, note: 'Three matte oatmeal serving bowls thrown by hand.' },
      { id: 'p5', group: 'Workshop', name: 'Monthly Open Studio', price: 5400, note: 'Eight independent wheel hours plus kiln firing allowance.' },
      { id: 'p6', group: 'Tableware', name: 'Terracotta Water Carafe', price: 1290, note: 'Naturally cooling bedside pitcher paired with matching tumbler.' }
    ],
    faqs: [
      { q: 'Can I book real pottery seats here?', a: 'No. Chak Pottery is an illustrative demo website created by Amit Meena.' },
      { q: 'How does the shortlist tool work?', a: 'Pick workshops or pieces to see an estimated total and copy your note.' },
      { q: 'Which Instagram channel is partnered?', a: 'TECHNICAL (@_Technical_01), owned by Aman Meena.' }
    ]
  },
  {
    slug: 'quarry-desk',
    brand: 'Quarry Desk',
    tagline: 'Daylight coworking built for makers, coders, and quiet calls.',
    category: 'Business',
    bg: '#F5F4F1',
    surface: '#FFFFFF',
    ink: '#181817',
    muted: '#575652',
    accent: '#C45111',
    accentDark: '#21201E',
    cityHint: 'Jaipur',
    description: 'Architectural coworking showcase with pass filtering, meeting room bundles, and an interactive monthly team estimator.',
    keywords: 'coworking space website demo, desk pricing calculator India, workspace UI',
    tags: ['Workspace', 'Desk Estimator', 'Modern UI'],
    items: [
      { id: 'q1', group: 'Passes', name: 'Day Drop-In Desk', price: 450, note: 'Fast fiber Wi-Fi, ergonomic chair, and bottomless filter coffee.' },
      { id: 'q2', group: 'Passes', name: 'Dedicated Monthly Desk', price: 6500, note: 'Reserved workstation, lockable drawer, and meeting room credits.' },
      { id: 'q3', group: 'Rooms', name: 'Focus Call Booth (4h)', price: 600, note: 'Acoustically treated cabin ideal for interviews and client demos.' },
      { id: 'q4', group: 'Teams', name: '4-Seat Private Cabin', price: 24000, note: 'Glass-fronted studio suite with whiteboard wall and AC control.' },
      { id: 'q5', group: 'Rooms', name: 'Boardroom Half-Day', price: 2800, note: '10-seat table equipped with 4K display and wireless casting.' },
      { id: 'q6', group: 'Passes', name: 'Weekend Creator Pass', price: 1800, note: 'Quiet Saturday and Sunday access for independent builders.' }
    ],
    faqs: [
      { q: 'Is Quarry Desk an open building?', a: 'No. This is a fictional workspace demonstration on the Amit Meena daily hub.' },
      { q: 'Are monthly desk rates accurate for booking?', a: 'No. Prices are illustrative benchmarks in INR only.' },
      { q: 'How are new demos created?', a: 'Automatically every day via GitHub Actions using pure static HTML, CSS, and JS.' }
    ]
  },
  {
    slug: 'nilgiri-leaf',
    brand: 'Nilgiri Leaf Co.',
    tagline: 'Single-estate loose leaf teas packed at harvest peak.',
    category: 'Hospitality',
    bg: '#F4F6F1',
    surface: '#FFFFFF',
    ink: '#17201A',
    muted: '#505E54',
    accent: '#496E3C',
    accentDark: '#1A2B18',
    cityHint: 'Ooty',
    description: 'Fine tea catalogue concept featuring harvest flush filters, brewing notes, and a curated tasting tin planner.',
    keywords: 'tea estate website demo, loose leaf catalogue, gift box planner India',
    tags: ['Tea House', 'Tin Planner', 'Editorial'],
    items: [
      { id: 't1', group: 'Green', name: 'Silver Tip White (50g)', price: 690, note: 'Delicate sun-dried buds with crisp honeyed floral notes.' },
      { id: 't2', group: 'Black', name: 'First Flush Nilgiri (100g)', price: 520, note: 'Bright amber liquor offering citrus aroma and clean finish.' },
      { id: 't3', group: 'Masala', name: 'Whole Spice Chai Blend', price: 380, note: 'Strong Assam CTC paired with cardamom, ginger, and clove.' },
      { id: 't4', group: 'Oolong', name: 'High-Grown Amber Oolong', price: 780, note: 'Lightly roasted leaf balancing toasted apricot and warmth.' },
      { id: 't5', group: 'Gift', name: 'Three-Tin Discovery Set', price: 1450, note: 'Matte steel caddies packaged in a reusable kraft box.' },
      { id: 't6', group: 'Tool', name: 'Borosilicate Infuser Pot', price: 1120, note: '600ml heat-safe teapot with precision steel mesh filter.' }
    ],
    faqs: [
      { q: 'Can I purchase tea here?', a: 'No. Nilgiri Leaf Co. is a fictional portfolio showcase built by Amit Meena.' },
      { q: 'Is the cart connected to payments?', a: 'No. It works only as an interactive browser demonstration.' },
      { q: 'Who owns TECHNICAL?', a: 'TECHNICAL (@_Technical_01) is owned by Aman Meena.' }
    ]
  },
  {
    slug: 'align-rehab',
    brand: 'Align Rehab',
    tagline: 'Evidence-led physiotherapy for pain-free movement.',
    category: 'Editorial',
    bg: '#F5F7F8',
    surface: '#FFFFFF',
    ink: '#172126',
    muted: '#53626A',
    accent: '#2D627A',
    accentDark: '#16313E',
    cityHint: 'Jaipur',
    description: 'Physiotherapy studio demo with recovery track filtering, home mobility plans, and a transparent session package calculator.',
    keywords: 'physiotherapy website design, rehab session estimator, healthcare UX',
    tags: ['Health', 'Session Plan', 'Accessible'],
    items: [
      { id: 'r1', group: 'Consult', name: 'Initial Mobility Assessment', price: 950, note: '45-minute posture, range-of-motion, and root-cause evaluation.' },
      { id: 'r2', group: 'Back & Neck', name: 'Desk Recovery Track (6)', price: 4200, note: 'Targeted strengthening for upper back, neck, and lumbar relief.' },
      { id: 'r3', group: 'Sports', name: 'Knee Return-to-Run Plan', price: 6500, note: 'Progressive stability drills monitored across eight guided visits.' },
      { id: 'r4', group: 'Manual', name: 'Release & Dry Needling', price: 1100, note: 'Focused soft-tissue care paired with active recovery exercises.' },
      { id: 'r5', group: 'Home', name: 'Senior Balance Program', price: 5400, note: 'Gentle strength and fall-prevention training tailored for home.' },
      { id: 'r6', group: 'Consult', name: 'Ergonomic Desk Audit', price: 1300, note: 'Practical screen, chair, and break checklist for remote teams.' }
    ],
    faqs: [
      { q: 'Is Align Rehab a medical clinic?', a: 'No. This page is a fictional UI demonstration built by Amit Meena.' },
      { q: 'Does this offer medical advice?', a: 'No. Always consult a qualified healthcare professional for clinical care.' },
      { q: 'Who designed this daily publishing hub?', a: 'Amit Meena (Web Development) with TECHNICAL (@_Technical_01), owned by Aman Meena.' }
    ]
  },
  {
    slug: 'signaldesk-saas',
    brand: 'SignalDesk',
    tagline: 'Simple uptime monitoring and status pages for small teams.',
    category: 'Tools',
    bg: '#F4F5F8',
    surface: '#FFFFFF',
    ink: '#131620',
    muted: '#4E5567',
    accent: '#D15410',
    accentDark: '#161B26',
    cityHint: 'Remote · India',
    description: 'Clean SaaS product concept featuring modular plan cards, add-on filters, and an instant annual/monthly pricing planner.',
    keywords: 'SaaS landing page demo, pricing estimator UI, uptime tool concept',
    tags: ['SaaS', 'Pricing Tool', 'Clean UI'],
    items: [
      { id: 'u1', group: 'Core', name: 'Starter Monitoring', price: 799, note: 'Track 15 HTTPS endpoints with 5-minute global health checks.' },
      { id: 'u2', group: 'Core', name: 'Team Growth Plan', price: 2199, note: '50 monitors, instant alerts, and custom-domain status page.' },
      { id: 'u3', group: 'Add-On', name: 'SSL Expiry Alerts', price: 399, note: 'Proactive 30/14/7-day renewal warnings across all subdomains.' },
      { id: 'u4', group: 'Add-On', name: 'On-Call SMS Pack', price: 599, note: 'High-priority incident alerts routed across India and globally.' },
      { id: 'u5', group: 'Core', name: 'Agency Multi-Client', price: 4499, note: 'Manage 200 endpoints grouped by branded client workspaces.' },
      { id: 'u6', group: 'Add-On', name: '90-Day Audit Logs', price: 699, note: 'Exportable latency CSVs and monthly SLA summary snapshots.' }
    ],
    faqs: [
      { q: 'Is SignalDesk a live SaaS service?', a: 'No. SignalDesk is a fictional product showcase built to illustrate clean SaaS UX.' },
      { q: 'Are plan prices real billing amounts?', a: 'No. All values are illustrative INR sample rates.' },
      { q: 'Who maintains the repository?', a: 'Amit Meena (@TulsiMeena) with TECHNICAL (@_Technical_01), owner Aman Meena.' }
    ]
  },
  {
    slug: 'paper-lantern-books',
    brand: 'Paper Lantern Books',
    tagline: 'Independent fiction, design monographs, and quiet reading.',
    category: 'Editorial',
    bg: '#FAF7F0',
    surface: '#FFFFFF',
    ink: '#211E19',
    muted: '#605A4F',
    accent: '#9C3F28',
    accentDark: '#26211A',
    cityHint: 'Jaipur',
    description: 'Independent bookshop concept with genre filtering, staff picks, and a monthly curated reading crate builder.',
    keywords: 'independent bookshop website, reading box planner, editorial bookstore UI',
    tags: ['Books', 'Crate Builder', 'Editorial'],
    items: [
      { id: 'bk1', group: 'Fiction', name: 'Contemporary Indian Fiction', price: 450, note: 'Thoughtful paperback picks spotlighting emerging regional voices.' },
      { id: 'bk2', group: 'Design', name: 'Typography Monograph', price: 1290, note: 'Hardcover visual study of print grids and modern digital type.' },
      { id: 'bk3', group: 'Non-Fiction', name: 'Building Quiet Habits', price: 399, note: 'Practical essays on deep focus, writing, and digital calm.' },
      { id: 'bk4', group: 'Bundles', name: 'Two-Book Sunday Crate', price: 890, note: 'Surprise pairing wrapped with a letterpress bookmark.' },
      { id: 'bk5', group: 'Design', name: 'Indian Courtyard Architecture', price: 1850, note: 'Photographic survey of passive cooling and timeless craft.' },
      { id: 'bk6', group: 'Bundles', name: 'Student Reading Pass', price: 1150, note: 'Three hand-selected paperbacks spanning essays, tech, and craft.' }
    ],
    faqs: [
      { q: 'Are these books available to ship?', a: 'No. Paper Lantern Books is a fictional demonstration website by Amit Meena.' },
      { q: 'How do I share my shortlist?', a: 'Use the Copy Plan button to copy formatted text right from your browser.' },
      { q: 'Where can I follow updates?', a: 'TECHNICAL (@_Technical_01) on Instagram, owned by Aman Meena.' }
    ]
  },
  {
    slug: 'lustre-garage',
    brand: 'Lustre Garage',
    tagline: 'Precision detailing, paint correction, and ceramic care.',
    category: 'Business',
    bg: '#F4F4F5',
    surface: '#FFFFFF',
    ink: '#17171A',
    muted: '#53535C',
    accent: '#B94717',
    accentDark: '#18181B',
    cityHint: 'Jaipur',
    description: 'Auto detailing studio showcase with service filtering, protective coating tiers, and an instant bay-visit estimate builder.',
    keywords: 'car detailing website demo, ceramic coating cost India, auto studio UI',
    tags: ['Automotive', 'Quote Builder', 'Fast Static'],
    items: [
      { id: 'a1', group: 'Wash', name: 'Two-Bucket Foam Detail', price: 1200, note: 'Safe pH-neutral wash, wheel arches, and interior dust reset.' },
      { id: 'a2', group: 'Interior', name: 'Deep Cabin Steam', price: 3200, note: 'Fabric extraction, leather conditioning, and glass clarity polish.' },
      { id: 'a3', group: 'Paint', name: 'One-Step Gloss Polish', price: 5800, note: 'Reduces wash swirls and restores rich mirror depth.' },
      { id: 'a4', group: 'Coating', name: '3-Year Ceramic Shield', price: 18500, note: 'Hydrophobic exterior protection suited for dust and harsh sun.' },
      { id: 'a5', group: 'Paint', name: 'Headlight Restoration', price: 1600, note: 'Removes oxidation haze and seals lenses with UV protection.' },
      { id: 'a6', group: 'Wash', name: 'Engine Bay Dressing', price: 1100, note: 'Careful degrease and matte non-greasy trim finish.' }
    ],
    faqs: [
      { q: 'Is Lustre Garage an active garage?', a: 'No. This is a fictional studio showcase developed by Amit Meena.' },
      { q: 'Are ceramic coating prices exact?', a: 'No. Prices vary by car size and condition; displayed values are illustrative demos.' },
      { q: 'Who owns TECHNICAL?', a: 'Aman Meena owns TECHNICAL (@_Technical_01).' }
    ]
  },
  {
    slug: 'marigold-gatherings',
    brand: 'Marigold Gatherings',
    tagline: 'Thoughtful florals, tablescapes, and intimate celebrations.',
    category: 'Hospitality',
    bg: '#FBF7F0',
    surface: '#FFFFFF',
    ink: '#241B15',
    muted: '#665548',
    accent: '#C46414',
    accentDark: '#332011',
    cityHint: 'Udaipur',
    description: 'Event styling concept featuring celebration categories, floral installations, and an interactive gathering budget planner.',
    keywords: 'event planner website demo, wedding decor estimator India, floral UI',
    tags: ['Events', 'Budget Planner', 'Warm Editorial'],
    items: [
      { id: 'm1', group: 'Decor', name: 'Courtyard Marigold Canopy', price: 28000, note: 'Fresh seasonal garlands, brass bells, and warm evening lanterns.' },
      { id: 'm2', group: 'Table', name: 'Intimate Dinner Setting (20)', price: 16500, note: 'Linen runners, ceramic tapers, and handwritten menu cards.' },
      { id: 'm3', group: 'Lighting', name: 'Warm Fairy & Uplight Rig', price: 14000, note: 'Soft tungsten lighting designed for flattering evening photos.' },
      { id: 'm4', group: 'Planning', name: 'Day-Of Coordination', price: 22000, note: 'Run-of-show timeline management and vendor arrivals desk.' },
      { id: 'm5', group: 'Decor', name: 'Minimal Welcome Backdrop', price: 11500, note: 'Textured plaster arch with dried grasses and fresh stems.' },
      { id: 'm6', group: 'Table', name: 'Artisan Favor Hamper (25)', price: 12500, note: 'Hand-packed tea tins, brass bookmarks, and cotton ribbon.' }
    ],
    faqs: [
      { q: 'Can I book real wedding decor here?', a: 'No. Marigold Gatherings is a fictional showcase built by Amit Meena.' },
      { q: 'How does the planner help?', a: 'It lets you combine decor modules and copy an organized enquiry brief.' },
      { q: 'Where can I view more sites?', a: 'Visit the Amit Meena Studio archive or TECHNICAL (@_Technical_01).' }
    ]
  }
];

function buildSvgHero(niche) {
  const { bg, accent, accentDark, brand, category } = niche;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${escapeHtml(brand)} editorial visual">
  <defs>
    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${escapeHtml(accentDark)}"/>
      <stop offset="100%" stop-color="${escapeHtml(accent)}"/>
    </linearGradient>
    <radialGradient id="g2" cx="72%" cy="28%" r="52%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="720" fill="${escapeHtml(bg)}"/>
  <rect x="44" y="44" width="1192" height="632" rx="34" fill="url(#g1)"/>
  <rect x="44" y="44" width="1192" height="632" rx="34" fill="url(#g2)"/>
  <circle cx="980" cy="240" r="190" fill="#FFFFFF" fill-opacity="0.09"/>
  <circle cx="1050" cy="490" r="120" fill="#FFFFFF" fill-opacity="0.07"/>
  <rect x="112" y="130" width="120" height="6" rx="3" fill="#FFFFFF" fill-opacity="0.55"/>
  <text x="112" y="192" fill="#FFFFFF" fill-opacity="0.78" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="600" letter-spacing="4">${escapeHtml(category.toUpperCase())}</text>
  <text x="112" y="348" fill="#FFFFFF" font-family="Georgia, serif" font-size="78" font-weight="500">${escapeHtml(brand)}</text>
  <text x="112" y="418" fill="#FFFFFF" fill-opacity="0.82" font-family="system-ui, -apple-system, sans-serif" font-size="26">Amit Meena Web Development &middot; TECHNICAL (@_Technical_01)</text>
  <rect x="112" y="520" width="210" height="52" rx="26" fill="#FFFFFF" fill-opacity="0.16" stroke="#FFFFFF" stroke-opacity="0.35"/>
  <text x="217" y="553" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="600">Interactive Demo</text>
</svg>
`;
}

function getIstDate() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());
  const pick = (t) => parts.find((p) => p.type === t)?.value;
  return `${pick('year')}-${pick('month')}-${pick('day')}`;
}

function parseDateArg() {
  const arg = process.argv.find((a) => a.startsWith('--date='));
  if (!arg) return getIstDate();
  const val = arg.split('=')[1];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(val)) {
    throw new Error(`Invalid --date format: ${val}. Expected YYYY-MM-DD.`);
  }
  return val;
}

async function maybeEnhanceWithGemini(fallbackNiche, date) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return fallbackNiche;

  const prompt = `Create an original fictional Indian business website concept for a daily web design showcase (${date}) inspired by "${fallbackNiche.brand}" (${fallbackNiche.category}). Return STRICT JSON only (no markdown fences) with keys:
- brand (2-3 words, clean original name)
- tagline (8-12 words)
- description (20-28 words describing interactive features & SEO)
- keywords (comma-separated 4-5 SEO terms)
- cityHint (Indian city)
- items (array of exactly 6 objects: {id, group, name, price (integer INR 300-40000), note (12-18 words)})
- faqs (array of exactly 3 objects: {q, a})`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.7 }
        })
      }
    );
    if (!res.ok) {
      console.warn(`Gemini API unavailable (${res.status}); using curated template.`);
      return fallbackNiche;
    }
    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!raw) return fallbackNiche;
    const parsed = JSON.parse(raw);

    if (
      typeof parsed.brand !== 'string' ||
      typeof parsed.tagline !== 'string' ||
      !Array.isArray(parsed.items) ||
      parsed.items.length < 4 ||
      !Array.isArray(parsed.faqs) ||
      parsed.faqs.length < 2
    ) {
      return fallbackNiche;
    }

    return {
      ...fallbackNiche,
      brand: parsed.brand.slice(0, 40),
      tagline: parsed.tagline.slice(0, 110),
      description: String(parsed.description || fallbackNiche.description).slice(0, 220),
      keywords: String(parsed.keywords || fallbackNiche.keywords).slice(0, 160),
      cityHint: String(parsed.cityHint || fallbackNiche.cityHint).slice(0, 40),
      items: parsed.items.slice(0, 6).map((it, idx) => ({
        id: `ai${idx + 1}`,
        group: String(it.group || 'Featured').slice(0, 22),
        name: String(it.name || `Item ${idx + 1}`).slice(0, 48),
        price: Math.max(100, Math.min(999999, Math.round(Number(it.price) || 1500))),
        note: String(it.note || '').slice(0, 160)
      })),
      faqs: parsed.faqs.slice(0, 3).map((f) => ({
        q: String(f.q || '').slice(0, 120),
        a: String(f.a || '').slice(0, 280)
      }))
    };
  } catch (err) {
    console.warn(`Gemini enhancement skipped (${err.message}); using curated template.`);
    return fallbackNiche;
  }
}

function buildDailyHtml(niche, date, folderSlug, siteUrl, owner) {
  const pageUrl = `${siteUrl}/sites/${folderSlug}/`;
  const groups = ['All', ...new Set(niche.items.map((i) => i.group))];
  const filterBtns = groups
    .map(
      (g, idx) =>
        `<button type="button" class="filter" data-filter="${escapeHtml(g)}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${escapeHtml(g)}</button>`
    )
    .join('\n          ');

  const cardsHtml = niche.items
    .map(
      (it) => `          <article class="card" data-group="${escapeHtml(it.group)}" data-search="${escapeHtml(`${it.group} ${it.name} ${it.note}`)}">
            <span class="tag">${escapeHtml(it.group)}</span>
            <h3>${escapeHtml(it.name)}</h3>
            <p>${escapeHtml(it.note)}</p>
            <div class="card-foot">
              <strong>&#8377;${Number(it.price).toLocaleString('en-IN')}</strong>
              <button class="add-btn" type="button" data-id="${escapeHtml(it.id)}" aria-pressed="false">Add to plan</button>
            </div>
          </article>`
    )
    .join('\n');

  const faqHtml = niche.faqs
    .map(
      (f) => `          <details>
            <summary>${escapeHtml(f.q)}</summary>
            <p>${escapeHtml(f.a)}</p>
          </details>`
    )
    .join('\n');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${niche.brand} — ${niche.category} Showcase`,
        description: niche.description,
        datePublished: date,
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', url: `${siteUrl}/`, name: 'Amit Meena Studio · TECHNICAL' },
        author: { '@type': 'Person', name: owner.developer, url: owner.githubUrl },
        publisher: {
          '@type': 'Organization',
          name: owner.brandName,
          founder: { '@type': 'Person', name: owner.brandOwner },
          sameAs: [owner.instagramUrl]
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Amit Meena Studio', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: niche.brand, item: pageUrl }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: niche.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  };

  const safeDataJson = JSON.stringify(niche.items).replace(/</g, '\\u003c');

  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(niche.brand)} — ${escapeHtml(niche.category)} Demo | Amit Meena</title>
  <meta name="description" content="${escapeHtml(niche.description)}">
  <meta name="keywords" content="${escapeHtml(niche.keywords)}, Amit Meena, TECHNICAL, _Technical_01, Aman Meena">
  <meta name="author" content="${escapeHtml(owner.developer)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <meta name="theme-color" content="${escapeHtml(niche.bg)}">
  <link rel="canonical" href="${escapeHtml(pageUrl)}">
  <link rel="icon" type="image/png" sizes="32x32" href="../../assets/favicon-32.png">

  <meta property="og:type" content="article">
  <meta property="og:locale" content="en_IN">
  <meta property="og:site_name" content="Amit Meena Studio · TECHNICAL">
  <meta property="og:title" content="${escapeHtml(niche.brand)} — ${escapeHtml(niche.category)} Showcase">
  <meta property="og:description" content="${escapeHtml(niche.description)}">
  <meta property="og:url" content="${escapeHtml(pageUrl)}">
  <meta property="og:image" content="${escapeHtml(siteUrl)}/assets/og-cover.jpg">
  <meta property="article:published_time" content="${escapeHtml(date)}">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(niche.brand)} — Daily Showcase">
  <meta name="twitter:description" content="${escapeHtml(niche.description)}">
  <meta name="twitter:image" content="${escapeHtml(siteUrl)}/assets/og-cover.jpg">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">

  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>

  <style>
    :root {
      --bg: ${escapeHtml(niche.bg)};
      --surface: ${escapeHtml(niche.surface)};
      --ink: ${escapeHtml(niche.ink)};
      --muted: ${escapeHtml(niche.muted)};
      --accent: ${escapeHtml(niche.accent)};
      --accent-dark: ${escapeHtml(niche.accentDark)};
      --line: rgba(23, 22, 20, 0.13);
      --display: 'Fraunces', Georgia, serif;
      --sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    }
    *, *::before, *::after { box-sizing: border-box; }
    [hidden] { display: none !important; }
    html { scroll-behavior: smooth; }
    body { margin: 0; background: var(--bg); color: var(--ink); font-family: var(--sans); line-height: 1.65; }
    img { display: block; max-width: 100%; height: auto; }
    a { color: inherit; text-decoration: none; }
    button, input { font: inherit; color: inherit; }
    .container { width: min(100% - 2.4rem, 1180px); margin-inline: auto; }
    header { position: sticky; top: 0; z-index: 40; background: var(--bg); border-bottom: 1px solid var(--line); }
    .nav { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 70px; }
    .brand { font-family: var(--display); font-size: 1.35rem; font-weight: 500; }
    .nav-links { display: flex; flex-wrap: wrap; align-items: center; gap: 1.25rem; font-size: .88rem; color: var(--muted); }
    .back { border: 1px solid var(--line); background: var(--surface); color: var(--accent); padding: .4rem .85rem; border-radius: 999px; font-weight: 600; }
    .eyebrow { margin: 0 0 .6rem; font-size: .76rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--accent); }
    h1, h2, h3 { font-family: var(--display); font-weight: 500; margin: 0; line-height: 1.08; letter-spacing: -0.02em; }
    .hero { padding-block: clamp(2.4rem, 5vw, 4.2rem); }
    .hero-head { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr); gap: 2rem; align-items: end; margin-bottom: 2rem; }
    .hero h1 { font-size: clamp(2.4rem, 5vw, 4.1rem); }
    .hero p { margin: 0; color: var(--muted); }
    .hero img { width: 100%; border-radius: 20px; border: 1px solid var(--line); aspect-ratio: 16 / 9; object-fit: cover; }
    section { padding-block: clamp(2.8rem, 5.5vw, 4.5rem); border-top: 1px solid var(--line); }
    .controls { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.5rem; }
    .filters { display: flex; flex-wrap: wrap; gap: .45rem; }
    .filter { padding: .45rem .95rem; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); font-size: .85rem; font-weight: 600; cursor: pointer; }
    .filter[aria-pressed="true"] { background: var(--ink); border-color: var(--ink); color: #fff; }
    .search { padding: .52rem .95rem; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); min-width: min(100%, 240px); }
    .layout { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, .85fr); gap: 1.5rem; align-items: start; }
    .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
    .card { background: var(--surface); border: 1px solid var(--line); border-radius: 16px; padding: 1.25rem; display: flex; flex-direction: column; gap: .55rem; }
    .tag { font-size: .74rem; font-weight: 700; text-transform: uppercase; letter-spacing: .09em; color: var(--accent); }
    .card h3 { font-size: 1.35rem; }
    .card p { margin: 0; font-size: .9rem; color: var(--muted); flex-grow: 1; }
    .card-foot { margin-top: .7rem; padding-top: .8rem; border-top: 1px solid var(--line); display: flex; align-items: center; justify-content: space-between; }
    .add-btn { border: 1px solid var(--line); background: var(--bg); padding: .4rem .85rem; border-radius: 999px; font-size: .82rem; font-weight: 600; cursor: pointer; }
    .add-btn[aria-pressed="true"] { background: var(--accent); border-color: var(--accent); color: #fff; }
    .planner { position: sticky; top: 90px; background: var(--accent-dark); color: #fff; border-radius: 20px; padding: 1.6rem; }
    .planner .eyebrow { color: rgba(255,255,255,.72); }
    .planner h2 { font-size: 1.85rem; color: #fff; margin-bottom: .75rem; }
    .plan-list { display: grid; gap: .55rem; margin-block: 1rem; }
    .plan-row { display: flex; justify-content: space-between; align-items: center; gap: .75rem; font-size: .88rem; border-bottom: 1px solid rgba(255,255,255,.14); padding-bottom: .45rem; }
    .rm-btn { border: none; background: transparent; color: rgba(255,255,255,.75); cursor: pointer; font-size: .78rem; text-decoration: underline; }
    .total { font-family: var(--display); font-size: 2.3rem; margin: .8rem 0; }
    .copy-btn { width: 100%; border: none; border-radius: 999px; padding: .8rem 1rem; background: var(--accent); color: #fff; font-weight: 600; cursor: pointer; }
    .copy-btn:disabled { opacity: .45; cursor: not-allowed; }
    .note { margin: .8rem 0 0; font-size: .78rem; color: rgba(255,255,255,.72); }
    .fallback { width: 100%; min-height: 120px; margin-top: .8rem; border-radius: 10px; padding: .6rem; color: var(--ink); font-size: .8rem; }
    .faq { max-width: 780px; border-top: 1px solid var(--line); }
    .faq details { border-bottom: 1px solid var(--line); padding: 1rem 0; }
    .faq summary { cursor: pointer; font-weight: 600; }
    .faq p { margin: .6rem 0 0; color: var(--muted); font-size: .92rem; }
    footer { border-top: 1px solid var(--line); padding-block: 2.2rem; }
    .foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.5rem; }
    .foot p { margin: .2rem 0; font-size: .86rem; color: var(--muted); }
    .tech { display: inline-flex; align-items: center; gap: .8rem; background: var(--surface); border: 1px solid var(--line); padding: .5rem .95rem .5rem .5rem; border-radius: 14px; }
    .tech img { width: 46px; height: 46px; border-radius: 9px; }
    .tech strong { display: block; font-size: .86rem; }
    .tech span { font-size: .8rem; color: var(--muted); }
    @media (max-width: 920px) { .hero-head, .layout { grid-template-columns: 1fr; } .planner { position: static; } }
    @media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <header>
    <div class="container nav">
      <a class="brand" href="./">${escapeHtml(niche.brand)}</a>
      <nav class="nav-links" aria-label="Primary">
        <a href="#catalog">Packages</a>
        <a href="#faq">FAQ</a>
        <a class="back" href="../../">&#8592; Daily Hub</a>
      </nav>
    </div>
  </header>

  <main>
    <div class="hero">
      <div class="container">
        <div class="hero-head">
          <div>
            <p class="eyebrow">${escapeHtml(niche.category)} &middot; ${escapeHtml(date)} &middot; ${escapeHtml(niche.cityHint)}</p>
            <h1>${escapeHtml(niche.tagline)}</h1>
          </div>
          <p>${escapeHtml(niche.description)}</p>
        </div>
        <img src="hero.svg" alt="${escapeHtml(niche.brand)} custom editorial banner" width="1280" height="720">
      </div>
    </div>

    <section id="catalog" aria-labelledby="cat-h">
      <div class="container">
        <p class="eyebrow">Interactive Explorer</p>
        <h2 id="cat-h" style="font-size:clamp(2rem,3.6vw,2.75rem);margin-bottom:1.25rem">Services &amp; packages</h2>

        <div class="controls">
          <div class="filters" role="group" aria-label="Filter items">
          ${filterBtns}
          </div>
          <label style="display:flex;align-items:center"><span style="position:absolute;left:-9999px">Search</span><input class="search" id="search" type="search" placeholder="Search options..."></label>
        </div>

        <div class="layout">
          <div>
            <div class="grid" id="grid">
${cardsHtml}
            </div>
            <p id="empty" hidden style="color:var(--muted);padding:1.5rem 0">No matching options. Try clearing your filter.</p>
          </div>

          <aside class="planner" aria-live="polite">
            <p class="eyebrow">Estimate Summary</p>
            <h2>Your plan</h2>
            <p id="plan-empty" style="color:rgba(255,255,255,.72);margin:0">Select items to preview an illustrative &#8377; total.</p>
            <div class="plan-list" id="plan-list"></div>
            <div class="total" id="total">&#8377;0</div>
            <button class="copy-btn" id="copy-btn" type="button" disabled>Copy Enquiry Plan</button>
            <p class="note" id="status">Fictional demo only. Nothing is submitted online.</p>
            <textarea class="fallback" id="fallback" readonly hidden aria-label="Enquiry summary"></textarea>
          </aside>
        </div>
      </div>
    </section>

    <section id="faq" aria-labelledby="faq-h">
      <div class="container">
        <p class="eyebrow">FAQ</p>
        <h2 id="faq-h" style="font-size:clamp(1.9rem,3.4vw,2.5rem);margin-bottom:1.25rem">Common questions</h2>
        <div class="faq">
${faqHtml}
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container foot">
      <div>
        <p><strong style="color:var(--ink)">${escapeHtml(niche.brand)}</strong> &middot; Daily Showcase Demo</p>
        <p>Developed by <a href="../../" style="text-decoration:underline;color:var(--ink)">${escapeHtml(owner.developer)}</a> &middot; <a href="mailto:${escapeHtml(owner.developerEmail)}">${escapeHtml(owner.developerEmail)}</a></p>
      </div>
      <a class="tech" href="${escapeHtml(owner.instagramUrl)}" target="_blank" rel="noopener noreferrer" aria-label="TECHNICAL Instagram channel owned by Aman Meena">
        <img src="../../assets/technical-logo.webp" alt="TECHNICAL orange and white logo" width="46" height="46">
        <div>
          <strong>${escapeHtml(owner.brandName)} &bull; Owner: ${escapeHtml(owner.brandOwner)}</strong>
          <span>${escapeHtml(owner.instagramHandle)} &#8599;</span>
        </div>
      </a>
    </div>
  </footer>

  <script>
    (() => {
      const items = ${safeDataJson};
      const picked = new Set();
      let active = 'All';
      const $ = (id) => document.getElementById(id);
      const money = (n) => '\\u20B9' + Number(n).toLocaleString('en-IN');

      function filter() {
        const q = $('search').value.trim().toLowerCase();
        let vis = 0;
        document.querySelectorAll('#grid .card').forEach((card) => {
          const ok = (active === 'All' || card.dataset.group === active) &&
                     (!q || (card.dataset.search || '').toLowerCase().includes(q));
          card.hidden = !ok;
          if (ok) vis += 1;
        });
        $('empty').hidden = vis !== 0;
      }

      function render() {
        let sum = 0;
        const list = $('plan-list');
        list.replaceChildren();
        items.forEach((it) => {
          const on = picked.has(it.id);
          const btn = document.querySelector('[data-id="' + it.id + '"]');
          if (btn) {
            btn.setAttribute('aria-pressed', String(on));
            btn.textContent = on ? 'Added ✓' : 'Add to plan';
          }
          if (on) {
            sum += Number(it.price);
            const row = document.createElement('div');
            row.className = 'plan-row';
            const label = document.createElement('span');
            label.textContent = it.name + ' · ' + money(it.price);
            const rm = document.createElement('button');
            rm.className = 'rm-btn';
            rm.type = 'button';
            rm.textContent = 'Remove';
            rm.onclick = () => { picked.delete(it.id); render(); };
            row.append(label, rm);
            list.append(row);
          }
        });
        $('total').textContent = money(sum);
        $('plan-empty').hidden = picked.size > 0;
        $('copy-btn').disabled = picked.size === 0;
        $('fallback').hidden = true;
        return sum;
      }

      document.querySelectorAll('.filter').forEach((b) => {
        b.addEventListener('click', () => {
          active = b.dataset.filter;
          document.querySelectorAll('.filter').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
          filter();
        });
      });
      $('search').addEventListener('input', filter);
      document.querySelectorAll('.add-btn').forEach((b) => {
        b.addEventListener('click', () => {
          picked.has(b.dataset.id) ? picked.delete(b.dataset.id) : picked.add(b.dataset.id);
          render();
        });
      });
      $('copy-btn').addEventListener('click', async () => {
        const sum = render();
        const lines = [
          ${JSON.stringify(`${niche.brand} — Enquiry Plan (Demo)`).replace(/</g, '\\u003c')},
          ...items.filter((i) => picked.has(i.id)).map((i) => '- ' + i.name + ': ' + money(i.price)),
          'Illustrative total: ' + money(sum),
          ${JSON.stringify(`Built by ${owner.developer} · ${owner.brandName} (${owner.instagramHandle})`).replace(/</g, '\\u003c')}
        ].join('\\n');
        try {
          await navigator.clipboard.writeText(lines);
          $('status').textContent = 'Plan copied. Fictional demo only.';
        } catch {
          $('fallback').value = lines;
          $('fallback').hidden = false;
          $('fallback').select();
          $('status').textContent = 'Copy your summary below.';
        }
      });
      filter();
      render();
    })();
  </script>
</body>
</html>
`;
}

async function main() {
  const date = parseDateArg();
  const manifestPath = path.join(ROOT, 'sites', 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

  // Skip cleanly if an internal hub site already exists for this date
  const alreadyExists = manifest.dailySites.some(
    (s) => s.date === date && s.internal === true
  );
  if (alreadyExists) {
    console.log(`Daily hub site for ${date} already exists. Refreshing SEO outputs only.`);
    buildSeo();
    return;
  }

  // Pick next unused curated niche
  const usedSlugs = new Set(manifest.dailySites.map((s) => String(s.slug || '').replace(/^\d{4}-\d{2}-\d{2}-/, '')));
  let chosen = NICHES.find((n) => !usedSlugs.has(n.slug));
  if (!chosen) {
    const idx = manifest.dailySites.filter((s) => s.internal).length % NICHES.length;
    chosen = NICHES[idx];
  }

  const enriched = await maybeEnhanceWithGemini(chosen, date);
  const cleanSlug = enriched.brand
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || chosen.slug;
  const folderSlug = `${date}-${cleanSlug}`;
  const outDir = path.join(ROOT, 'sites', folderSlug);
  fs.mkdirSync(outDir, { recursive: true });

  fs.writeFileSync(path.join(outDir, 'hero.svg'), buildSvgHero(enriched), 'utf8');
  fs.writeFileSync(
    path.join(outDir, 'index.html'),
    buildDailyHtml(enriched, date, folderSlug, manifest.siteUrl, manifest.owner),
    'utf8'
  );

  manifest.dailySites.unshift({
    date,
    slug: folderSlug,
    title: `${enriched.brand} — ${enriched.category} Showcase`,
    shortTitle: enriched.brand,
    category: enriched.category,
    description: enriched.description,
    url: `${manifest.siteUrl}/sites/${folderSlug}/`,
    path: `sites/${folderSlug}/`,
    image: `sites/${folderSlug}/hero.svg`,
    accent: enriched.accent,
    accentDark: enriched.accentDark,
    tags: enriched.tags,
    featured: true,
    internal: true
  });

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  buildSeo();
  console.log(`Generated new daily website: sites/${folderSlug}/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
