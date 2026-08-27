export type FilterTag = 'all' | 'brand-design' | 'visual-identity' | 'social-media' | 'ui-ux' | 'graphic';

export interface ProjectSection {
  type: 'full' | 'split' | 'text';
  bg?: string;           // gradient / solid for mock panels
  accent?: string;
  label?: string;        // caption / section label
  body?: string;         // text content for 'text' type
}

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  categoryTag: string;
  year: string;
  tags: FilterTag[];
  coverBg: string;
  coverContent?: string;
  accentColor: string;
  description: string;
  client?: string;
  agency?: string;
  featured?: boolean;
  layout: 'full' | 'half';
  // Behance-style fields
  tools?: string[];
  deliverables?: string[];
  views?: string;
  appreciations?: string;
  sections?: ProjectSection[];
}

const projects: Project[] = [
  {
    id: 'she-knows',
    number: '01',
    title: 'SHE KNOWS',
    tagline: 'Bold brand design for a modern creative agency.',
    category: 'Brand Design',
    categoryTag: 'BRAND DESIGN',
    year: '2026',
    tags: ['brand-design'],
    coverBg: 'linear-gradient(135deg, #F6F7ED 0%, #e8e9de 100%)',
    coverContent: 'portfolio',
    accentColor: '#000886',
    description:
      'A full visual identity and brand system — logo, typography, colour palette, print collateral, and brand guidelines delivered for a creative agency. The goal was to strike a balance between bold confidence and refined elegance, creating a mark that stands out while remaining versatile across print and digital media.',
    featured: true,
    layout: 'half',
    tools: ['Adobe Illustrator', 'Figma', 'Photoshop'],
    deliverables: ['Logo System', 'Brand Guidelines', 'Typography Scale', 'Print Collateral', 'Social Kit'],
    views: '2.4k',
    appreciations: '148',
    sections: [
      { type: 'full',  bg: 'linear-gradient(160deg,#F6F7ED,#e2e3d8)', label: 'Brand Identity — Primary Mark' },
      { type: 'split', bg: 'linear-gradient(135deg,#000886,#001F3F)', accent: '#F6F7ED', label: 'Colour System' },
      { type: 'text',  label: 'Design Rationale',
        body: 'The wordmark uses a custom-drawn serif with deliberate thick-thin stroke contrast, evoking editorial confidence. The primary navy anchors authority while the paper ivory softens the palette into something approachable.' },
      { type: 'full',  bg: 'linear-gradient(135deg,#e8e9de,#cececb)', label: 'Print Collateral' },
      { type: 'split', bg: 'linear-gradient(135deg,#F6F7ED,#000886)', accent: '#fff', label: 'Social Media Kit' },
    ],
  },
  {
    id: 'nextovate',
    number: '02',
    title: 'NEXTOVATE',
    tagline: 'Visual identity system for a next-gen tech startup.',
    category: 'Visual Identity',
    categoryTag: 'VISUAL IDENTITY',
    year: '2026',
    tags: ['visual-identity', 'brand-design'],
    coverBg: 'linear-gradient(135deg, #001F3F 0%, #000886 100%)',
    accentColor: '#74C365',
    description:
      'End-to-end visual identity for a technology startup. Brand strategy, logo design, motion guidelines, and a complete design system. The identity needed to communicate innovation and trustworthiness simultaneously — built around a dynamic mark that scales from app icons to billboard.',
    client: '@nextovate',
    featured: true,
    layout: 'half',
    tools: ['Figma', 'After Effects', 'Adobe Illustrator'],
    deliverables: ['Logo & Icon System', 'Motion Guidelines', 'Design System', 'App UI Kit', 'Pitch Deck'],
    views: '3.1k',
    appreciations: '214',
    sections: [
      { type: 'full',  bg: 'linear-gradient(135deg,#001F3F,#000886)', label: 'Brand Identity — Primary Mark' },
      { type: 'split', bg: 'linear-gradient(135deg,#74C365,#008B4C)', accent: '#fff', label: 'Colour System' },
      { type: 'text',  label: 'Design Direction',
        body: 'The icon is built from a forward-slash motif — a universal symbol of progress and next. Applied across contexts from favicon to outdoor signage, the mark maintains legibility at every scale.' },
      { type: 'full',  bg: 'linear-gradient(135deg,#000886,#1E488F)', label: 'App UI — Dashboard' },
      { type: 'split', bg: 'linear-gradient(160deg,#001F3F,#74C365)', accent: '#fff', label: 'Motion & Animation' },
    ],
  },
  {
    id: 'badminton-social',
    number: '03',
    title: 'BADMINTON SERIES',
    tagline: 'Social media content for a sports community.',
    category: 'Social Media',
    categoryTag: 'SOCIAL MEDIA',
    year: '2026',
    tags: ['social-media', 'graphic'],
    coverBg: 'linear-gradient(135deg, #C8102E 0%, #8B0000 100%)',
    accentColor: '#FFD700',
    description:
      'A full social media content package for a badminton sports community — story templates, post designs, reels covers, and highlight covers. High-energy graphics designed to stop thumbs mid-scroll.',
    featured: true,
    layout: 'half',
    tools: ['Canva Pro', 'Photoshop', 'Adobe Illustrator'],
    deliverables: ['Feed Posts (30+)', 'Story Templates', 'Reels Covers', 'Highlight Icons', 'Event Flyers'],
    views: '1.8k',
    appreciations: '97',
    sections: [
      { type: 'full',  bg: 'linear-gradient(135deg,#C8102E,#8B0000)', label: 'Feed Grid — Brand Colour' },
      { type: 'split', bg: 'linear-gradient(135deg,#FFD700,#FFA500)', accent: '#1a1a1a', label: 'Event Flyer Series' },
      { type: 'text',  label: 'Creative Approach',
        body: 'Bold red energises the content while gold provides a championship feel. Each template is modular — swapping player photos and scores takes under 60 seconds without breaking the grid aesthetic.' },
      { type: 'full',  bg: 'linear-gradient(135deg,#8B0000,#C8102E)', label: 'Story Templates' },
      { type: 'split', bg: 'linear-gradient(135deg,#C8102E,#FFD700)', accent: '#fff', label: 'Highlight Covers' },
    ],
  },
  {
    id: 'masjid-eid',
    number: '04',
    title: 'MAINKEMASJID.ID',
    tagline: 'Festive graphic series for Eid al-Mubarak.',
    category: 'Graphic Design',
    categoryTag: 'GRAPHIC DESIGN',
    year: '2026',
    tags: ['graphic', 'social-media'],
    coverBg: 'linear-gradient(135deg, #C8102E 0%, #A0001E 50%, #700015 100%)',
    accentColor: '#FFD700',
    description:
      'Festive graphic design series for Eid al-Mubarak — social media posts, story templates, and digital greetings celebrating Islamic culture and community. The series balances traditional ornamental motifs with modern clean typography.',
    client: '@mainkemasjid.id',
    featured: true,
    layout: 'half',
    tools: ['Adobe Illustrator', 'Photoshop', 'Canva'],
    deliverables: ['Greeting Cards (12)', 'Story Templates', 'Digital Posters', 'Social Posts'],
    views: '2.2k',
    appreciations: '183',
    sections: [
      { type: 'full',  bg: 'linear-gradient(135deg,#C8102E,#700015)', label: 'Eid Greeting Series' },
      { type: 'split', bg: 'linear-gradient(135deg,#FFD700,#B8860B)', accent: '#700015', label: 'Ornamental Detail' },
      { type: 'text',  label: 'Cultural Sensitivity',
        body: 'Traditional Islamic geometric patterns are redrawn with contemporary proportions. Gold leaf textures evoke celebration while crimson grounds the series in cultural authenticity.' },
      { type: 'full',  bg: 'linear-gradient(160deg,#A0001E,#FFD700)', label: 'Story & Reel Covers' },
      { type: 'split', bg: 'linear-gradient(135deg,#700015,#C8102E)', accent: '#FFD700', label: 'Digital Posters' },
    ],
  },
  {
    id: 'melania-clinic',
    number: '05',
    title: 'MELANIA CLINIC',
    tagline: 'Social media & visual identity for a medical aesthetics clinic.',
    category: 'Social Media',
    categoryTag: 'SOCIAL MEDIA',
    year: '2026',
    tags: ['social-media', 'visual-identity'],
    coverBg: 'linear-gradient(135deg, #F0EBE8 0%, #D4C5C0 100%)',
    accentColor: '#000886',
    description:
      'Instagram feed design and visual identity for Melania Aesthetic Dermatology Clinic — a medical specialist clinic combining science, aesthetics and dermatology since 1998. The approach balances clinical trust with aspirational beauty.',
    client: '@melania.clinic',
    featured: false,
    layout: 'half',
    tools: ['Canva Pro', 'Figma', 'Photoshop'],
    deliverables: ['Feed Strategy', 'Post Templates (20+)', 'Story Templates', 'Highlight Covers', 'Bio Graphics'],
    views: '1.3k',
    appreciations: '71',
    sections: [
      { type: 'full',  bg: 'linear-gradient(135deg,#F0EBE8,#D4C5C0)', label: 'Feed Aesthetic — Soft & Clinical' },
      { type: 'split', bg: 'linear-gradient(135deg,#000886,#1E488F)', accent: '#F0EBE8', label: 'Brand Colour Application' },
      { type: 'text',  label: 'Tone of Voice',
        body: 'Soft blush tones and generous white space communicate luxury skincare, while the ink blue accent grounds the brand in clinical authority. No harsh edges — every element feels considered and gentle.' },
      { type: 'full',  bg: 'linear-gradient(135deg,#D4C5C0,#F0EBE8)', label: 'Story Templates' },
      { type: 'split', bg: 'linear-gradient(135deg,#F0EBE8,#000886)', accent: '#fff', label: 'Highlight Covers' },
    ],
  },
  {
    id: 'mulearn-design',
    number: '06',
    title: 'μLEARN FOUNDATION',
    tagline: 'UI/UX design and brand system for an edtech platform.',
    category: 'UI/UX Design',
    categoryTag: 'UI/UX',
    year: '2025',
    tags: ['ui-ux', 'brand-design'],
    coverBg: 'linear-gradient(135deg, #1E488F 0%, #000886 100%)',
    accentColor: '#74C365',
    description:
      'UI/UX design and Instagram growth lead for μLearn Foundation — designing interfaces, social content, and brand collateral for an educational technology platform that empowers students across Kerala.',
    featured: false,
    layout: 'half',
    tools: ['Figma', 'Adobe Illustrator', 'Notion', 'Framer'],
    deliverables: ['UI Design System', 'Mobile App Screens', 'Social Templates', 'Brand Collateral'],
    views: '2.9k',
    appreciations: '196',
    sections: [
      { type: 'full',  bg: 'linear-gradient(135deg,#1E488F,#000886)', label: 'Dashboard UI' },
      { type: 'split', bg: 'linear-gradient(135deg,#74C365,#008B4C)', accent: '#fff', label: 'Design System — Colour & Type' },
      { type: 'text',  label: 'Design Philosophy',
        body: 'The UI language prioritises clarity for students on low-end Android devices — generous tap targets, high contrast, and progressive disclosure keep cognitive load low while keeping the experience premium.' },
      { type: 'full',  bg: 'linear-gradient(135deg,#000886,#1E488F)', label: 'Mobile App Screens' },
      { type: 'split', bg: 'linear-gradient(160deg,#1E488F,#74C365)', accent: '#fff', label: 'Social Content Kit' },
    ],
  },
];

export default projects;
