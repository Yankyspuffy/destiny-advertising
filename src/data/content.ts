export type WorkFilter =
  | 'All'
  | 'TV & Radio'
  | 'Out of Home'
  | 'Branding & Events'
  | 'Digital & Strategy';

export interface HeroAccordionPanel {
  id: string;
  index: string;
  label: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  mediaType: 'video' | 'image';
  mediaSrc: string;
  mediaAlt?: string;
  channels?: string[];
}

export interface PipelineStage {
  number: string;
  title: string;
  subtitle: string;
  detail: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  disciplines: string;
  filterTags: Exclude<WorkFilter, 'All'>[];
  summary: string;
  channels: string[];
  region: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ServicePillar {
  id: string;
  number: string;
  title: string;
  description: string;
  channelName: string;
}

export interface CapabilityTab {
  id: string;
  label: string;
  tagline: string;
  items: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  meta: string;
  category: string;
  paragraphs: string[];
}

export const WORK_FILTERS: WorkFilter[] = [
  'All',
  'TV & Radio',
  'Out of Home',
  'Branding & Events',
  'Digital & Strategy',
];

export const HERO_ACCORDION_PANELS: HeroAccordionPanel[] = [
  {
    id: 'agency',
    index: '01',
    label: 'The Agency',
    eyebrow: 'DESTINY ADVERTISING · NAIROBI',
    title: 'Showreel 2026',
    subtitle: 'Strategy, broadcast media, outdoor & activations across Kenya.',
    mediaType: 'video',
    mediaSrc: '/showreel.mp4',
  },
  {
    id: 'sun-king',
    index: '02',
    label: 'Sun King',
    eyebrow: 'ENERGY · OOH & ROADSHOWS',
    title: 'Sun King',
    subtitle: 'Rural solar awareness through outdoor placements & activations.',
    mediaType: 'image',
    mediaSrc: '/images/cases/sun-king.webp',
    mediaAlt: 'Kenyan rural homestead with roof solar panel and yellow activation vehicle at golden hour',
    channels: ['Out of Home & On Ground', 'Branding'],
  },
  {
    id: 'eabl',
    index: '03',
    label: 'EABL',
    eyebrow: 'TV · RADIO · ACTIVATIONS',
    title: 'EABL',
    subtitle: 'National live brand activations & cross-platform media buying.',
    mediaType: 'image',
    mediaSrc: '/images/cases/eabl.webp',
    mediaAlt: 'Outdoor night concert and brand activation stage crowd in Nairobi',
    channels: ['TV Advertising', 'Radio Advertising'],
  },
  {
    id: 'kenya-homes-expo',
    index: '04',
    label: 'Kenya Homes Expo',
    eyebrow: 'BILLBOARDS · EVENTS · TV',
    title: 'Kenya Homes Expo',
    subtitle: "Driving attendance for Kenya's premier property showcase.",
    mediaType: 'image',
    mediaSrc: '/images/cases/kenya-homes-expo.webp',
    mediaAlt: 'Bustling real estate exhibition hall in Nairobi with architectural scale models',
    channels: ['Out of Home & On Ground', 'TV Advertising', 'Branding'],
  },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    number: '01',
    title: 'Strategy',
    subtitle: 'Briefs · Insights · Rationales',
    detail:
      'Synchronizing commercial goals, regional audience truth, and disciplined media architecture before a single shilling is committed.',
  },
  {
    number: '02',
    title: 'TV & Radio Broadcast',
    subtitle: 'Planning · Buying · Negotiation',
    detail:
      'Data-backed national and vernacular airtime buying powered by strong Kenyan media house relationships and transparent billing.',
  },
  {
    number: '03',
    title: 'OOH & Roadshows',
    subtitle: 'Billboards · Activations · Events',
    detail:
      'Strategic highway sightlines, branded market-day convoys, and tactile field activations engineered for unmistakable recall.',
  },
  {
    number: '04',
    title: 'Digital & ROI',
    subtitle: 'SEM · Tracking · Measurement',
    detail:
      'Full-funnel social, search, display, live campaign monitoring, and verifiable post-campaign ROI reporting.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'eabl',
    client: 'EABL',
    disciplines: 'Radio · TV · Media Buying',
    filterTags: ['TV & Radio', 'Branding & Events'],
    summary:
      'We ran multiple campaigns, leveraging paid media investment and channels to drive national visibility for EABL. The focus was on cross-platform consistency, blending product messaging and creative to reach retail buyers and consumers.',
    channels: ['TV Advertising', 'Radio Advertising', 'Media Buying'],
    region: 'Nationwide, Kenya',
    imageUrl: '/images/cases/eabl.webp',
    imageAlt: 'High-energy outdoor music concert and festival brand activation in Nairobi at night',
  },
  {
    id: 'sun-king',
    client: 'Sun King',
    disciplines: 'Energy · Branding · Design',
    filterTags: ['Out of Home', 'Branding & Events'],
    summary:
      'We helped Sun King amplify their solar energy brand life through strategic outdoor placements and channel activations. The goal was to drive rural awareness and product recall by leveraging physical touchpoints, including roadshows and billboard campaigns.',
    channels: ['Out of Home & On Ground', 'Branding'],
    region: 'Peri-Urban & Rural Corridors, Kenya',
    imageUrl: '/images/cases/sun-king.webp',
    imageAlt: 'Kenyan family outside homestead with rooftop solar panel and yellow activation truck at golden hour',
  },
  {
    id: 'apollo-agriculture',
    client: 'Apollo Agriculture',
    disciplines: 'Agriculture · Radio · Media Buying',
    filterTags: ['TV & Radio', 'Digital & Strategy'],
    summary:
      'We supported Apollo Agriculture in reaching smallholder farmers through targeted radio campaigns. Our cross-channel media buying strategy ensured optimal airtime placement and maximum reach, helping to drive awareness and adoption of their agricultural solutions in key rural markets.',
    channels: ['Radio Advertising', 'Consultancy'],
    region: '40+ Agricultural Counties, Kenya',
    imageUrl: '/images/cases/apollo.webp',
    imageAlt: 'Kenyan smallholder farmers conversing with a field agent beside farm inputs and radio in highland maize fields',
  },
  {
    id: 'kenya-homes-expo',
    client: 'Kenya Homes Expo',
    disciplines: 'Billboards · Branding · TV · Media Buying',
    filterTags: ['Out of Home', 'Branding & Events', 'TV & Radio'],
    summary:
      "To boost attendance and brand engagement for Kenya's premier property showcase, we developed a multi-layered media strategy. This included billboards, on-ground activations, and media buying across digital and radio platforms.",
    channels: ['Out of Home & On Ground', 'Branding', 'TV Advertising'],
    region: 'Nairobi Metropolitan',
    imageUrl: '/images/cases/kenya-homes-expo.webp',
    imageAlt: 'Bustling Nairobi property exhibition hall with attendees around architectural scale models',
  },
  {
    id: 'basf',
    client: 'BASF East Africa',
    disciplines: 'TV · Media Buying · Digital',
    filterTags: ['TV & Radio', 'Digital & Strategy'],
    summary:
      'We supported BASF in driving market education and brand awareness through media activation and digital visibility campaigns. This included media buying across multiple outlets and engagement through social media awareness, driving brand perception and engagement.',
    channels: ['TV Advertising', 'Digital Marketing', 'Media Buying'],
    region: 'National & Rural Kenya',
    imageUrl: '/images/cases/basf.webp',
    imageAlt: 'East African agronomist leading a crop science field demonstration with Kenyan smallholder farmers',
  },
  {
    id: 'capwell-industries',
    client: 'Capwell Industries',
    disciplines: 'Roadshows · TV · Radio · Media Strategy',
    filterTags: ['Out of Home', 'TV & Radio', 'Digital & Strategy'],
    summary:
      'Capwell Industries tapped into our full-spectrum services—from strategic design and roadshows to in-store activations and market research—to help reposition their brand, elevate product visibility, and drive strong consumer recall in retail-heavy markets.',
    channels: ['Out of Home & On Ground', 'TV Advertising', 'Radio Advertising'],
    region: 'Retail-Heavy Trading Centers, Kenya',
    imageUrl: '/images/cases/capwell.webp',
    imageAlt: 'Energetic outdoor retail brand roadshow truck surrounded by shoppers on market day in Kenya',
  },
];

