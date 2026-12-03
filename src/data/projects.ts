export type ProjectCategory = 'megawatt' | 'commercial' | 'industrial' | 'residential';

export interface Project {
  id: string;
  title: string;
  client?: string;
  location: string;
  capacity: string;
  capacityKw: number;
  primaryCategory: ProjectCategory;
  categories: ProjectCategory[];
  type: string;
  scope: string;
  description: string;
  highlights: string[];
  image: string;
  featured?: boolean;
}

export interface CategoryMeta {
  id: 'all' | ProjectCategory;
  label: string;
  shortLabel: string;
  tagline: string;
  badgeColor: string;
  accentGradient: string;
}

export const PROJECT_CATEGORIES: CategoryMeta[] = [
  {
    id: 'all',
    label: 'All Projects',
    shortLabel: 'All',
    tagline: 'Complete solar EPC portfolio across utility, commercial, industrial & residential',
    badgeColor: 'bg-slate-900 text-white',
    accentGradient: 'from-slate-800 to-slate-900',
  },
  {
    id: 'megawatt',
    label: 'Megawatt-Scale',
    shortLabel: 'MW Scale',
    tagline: 'PM-KUSUM & utility-scale ground-mounted solar power plants (1 MW – 3.6 MWp)',
    badgeColor: 'bg-emerald-500 text-white',
    accentGradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'commercial',
    label: 'Commercial',
    shortLabel: 'Commercial',
    tagline: 'Hospitality, institutional & high-efficiency commercial rooftop EPC systems',
    badgeColor: 'bg-blue-600 text-white',
    accentGradient: 'from-blue-600 to-indigo-600',
  },
  {
    id: 'industrial',
    label: 'Industrial',
    shortLabel: 'Industrial',
    tagline: 'I&C ground-mount, captive & industrial rooftop solar execution',
    badgeColor: 'bg-amber-500 text-white',
    accentGradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 'residential',
    label: 'Residential',
    shortLabel: 'Residential',
    tagline: 'Multi-dwelling residential communities & high-yield rooftop solar',
    badgeColor: 'bg-teal-600 text-white',
    accentGradient: 'from-teal-500 to-emerald-600',
  },
];

