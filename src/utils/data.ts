import { StatItem, ServiceItem, PortfolioItem, WhyChooseItem, TestimonialItem, ProcessItem } from "../types";

export const STATS: StatItem[] = [
  { id: "stat-1", value: "12", label: "Years of Design Perfection", suffix: "+" },
  { id: "stat-2", value: "450", label: "High-End Residences Executed", suffix: "+" },
  { id: "stat-3", value: "98", label: "Customer Recommendation Rate", suffix: "%" },
  { id: "stat-4", value: "100", label: "Client Bespoke Satisfaction", suffix: "%" }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "home-interior",
    title: "Bespoke Home Interiors",
    description: "End-to-end luxury residential interior solutions, tailor-made to match your personal signature style. We turn empty floorplans into warm visual poetry.",
    image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&q=80&w=800",
    features: ["Space optimization", "Luxury material procurement", "Custom bespoke woodwork", "Premium lighting layouts"]
  },
  {
    id: "modular-kitchen",
    title: "Architectural Kitchens",
    description: "Fully-functional modular modular kitchens boasting German luxury mechanisms, customized storage, built-in premium appliances, and pristine stone countertops.",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800",
    features: ["Soft-close German hardware", "Quartz & Marble surfaces", "Ergonomic golden-triangle planning", "Integrated lighting systems"]
  },
  {
    id: "bedroom-design",
    title: "Sanctuary Bedrooms",
    description: "Curating ultimate comfort zones. Peaceful, acoustic-muffled, and visually stunning boudoirs featuring bespoke headboards, high-end upholstery, and reading lounges.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800",
    features: ["Bespoke tufted headboards", "Ambient scene lighting", "Custom walk-in wardrobes", "Acoustical panel integrations"]
  },
  {
    id: "living-room",
    title: "State-of-the-Art Living",
    description: "Immersive entertainment backdrops, state-of-the-art accent walls, custom low-slung Italian-style seating, and bespoke consoles curated for elite hosting.",
    image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=800",
    features: ["Italian micro-cement finishes", "Fluted marble backdrops", "Designer accent chairs", "Home automation setups"]
  },
  {
    id: "office-interior",
    title: "Elite Corporates & Studios",
    description: "Ergonomically engineered, status-affirming workspace interiors. Cultivating high productivity while reflecting high-end corporate values and architecture.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    features: ["Ergonomic seating layout", "Soundproofing & acoustic insulation", "Executive boardrooms", "Smart-glass transitions"]
  },
  {
    id: "false-ceiling",
    title: "Acoustic Ceilings & Lighting",
    description: "Bespoke overhead profiles pairing flawless direct/indirect magnetic track lighting, seamless recessed profiles, and integrated acoustic dampening.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
    features: ["Magnetic spotlight tracks", "Flawless shadowline joints", "Integrated sound absorbing panels", "Smart LED scene controls"]
  },
  {
    id: "furniture-design",
    title: "Couture Furniture Artifacts",
    description: "Custom loose-furniture crafting. Dining tables, custom sofas, and display consoles made to match the scale, geometry, and design themes of our layouts.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800",
    features: ["Rare wood veneer selections", "Brushed metal and PVD coated details", "Premium fabrics from European mills", "Ergonomically detailed cushioning"]
  },
  {
    id: "renovation",
    title: "Turnkey Architecture Rehab",
    description: "Complete core upgrades of vintage or basic spaces. Demolition, structural changes, plumbing upgrades, new electrical layout, and premium modern finishes.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800",
    features: ["Civil demolition & rebuilding", "Bespoke structural upgrades", "Modern waterproofing standard", "Premium floor-to-ceiling overhaul"]
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: "proj-1",
    title: "The Obsidian Penthouse",
    location: "Bandra Sea Face, Mumbai",
    category: "residential",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
    beforeImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200",
    description: "A dark-toned, ultra-luxury penthouse reflecting modern brutalist architecture, premium marble, and floor-to-ceiling glass windows.",
    details: {
      area: "5,200 Sq Ft",
      duration: "5 Months",
      style: "Minimalist High-Contrast Luxe"
    }
  },
  {
    id: "proj-2",
    title: "Casa de Oro Villa",
    location: "Emirates Hills, Dubai",
    category: "residential",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200",
    beforeImage: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
    description: "A warm, beige-sand themed villa layered with brushed gold finishes, custom-curvaceous plaster arches, and travertine floors.",
    details: {
      area: "8,500 Sq Ft",
      duration: "8 Months",
      style: "Mediterranean Warm Luxe"
    }
  },
  {
    id: "proj-3",
    title: "Monolithic Kitchen & Bar",
    location: "Whitefield, Bangalore",
    category: "kitchen",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200",
    beforeImage: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1200",
    description: "An elegant, seamless German-engineered kitchen starring an incredibly heavy single-piece Nero Marquina marble island.",
    details: {
      area: "450 Sq Ft",
      duration: "6 Weeks",
      style: "Contempory Monolithic"
    }
  },
  {
    id: "proj-4",
    title: "The Velvet Lounge Bed",
    location: "Jubilee Hills, Hyderabad",
    category: "residential",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=1200",
    beforeImage: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1200",
    description: "Indulgent luxury bedroom suite styled with bespoke wall-to-carpet grey suede panels, custom ambient backlighting, and a private coffee deck.",
    details: {
      area: "800 Sq Ft",
      duration: "2 Months",
      style: "Warm Editorial Comfort"
    }
  },
  {
    id: "proj-5",
    title: "Zephyr Executive Hub",
    location: "Cybercity, Gurgaon",
    category: "commercial",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
    beforeImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1200",
    description: "A futuristic executive corporate suite boasting soundproof timber pods, acoustic ceiling tracks, and warm concealed lighting systems.",
    details: {
      area: "12,000 Sq Ft",
      duration: "4 Months",
      style: "Brutalist Corporate Modern"
    }
  },
  {
    id: "proj-6",
    title: "Verdant Aura Living Room",
    location: "Alipore, Kolkata",
    category: "living",
    image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=1200",
    beforeImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200",
    description: "Crafted around rare hand-selected botanicals, custom walnut wooden wall paneling, and a dramatic recessed golden brass ceiling cove layout.",
    details: {
      area: "1,100 Sq Ft",
      duration: "10 Weeks",
      style: "Biophilic Warm Contemporary"
    }
  }
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: "wc-1",
    title: "Master Designers",
    description: "Award-winning lead interior designers and premium space architects curating bespoke interior blueprints tailored exclusively for your lifestyle.",
    iconName: "PenTool"
  },
  {
    id: "wc-2",
    title: "Noble Grade Materials",
    description: "Sourcing premium plywood with liftime warranty, genuine European high-end veneers, titanium coated hardware, and exotic Italian stones.",
    iconName: "Gem"
  },
  {
    id: "wc-3",
    title: "No-Delay Execution Guarantee",
    description: "Strict project timeline penalty clauses. If your project isn't handed over on the promised date, we bear standard penalties and rental paybacks.",
    iconName: "CalendarClock"
  },
  {
    id: "wc-4",
    title: "Transparency and Value Luxe",
    description: "Customized micro-breakdowns of materials, itemized pricing without hidden fat, and designer luxury that matches direct material-cost parity.",
    iconName: "ReceiptText"
  },
  {
    id: "wc-5",
    title: "Ultra-Realistic 3D Renders",
    description: "Detailed step-by-step virtual immersive 3D flythroughs. You approve every spotlight angle, color contrast, and furniture placement before we cut wood.",
    iconName: "View3d"
  },
  {
    id: "wc-6",
    title: "True Turnkey Execution",
    description: "A strict solo-contact design & build flow. From municipal paperwork to deep dry cleaning of your new furniture, we handle literally everything.",
    iconName: "Briefcase"
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    name: "Vikramaditya Singhania",
    role: "Founding Partner",
    project: "Singhania Law Chambers",
    comment: "ARK Decor Studio reconstructed our offices beyond standard client expectations. Their execution efficiency, adherence to acoustic metrics, and curation of marble walls created a masterclass of prestige.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: "t-2",
    name: "Ananya Deshmukh",
    role: "Luxury Homemaker",
    project: "Beachside Penthouse Owner",
    comment: "Our penthouse has become an architectural benchmark. Design meetings were painless; their interactive 3D flythroughs were extremely realistic. It's premium luxury executed on-time, down to a single millimetre.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: "t-3",
    name: "Dr. Kabir Malhotra",
    role: "Chief Cardiologist",
    project: "Travertine Duplex Villa",
    comment: "The execution precision of their carpentry is stellar. They accommodated a customized concealed medical cabinet, a seamless home library, and custom LED gold trims that look fantastic at evening hosting.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: "t-4",
    name: "Meera Sen",
    role: "Art Curator & Blogger",
    project: "Bespoke Biophilic Studio",
    comment: "As someone obsessed with colors and light temperature, I was amazed by ARK's lighting designers. They set custom magnetic tracks with dynamic warm values aligning perfectly with my paintings. Highly recommended!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
  }
];