export const SERVICES: ServicePillar[] = [
  {
    id: 'tv',
    number: '01',
    title: 'TV Advertising',
    description:
      'From media planning and buying to ROI analysis, we manage end-to-end TV campaigns. Our strength lies in strategic implementation, optimized placement, and delivering value through negotiation and measurement.',
    channelName: 'TV Advertising',
  },
  {
    id: 'radio',
    number: '02',
    title: 'Radio Advertising',
    description:
      'We plan and execute targeted radio campaigns across channels—backed by data, strong media relationships, and performance tracking. Expect smart strategy, efficient buying, and transparent billing.',
    channelName: 'Radio Advertising',
  },
  {
    id: 'digital',
    number: '03',
    title: 'Digital Marketing',
    description:
      'We blend social media, SEM, and display ads with creative content and analytics. From strategy to conversion, we drive results across the digital ecosystem—measuring everything that matters.',
    channelName: 'Digital Marketing',
  },
  {
    id: 'ooh',
    number: '04',
    title: 'Out of Home & On Ground',
    description:
      "Whether it's billboards, roadshows, or branded experiences, we bring outdoor campaigns to life. We combine creative execution with smart location strategy and post-campaign impact tracking.",
    channelName: 'Out of Home & On Ground',
  },
  {
    id: 'branding',
    number: '05',
    title: 'Branding',
    description:
      'We develop brands through compelling visuals, immersive events, and consistent touchpoints. From collateral design to on-ground experiences—we make your brand unforgettable.',
    channelName: 'Branding',
  },
  {
    id: 'consultancy',
    number: '06',
    title: 'Consultancy',
    description:
      'We partner with brands to align goals with execution—from market entry strategies to capacity building and digital transformation. Our insights turn ambition into action.',
    channelName: 'Consultancy',
  },
];