export const PROJECTS: Project[] = [
  // === MEGAWATT-SCALE (Ordered First) ===
  {
    id: 'waaree-jindal-lakhusar',
    title: 'Waaree Renewable Technologies Ltd.',
    client: 'For Jindal Renewables',
    location: 'Lakhusar, Bikaner, Rajasthan',
    capacity: '750 MW',
    capacityKw: 750000,
    primaryCategory: 'megawatt',
    categories: ['megawatt', 'industrial'],
    type: 'Pile & Foundation Works',
    scope: 'Utility-Scale Civil & Foundation',
    description:
      '750 MW utility-scale solar plant pile and foundation execution for Waaree Renewable Technologies Limited (Jindal Renewables) in Lakhusar, Bikaner, Rajasthan.',
    highlights: ['750 MW Utility-Scale', 'Pile & Foundation', 'Jindal Renewables'],
    image: '/projects/waaree-jindal-lakhusar.jpg?v=2',
    featured: true,
  },
  {
    id: 'aravali-greens',
    title: 'I&C Aravali Greens',
    location: 'Nangal Dausa, Rajasthan',
    capacity: '1.16 MW',
    capacityKw: 1160,
    primaryCategory: 'megawatt',
    categories: ['megawatt', 'industrial'],
    type: 'Ground-Mount | I&C',
    scope: 'PM-KUSUM / I&C Execution',
    description:
      '1.16 MW ground-mounted I&C solar plant executed under PM-KUSUM with full electrical, civil, and BOS works in Nangal Dausa, Rajasthan.',
    highlights: ['PM-KUSUM / I&C', 'Electrical, Civil & BOS', 'Testing & Commissioning'],
    image: '/projects/aravali-greens.jpg',
    featured: true,
  },
  {
    id: 'sarsop-plant',
    title: 'Sarsop Solar Plant',
    location: 'Sawai Madhopur, Rajasthan',
    capacity: '1.41 MW',
    capacityKw: 1410,
    primaryCategory: 'megawatt',
    categories: ['megawatt', 'industrial'],
    type: 'Ground-Mount | I&C',
    scope: 'PM-KUSUM / I&C Execution',
    description:
      '1.41 MW utility-grade ground-mounted solar installation with integrated substation and grid synchronization in Sawai Madhopur, Rajasthan.',
    highlights: ['1.41 MW Ground-Mount', 'Substation & Evacuation', 'Site Execution & O&M'],
    image: '/projects/sarsop-plant.jpg',
    featured: true,
  },
  {
    id: 'shivanjali-infra',
    title: 'Shivanjali Infra',
    location: 'Tonk, Rajasthan',
    capacity: '1.72 MW',
    capacityKw: 1720,
    primaryCategory: 'megawatt',
    categories: ['megawatt', 'industrial'],
    type: 'Ground-Mount | I&C',
    scope: 'PM-KUSUM / I&C Execution',
    description:
      '1.72 MW ground-mounted solar power plant engineered for high-yield generation and reliable long-term plant performance in Tonk, Rajasthan.',
    highlights: ['1.72 MW Ground-Mount', 'Design & Engineering', 'End-to-End BOS'],
    image: '/projects/shivanjali-infra.jpg',
    featured: false,
  },
  {
    id: 'kusum-mokha-charnan',
    title: 'PM KUSUM — Mokha Charnan',
    location: 'Mokha Charnan, Bikaner, Rajasthan',
    capacity: '3.6 MWp',
    capacityKw: 3600,
    primaryCategory: 'megawatt',
    categories: ['megawatt'],
    type: 'Ground-Mounted PV',
    scope: 'Utility-Scale EPC',
    description:
      '3.6 MWp ground-mounted solar PV power plant under PM KUSUM Yojana empowering rural Rajasthan with clean, reliable grid power.',
    highlights: ['3.6 MWp Capacity', 'PM KUSUM Yojana', 'Grid-Synchronized'],
    image: '/projects/project-2.jpg',
    featured: false,
  },
  {
    id: 'kusum-sujasar',
    title: 'PM KUSUM — Sujasar',
    location: 'Sujasar, Bikaner, Rajasthan',
    capacity: '3.06 MWp',
    capacityKw: 3060,
    primaryCategory: 'megawatt',
    categories: ['megawatt'],
    type: 'On-Grid Solar PV',
    scope: 'Utility-Scale EPC',
    description:
      '3.06 MWp on-grid solar PV installation commissioned under PM KUSUM Yojana in Bikaner, Rajasthan.',
    highlights: ['3.06 MWp Capacity', 'On-Grid Solar PV', 'High-Irradiance Zone'],
    image: '/projects/project-3.jpg',
    featured: false,
  },
  {
    id: 'kusum-mandsaur',
    title: 'PM KUSUM — Mandsaur',
    location: 'Mandsaur, Madhya Pradesh',
    capacity: '2.4 MWp',
    capacityKw: 2400,
    primaryCategory: 'megawatt',
    categories: ['megawatt'],
    type: 'Ground-Mounted PV',
    scope: 'Utility-Scale EPC',
    description:
      '2.4 MWp PM KUSUM Yojana ground-mounted solar plant delivering sustainable daytime power across rural Madhya Pradesh.',
    highlights: ['2.4 MWp Capacity', 'PM KUSUM Yojana', 'Madhya Pradesh'],
    image: '/projects/project-1.jpg',
    featured: false,
  },
  {
    id: 'kusum-dausa',
    title: 'PM KUSUM — Dausa',
    location: 'Dausa, Rajasthan',
    capacity: '2.0 MW',
    capacityKw: 2000,
    primaryCategory: 'megawatt',
    categories: ['megawatt'],
    type: 'Ground-Mounted PV',
    scope: 'PM Kusum-A EPC',
    description:
      '2.0 MW ground-mounted solar plant executed under PM Kusum-A in Dausa, Rajasthan.',
    highlights: ['2.0 MW Capacity', 'PM Kusum-A', 'Dausa, Rajasthan'],
    image: '/projects/project-4n.jpeg',
    featured: false,
  },
  {
    id: 'kusum-tonk',
    title: 'PM KUSUM — Tonk',
    location: 'Tonk, Rajasthan',
    capacity: '1.7 MW',
    capacityKw: 1700,
    primaryCategory: 'megawatt',
    categories: ['megawatt'],
    type: 'Ground-Mounted PV',
    scope: 'PM Kusum-A EPC',
    description:
      '1.7 MW ground-mounted solar installation under PM Kusum-A in Tonk, Rajasthan.',
    highlights: ['1.7 MW Capacity', 'PM Kusum-A', 'Tonk, Rajasthan'],
    image: '/projects/project-5.jpg',
    featured: false,
  },

  // === COMMERCIAL (Ordered Second) ===
  {
    id: 'hotel-gravity',
    title: 'Hotel Gravity',
    location: 'Bhopal, Madhya Pradesh',
    capacity: '20 kW',
    capacityKw: 20,
    primaryCategory: 'commercial',
    categories: ['commercial'],
    type: 'Commercial Rooftop',
    scope: 'Hospitality Solar EPC',
    description:
      '20 kW high-efficiency commercial rooftop solar system engineered for Hotel Gravity in Bhopal to slash daytime hospitality power costs.',
    highlights: ['Hospitality Sector', '20 kW Rooftop PV', 'Zero-Disruption Install'],
    image: '/projects/hotel-gravity.jpg',
    featured: true,
  },
  {
    id: 'govt-school-kamla-nehru',
    title: 'Govt School Kamla Nehru',
    location: 'Bhopal, Madhya Pradesh',
    capacity: '30 kW',
    capacityKw: 30,
    primaryCategory: 'commercial',
    categories: ['commercial'],
    type: 'Institutional Rooftop',
    scope: 'Institutional Solar EPC',
    description:
      '30 kW institutional rooftop solar power system delivering clean, dependable electricity for Govt School Kamla Nehru in Bhopal.',
    highlights: ['Institutional Building', '30 kW Rooftop PV', 'Bhopal, MP'],
    image: '/projects/kamla-nehru-school.jpg',
    featured: true,
  },

  // === INDUSTRIAL (Ordered Third) ===
  {
    id: 'agph-bhopal',
    title: 'AGPH',
    location: 'Bhopal, Madhya Pradesh',
    capacity: '15 kW',
    capacityKw: 15,
    primaryCategory: 'industrial',
    categories: ['industrial', 'commercial'],
    type: 'Commercial & Industrial Rooftop',
    scope: 'C&I Rooftop EPC',
    description:
      '15 kW precision-engineered C&I rooftop solar plant for AGPH in Bhopal, designed for reliable daytime industrial load offset.',
    highlights: ['C&I Rooftop', '15 kW System', 'Bhopal, MP'],
    image: '/projects/agph-bhopal.jpg',
    featured: true,
  },

  // === RESIDENTIAL (Ordered Fourth) ===
  {
    id: 'pratham-apartments',
    title: 'Pratham Apartments',
    client: 'Aashish Group',
    location: 'Jaipur, Rajasthan',
    capacity: '75 kW',
    capacityKw: 75,
    primaryCategory: 'residential',
    categories: ['residential'],
    type: 'Residential Community Rooftop',
    scope: 'Residential Solar EPC',
    description:
      '75 kW flagship residential community rooftop solar installation for Pratham Apartments (Aashish Group) in Jaipur, powering common-area and residential loads cleanly.',
    highlights: ['Aashish Group', '75 kW Community Rooftop', 'Jaipur, Rajasthan'],
    image: '/projects/pratham-apartments.jpg',
    featured: true,
  },
];

export const PORTFOLIO_STATS = [
  { label: 'Projects Executed', value: '5+ MW', sublabel: 'Utility & Rooftop' },
  { label: 'Team Experience', value: '20+ MW', sublabel: 'Installation Track Record' },
  { label: 'Project Range', value: '3 kW – 5 MW', sublabel: 'Residential to Utility' },
  { label: 'Selected I&C Set', value: '4.29 MW', sublabel: 'KUSUM Ground-Mount' },
];