export const PROCESS_TIMELINE: ProcessItem[] = [
  {
    id: "p-1",
    step: "01",
    title: "Aesthetic Alignment",
    description: "A deep consultation where our space designers extract your design tastes, layout preferences, color alignments, and operational budgets.",
    duration: "1 - 3 Days"
  },
  {
    id: "p-2",
    step: "02",
    title: "Space Layout & Spacecraft",
    description: "Detailed 2D space layouts mapping optimal ergonomic flows, custom wall removals, initial modular spacing, and civil construction blueprints.",
    duration: "1 Week"
  },
  {
    id: "p-3",
    step: "03",
    title: "Premium 3D Immersion",
    description: "We model your entire home with realistic materials, light temperatures, custom furniture items, and export high-definition cinematic renders.",
    duration: "2 Weeks"
  },
  {
    id: "p-4",
    step: "04",
    title: "Execution & Production",
    description: "We begin turnkey execution. Our state-of-the-art modular systems are manufactured with precise precision, while civil, electrical, and lighting are crafted live.",
    duration: "6 - 10 Weeks"
  },
  {
    id: "p-5",
    step: "05",
    title: "Bespoke Styling & Turnkey handover",
    description: "Adding structural custom cabinetry, bespoke furniture artifacts, painting overlays, deep micro-cleaning, and presenting your world-class space.",
    duration: "3 - 5 Days"
  }
];