export const CAPABILITY_TABS: CapabilityTab[] = [
  {
    id: 'experiential',
    label: 'Experiential',
    tagline:
      'Physical brand encounters engineered to command attention and spark real-world adoption.',
    items: [
      'Events Planning & Execution',
      'Roadshows',
      'On Ground Activation',
      'Billboards',
      'Branding',
    ],
  },
  {
    id: 'strategy',
    label: 'Strategy',
    tagline:
      'Commercial clarity turning brand objectives into disciplined media and launch roadmaps.',
    items: [
      'Media & Communication Strategy',
      'Briefs (analysis/synchronizing)',
      'Strategy formulation',
      'Rationales',
      'Go to Market',
    ],
  },
  {
    id: 'post-campaign',
    label: 'Post Campaign Analysis',
    tagline:
      'Verifiable accountability connecting media spend to real business outcomes.',
    items: [
      'Campaign measurement (ROI)',
      'Post Campaign Analytics',
      'Monitoring',
    ],
  },
  {
    id: 'production',
    label: 'Production',
    tagline:
      'Broadcast-ready visual storytelling crafted for TV, digital feeds, and live events.',
    items: ['Photography & Videography', 'Livestreams'],
  },
  {
    id: 'design',
    label: 'Design',
    tagline:
      'Architectural visual craft across digital interfaces, previews, and physical touchpoints.',
    items: ['UI/UX', 'Mock-ups & Renders', 'Branding Collateral'],
  },
  {
    id: 'technology',
    label: 'Technology Support',
    tagline:
      'Digital performance infrastructure built for discovery, tracking, and attribution.',
    items: ['SEM', 'SEO', 'Website Tracking'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Brief',
    description:
      'So you have it together, you know the numbers and impact you are looking for. Sit with us, talk, tell us in your language what you want to accomplish.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'We love thinking. Our team is passionate to creatively design your strategies through powerful story-telling by brainstorming and consistent consultation.',
  },
  {
    number: '03',
    title: 'Execution',
    description:
      "Happy? Now let's hit the road running! Nothing is done until you are contented. We are confident that what is at this point is ready to go out.",
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'rethink-ooh-strategy',
    title: 'Why you need to rethink your out of home advertising strategy?',
    meta: 'June 23, 2025 · By Annette Obeoh',
    category: 'Out of Home & Strategy',
    paragraphs: [
      'Out of Home advertising in Kenya is moving decisively beyond static placements bought solely on legacy highway habit. With commuter corridors evolving rapidly, contextual Digital Out of Home (DOOH) intelligence allows brands to match creative to time of day, weather, and neighborhood cadence.',
      'Modern outdoor impact multiplies when physical sightlines connect directly to mobile behavior. Combining roadside dominance with geofencing and mobile attribution turns passive impressions into trackable consideration across Nairobi and regional hubs.',
      'Omnichannel triggers—including scannable QR codes and NFC-enabled touchpoints on street furniture, transit shelters, and activation booths—bridge the gap between physical recall and immediate digital action.',
      'Finally, real-time creative agility lets marketers swap, localize, and optimize messaging mid-flight, ensuring every billboard works as an active, accountable part of the full media mix.',
    ],
  },
  {
    id: 'realistic-marketing-goals',
    title: 'Why Does It Matter to be realistic with your marketing goals?',
    meta: 'November 15, 2024',
    category: 'Strategy & ROI',
    paragraphs: [
      'Every ambitious brand seeks rapid commercial lift, yet objectives detached from budget scale, distribution readiness, or category buying cycles set even strong creative up for unfair scrutiny.',
      'Realistic goal-setting does not reduce ambition—it sequences it intelligently. Market-entry brands in sectors like agritech or solar energy must build familiarity and rural trust before expecting high-velocity conversion.',
      'When client and agency synchronize the brief around honest commercial baselines, media buying becomes surgical—concentrating frequency where it moves real market behavior rather than diluting spend.',
      'Clear milestones build shared accountability between boardroom and studio, turning post-campaign analytics into a repeatable blueprint for scale.',
    ],
  },
  {
    id: 'successful-advertising-campaign',
    title: 'What Makes an Advertising Campaign Successful?',
    meta: 'November 23, 2023',
    category: 'Campaign Craft',
    paragraphs: [
      'Memorable campaigns rarely succeed on aesthetics alone. Lasting impact happens when sharp commercial clarity meets human storytelling—and when the operational execution behind media buying is equally disciplined.',
      'First comes genuine audience empathy: speaking in the cultural and practical language of the people you want to move, from corporate Nairobi to forty rural counties.',
      'Second is cross-channel orchestration, where radio, television, outdoor placements, and digital touchpoints reinforce one unmistakable brand idea.',
      'Finally, disciplined monitoring and post-campaign ROI evaluation close the loop—proving what worked so every subsequent campaign scales further.',
    ],
  },
];

export const BRIEF_CHANNELS = [
  'TV Advertising',
  'Radio Advertising',
  'Digital Marketing',
  'Out of Home & On Ground',
  'Branding',
  'Consultancy',
];

export const TIMELINES = ['Immediate (2 Weeks)', 'Next 30 Days', 'Quarterly Plan'];
