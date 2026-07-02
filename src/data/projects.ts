export interface Project {
  title: string;
  slug: string;
  category: string;
  year: number;
  location: string;
  aspectRatio: "portrait" | "landscape" | "square";
  comp: string;
  height: string;
  lens: string;
  lighting: string;
  mood: string;
  philosophy: string;
  overview: string;
  journey: {
    imagine: string;
    design: string;
    develop: string;
    execute: string;
    deliver: string;
  };
}

export const projects: Project[] = [
  {
    title: "High Court Library",
    slug: "high-court-library",
    category: "Public Institutional",
    year: 2018,
    location: "Lucknow, India",
    aspectRatio: "portrait",
    comp: "One-point perspective of central vaulted reading arches",
    height: "1.5m (Eye-level scale)",
    lens: "24mm (Wide-angle architectural)",
    lighting: "Late afternoon sun raking from left windows",
    mood: "Scholarly, quiet, monumental",
    philosophy: "Proportional symmetry designed to balance public scale with personal reading sanctuary.",
    overview: "Commissioned as an extension to the high court complex, this library design focuses on passive temperature control through high vaulted arches and masonry depth. The interior utilizes a custom brass ceiling structure that diffuses natural light down to reading tables.",
    journey: {
      imagine: "Site survey conducted to evaluate thermal loads from southern facade exposure. Established alignment mapping to historical court chambers.",
      design: "Engineered self-supporting masonry arches using local red brick and custom mortar. Symmetrical spatial layouts optimized for acoustics.",
      develop: "Constructed 3D BIM massing models to test interior daylight distribution and air volume circulation paths.",
      execute: "Supervised brick masonry layups, structural reinforced concrete arches, and structural brass ceiling support fabrication.",
      deliver: "Handed over complete turnkey complex containing 50,000-volume stacks, digital study lounge, and administrative cabins on time.",
    }
  },
  {
    title: "Hero MotoCorp Facade",
    slug: "hero-motocorp-facade",
    category: "Corporate Commercial",
    year: 2021,
    location: "Central UP, India",
    aspectRatio: "landscape",
    comp: "Symmetrical front elevation of the primary glazing block",
    height: "1.2m (Mid-line offset)",
    lens: "50mm (Zero geometric distortion)",
    lighting: "Sunset blue hour with internal warm LED wash",
    mood: "Precise, structural, clean",
    philosophy: "A high-performance shell that manages sunlight while establishing strong commercial identity.",
    overview: "Designing a series of 18 showrooms across Central UP required a modular facade engineering system. The panels are manufactured out of folded composite sheets and can be dry-fit mounted on site to ensure rapid execution.",
    journey: {
      imagine: "Mapped traffic flow and sightline coordinates across 18 regional sites to establish uniform modular footprint dimensions.",
      design: "Created a dry-assembled steel framing system holding pre-fabricated metal and performance glass panels.",
      develop: "Simulated structural wind loads on composite panels in Revit and scheduled deliveries using MS Project schedules.",
      execute: "Managed regional contractor teams for simultaneous foundation works and panel installations across Central UP.",
      deliver: "Turnkey delivery of 18 retail workspaces with standardized showroom flooring, lighting arrays, and mechanical services.",
    }
  },
  {
    title: "Eldeco Elegance Lounge",
    slug: "eldeco-elegance-lounge",
    category: "Luxury Residential",
    year: 2022,
    location: "Lucknow, India",
    aspectRatio: "portrait",
    comp: "Diagonal cross-section showing custom ceiling and marble joints",
    height: "1.0m (Seated perspective height)",
    lens: "35mm (Natural perspective)",
    lighting: "Diffused morning light filtering through high transoms",
    mood: "Luxurious, calm, intimate",
    philosophy: "Vaastu orientation integrated seamlessly to optimize air circulation and morning sun exposure.",
    overview: "A premium penthouse renovation focusing on material continuity. Surfaces are dressed in travertine marble, solid teak wood, and raw plaster, emphasizing tactile quality over applied decoration.",
    journey: {
      imagine: "Vaastu orientation study completed to align the main layout with natural energy lines (Ishanya and Nairutya sectors).",
      design: "Detailed bespoke joinery layouts, floor marble pattern alignments, and integrated lighting channels.",
      develop: "Rendered high-fidelity 3DS Max models to calibrate the tone of wood stain and travertine selections under realistic lighting.",
      execute: "Turnkey fit-out supervision. Dry-laying of marble blocks before cutting to ensure grain continuity (bookmatching).",
      deliver: "Handover of custom furnished interior, including integrated HVAC, smart home systems, and modular kitchen assemblies.",
    }
  },
  {
    title: "Command Works Landscape",
    slug: "command-works-landscape",
    category: "Landscape & Urban",
    year: 2020,
    location: "Lucknow, India",
    aspectRatio: "landscape",
    comp: "Overview diagonal of water cascade axis and stone terracing",
    height: "2.5m (Elevated tripod mount)",
    lens: "24mm (Wide-angle landscape)",
    lighting: "Early morning sun, casting 45-degree shadow grids",
    mood: "Expansive, natural flow, structured",
    philosophy: "Transforming 20 acres of defense land into a balanced ecological campus with water management.",
    overview: "The redesign of 20 acres of institutional campus focuses on water harvesting. Rainwater runoff is directed into five interconnected retention ponds, feeding vertical garden panels and low-irrigation plant clusters.",
    journey: {
      imagine: "Conducted hydrological mapping and soil surveys across 20 acres to calculate stormwater runoff basins.",
      design: "Engineered terraced grading plans, retention ponds, concrete check dams, and local tree plantation grids.",
      develop: "Modeled contour elevations in AutoCAD Map 3D and established weekly earthworks schedules.",
      execute: "Managed grading, pond lining installation, structural concrete cascades fabrication, and plant installation.",
      deliver: "Completed ecosystem restoration including a greywater filtration system feeding 20 acres of institutional landscape.",
    }
  }
];
