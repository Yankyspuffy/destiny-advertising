export type SimulatorChannel = 'ooh' | 'tv' | 'radio' | 'digital';

export interface BriefPrefill {
  brandName?: string;
  headline?: string;
  channels?: string[];
  accentColor?: string;
}

export interface SimulatorPreset {
  id: string;
  label: string;
  brandName: string;
  headline: string;
  accentColor: string;
}

export interface SimulatorChannelMeta {
  id: SimulatorChannel;
  index: string;
  title: string;
  subtitle: string;
  placementLabel: string;
  briefChannel: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  sector: string;
  categories: string[];
  summary: string;
  ribbon: string;
  region: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  outcomes: { metric: string; label: string }[];
  briefChannels: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface ServicePillar {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights: string[];
  briefChannel: string;
}

export interface CapabilityTab {
  id: string;
  label: string;
  tagline: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  date: string;
  tag: string;
  readTime: string;
  excerpt: string;
  paragraphs: string[];
}

export const SIMULATOR_PRESETS: SimulatorPreset[] = [
  {
    id: 'ipulse24',
    label: 'iPulse24',
    brandName: 'iPulse24',
    headline: "Kenya's Pulse. Unfiltered.",
    accentColor: '#DC2626',
  },
  {
    id: 'apollo',
    label: 'Apollo',
    brandName: 'Apollo Agriculture',
    headline: 'Smarter Harvests Across Kenya.',
    accentColor: '#059669',
  },
  {
    id: 'sunking',
    label: 'Sun King',
    brandName: 'Sun King',
    headline: 'Clean Solar Power for Every Home.',
    accentColor: '#D4A73C',
  },
];

export const ACCENT_SWATCHES = [
  { name: 'Destiny Gold', hex: '#D4A73C' },
  { name: 'Broadcast Red', hex: '#DC2626' },
  { name: 'Royal Cobalt', hex: '#1D4ED8' },
  { name: 'Growth Emerald', hex: '#059669' },
];

export const SIMULATOR_CHANNELS: SimulatorChannelMeta[] = [
  {
    id: 'ooh',
    index: '01',
    title: 'OOH BILLBOARD',
    subtitle: 'Mombasa Rd & Expressway',
    placementLabel: 'PLACEMENT 01 // NAIROBI EXPRESSWAY GANTRY',
    briefChannel: 'Out of Home & Roadshows',
  },
  {
    id: 'tv',
    index: '02',
    title: 'TV BROADCAST',
    subtitle: 'Prime-Time National',
    placementLabel: 'PLACEMENT 02 // PRIME-TIME NATIONAL BROADCAST',
    briefChannel: 'TV Advertising',
  },
  {
    id: 'radio',
    index: '03',
    title: 'RADIO AIRPLAY',
    subtitle: '47-County Syndication',
    placementLabel: 'PLACEMENT 03 // NATIONAL RADIO SYNDICATION',
    briefChannel: 'Radio Advertising',
  },
  {
    id: 'digital',
    index: '04',
    title: 'DIGITAL & ROI',
    subtitle: 'MRC-Verified Performance',
    placementLabel: 'PLACEMENT 04 // FULL-FUNNEL MRC PERFORMANCE',
    briefChannel: 'Digital Marketing',
  },
];

export const BRIEF_CHANNELS = [
  'TV Advertising',
  'Radio Advertising',
  'Out of Home & Roadshows',
  'Digital Marketing',
  'Branding',
  'Consultancy',
];

export const TIMELINES = [
  'Immediate (2 Weeks)',
  'Next 30 Days',
  'Quarterly Plan',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'apollo-agriculture',
    client: 'Apollo Agriculture',
    sector: 'Agritech & Rural Financial Inclusion',
    categories: ['AGRICULTURE', 'RADIO', 'MEDIA BUYING'],
    summary:
      'We supported Apollo Agriculture in reaching smallholder farmers through targeted radio campaigns. Our cross-channel media buying strategy ensured optimal airtime placement and maximum reach, helping to drive awareness and adoption of their agricultural solutions in key rural markets.',
    ribbon: 'RURAL RADIO DOMINANCE · MULTI-STATION BUYING',
    region: '40+ Agricultural Counties, Kenya',
    challenge:
      'Smallholder farmers across Kenya are geographically dispersed, multilingual, and underserved by urban-centric media. Apollo Agriculture needed trusted, high-frequency voice outreach timed precisely around planting cycles.',
    approach:
      'Destiny engineered a hyper-targeted vernacular and Swahili radio media-buying matrix. Pairing audience daypart data with trusted regional stations and live-read presenter endorsements ensured every shilling bought high-attention airtime when farmers were listening.',
    deliverables: [
      'Cross-channel regional & vernacular radio planning',
      'Prime agricultural daypart airtime negotiation',
      'Presenter live-read scripting & compliance QA',
      'Spot verification, call-tracking & post-campaign attribution',
    ],
    outcomes: [
      { metric: 'Optimal', label: 'Airtime Placement Across Planting Windows' },
      { metric: 'Multi-Station', label: 'Synchronized Vernacular & National Mix' },
      { metric: '100%', label: 'Transparent Spot Logs & Media Billing' },
    ],
    briefChannels: ['Radio Advertising', 'Consultancy'],
    imageUrl:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=85',
    imageAlt: 'Golden-hour agricultural farmland in rural Kenya',
  },
  {
    id: 'sun-king',
    client: 'Sun King',
    sector: 'Clean Energy & Off-Grid Solar',
    categories: ['ENERGY', 'BRANDING', 'DESIGN'],
    summary:
      'We helped Sun King amplify their solar energy brand life through strategic outdoor placements and channel activations. The goal was to drive rural awareness and product recall by leveraging physical touchpoints, including roadshows and billboard campaigns.',
    ribbon: 'OUTDOOR & ROADSHOWS · NATIONAL RECALL',
    region: 'High-Growth Peri-Urban & Rural Corridors, Kenya',
    challenge:
      'Building immediate trust for clean-energy hardware requires tangible physical presence. Sun King sought bold visual dominance across transit corridors alongside community-level touchpoints where prospective customers could experience the product firsthand.',
    approach:
      'We paired commanding highway and market-center billboard designs with high-energy branded roadshow activations. Consistent visual collateral ensured seamless brand recall from roadside sightline to hands-on product demonstration.',
    deliverables: [
      'Strategic OOH & highway billboard location mapping',
      'Large-format visual design & brand adaptation',
      'End-to-end roadshow logistics & activation staffing',
      'Channel branding collateral & post-campaign impact audit',
    ],
    outcomes: [
      { metric: 'High-Recall', label: 'Outdoor Sightlines Along Transit Arteries' },
      { metric: 'On-Ground', label: 'Interactive Community Roadshows & Demos' },
      { metric: 'Unified', label: 'Cohesive Visual Identity Across Touchpoints' },
    ],
    briefChannels: ['Out of Home & Roadshows', 'Branding'],
    imageUrl:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=85',
    imageAlt: 'High-contrast solar energy array under warm sunlight',
  },
];

export const SERVICES: ServicePillar[] = [
  {
    id: 'tv',
    number: '01',
    title: 'TV Advertising',
    description:
      'End-to-end TV campaigns, media planning and buying, optimized placement, negotiation, and ROI analysis.',
    highlights: ['Media Planning & Buying', 'Rate Negotiation', 'ROI Analysis'],
    briefChannel: 'TV Advertising',
  },
  {
    id: 'radio',
    number: '02',
    title: 'Radio Advertising',
    description:
      'Targeted radio campaigns across channels, backed by data, strong media relationships, performance tracking, and transparent billing.',
    highlights: ['Data-Backed Channels', 'Performance Tracking', 'Transparent Billing'],
    briefChannel: 'Radio Advertising',
  },
  {
    id: 'digital',
    number: '03',
    title: 'Digital Marketing',
    description:
      'Social media, SEM, display ads, creative content, and conversion-focused analytics.',
    highlights: ['SEM & Display Ads', 'Creative Content', 'Conversion Analytics'],
    briefChannel: 'Digital Marketing',
  },
  {
    id: 'ooh',
    number: '04',
    title: 'Out of Home & On Ground',
    description:
      'Billboards, roadshows, branded experiences, smart location strategy, and post-campaign impact tracking.',
    highlights: ['Billboards & Roadshows', 'Smart Location Strategy', 'Impact Tracking'],
    briefChannel: 'Out of Home & Roadshows',
  },
  {
    id: 'branding',
    number: '05',
    title: 'Branding',
    description:
      'Compelling visuals, immersive events, collateral design, and consistent on-ground touchpoints.',
    highlights: ['Compelling Visuals', 'Collateral Design', 'Immersive Events'],
    briefChannel: 'Branding',
  },
  {
    id: 'consultancy',
    number: '06',
    title: 'Consultancy',
    description:
      'Market entry strategies, capacity building, and digital transformation.',
    highlights: ['Market Entry', 'Capacity Building', 'Digital Transformation'],
    briefChannel: 'Consultancy',
  },
];

export const CAPABILITY_TABS: CapabilityTab[] = [
  {
    id: 'experiential',
    label: 'Experiential',
    tagline:
      'Physical brand encounters engineered to command attention and spark real-world product adoption.',
    items: [
      {
        name: 'Events Planning & Execution',
        detail:
          'Corporate launches, stakeholder summits, and high-touch brand experiences managed end-to-end.',
      },
      {
        name: 'Roadshows',
        detail:
          'Mobile branded convoys bringing live product storytelling into high-footfall towns and markets.',
      },
      {
        name: 'On Ground Activation',
        detail:
          'Trained brand ambassadors, live sampling, and conversion-oriented field activations.',
      },
      {
        name: 'Billboards',
        detail:
          'Prime static and digital OOH structures selected for traffic velocity, sightline clarity, and dwell time.',
      },
      {
        name: 'Branding',
        detail:
          'Cohesive spatial, fleet, retail, and point-of-sale environmental branding systems.',
      },
    ],
  },
  {
    id: 'strategy',
    label: 'Strategy',
    tagline:
      'Rigorous commercial thinking that turns business objectives into disciplined media and brand roadmaps.',
    items: [
      {
        name: 'Media & Communication Strategy',
        detail:
          'Channel architecture balancing reach, frequency, and cultural resonance across Kenyan audiences.',
      },
      {
        name: 'Briefs (analysis/synchronizing)',
        detail:
          'Deconstructing commercial goals into aligned creative, media, and field execution briefs.',
      },
      {
        name: 'Strategy formulation',
        detail:
          'Positioning frameworks, audience segmentation, and phased campaign rollouts.',
      },
      {
        name: 'Rationales',
        detail:
          'Evidence-backed media and creative recommendations built for C-suite sign-off.',
      },
      {
        name: 'Go to Market',
        detail:
          'Full-launch sequencing for new products, regional expansions, and category challengers.',
      },
    ],
  },
  {
    id: 'post-campaign',
    label: 'Post Campaign Analysis',
    tagline:
      'Accountability after launch—verifying every impression, spot log, and business outcome.',
    items: [
      {
        name: 'Campaign measurement (ROI)',
        detail:
          'Connecting media spend to brand lift, lead velocity, sales inquiries, and cost-per-outcome.',
      },
      {
        name: 'Post Campaign Analytics',
        detail:
          'Executive wrap-up intelligence highlighting top-performing channels, markets, and creative.',
      },
      {
        name: 'Monitoring',
        detail:
          'Continuous airtime compliance checks, OOH site audits, and live digital pacing optimization.',
      },
    ],
  },
  {
    id: 'production',
    label: 'Production',
    tagline:
      'Broadcast-grade visual and audio storytelling crafted for television, digital feeds, and live stages.',
    items: [
      {
        name: 'Photography & Videography',
        detail:
          'Commercial shoots, documentary field stories, product visuals, and broadcast-ready spots.',
      },
      {
        name: 'Livestreams',
        detail:
          'Multi-camera broadcast production for launches, town halls, and hybrid brand experiences.',
      },
    ],
  },
  {
    id: 'design',
    label: 'Design',
    tagline:
      'Architectural visual craft spanning digital interfaces, spatial previews, and physical brand systems.',
    items: [
      {
        name: 'UI/UX',
        detail:
          'Conversion-oriented digital experiences, campaign microsites, and intuitive customer journeys.',
      },
      {
        name: 'Mock-ups & Renders',
        detail:
          'Photorealistic previews of billboards, activation booths, and branded fleets prior to fabrication.',
      },
      {
        name: 'Branding Collateral',
        detail:
          'Executive decks, trade kits, merch, print systems, and sales enablement materials.',
      },
    ],
  },
  {
    id: 'technology',
    label: 'Technology Support',
    tagline:
      'Performance infrastructure that makes digital campaigns measurable, discoverable, and fast.',
    items: [
      {
        name: 'SEM',
        detail:
          'High-intent search engine marketing structured around qualified demand capture and ROAS.',
      },
      {
        name: 'SEO',
        detail:
          'Technical and content search architecture for compounding organic visibility across East Africa.',
      },
      {
        name: 'Website Tracking',
        detail:
          'Clean analytics tagging, conversion pixels, UTM governance, and attribution dashboards.',
      },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'BRIEF',
    description:
      'So you have it together, you know the numbers and impact you are looking for. Sit with us, talk, tell us in your language what you want to accomplish.',
  },
  {
    number: '02',
    title: 'DESIGN',
    description:
      'We love thinking. Our team is passionate to creatively design your strategies through powerful story-telling by brainstorming and consistent consultation.',
  },
  {
    number: '03',
    title: 'EXECUTION',
    description:
      "Happy? Now let's hit the road running! Nothing is done until you are contented. We are confident that what is at this point is ready to go out.",
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'rethink-ooh-strategy',
    title: 'Why you need to rethink your out of home advertising strategy?',
    date: 'JUNE 2025',
    tag: 'OUT OF HOME',
    readTime: '4 MIN READ',
    excerpt:
      'Modern Kenyan transit corridors demand sightline discipline, neighborhood-relevant copy, and connected mobile & radio follow-through.',
    paragraphs: [
      'For decades, Out of Home (OOH) advertising in Kenya was bought purely out of habit: a handful of legacy highways, a static brand lockup, and a twelve-month renewal cycle. Yet commuter patterns across Nairobi—especially along the Expressway, Mombasa Road, and fast-growing peri-urban hubs—have transformed.',
      'High-performing outdoor campaigns treat physical space as the anchor of a connected funnel. When a commanding gantry billboard speaks directly to a commuter corridor and pairs seamlessly with drive-time radio or geo-targeted mobile search, recall multiplies dramatically.',
      'Creative restraint is equally decisive. Drivers and passengers have under three seconds to absorb an outdoor structure. Overloaded layouts dilute brand equity; high-contrast color blocking, unmistakable typography, and single-hierarchy messaging win the mental shelf.',
      'At Destiny Advertising, we audit traffic velocity, illumination angles, and post-campaign impact so your outdoor spend works as a measurable growth lever rather than ambient wallpaper.',
    ],
  },
  {
    id: 'realistic-marketing-goals',
    title: 'Why Does It Matter to be realistic with your marketing goals?',
    date: 'NOVEMBER 2024',
    tag: 'STRATEGY',
    readTime: '4 MIN READ',
    excerpt:
      'Ambitious growth requires honest baselines—aligning budget, channel maturity, and buying cycles before deploying media spend.',
    paragraphs: [
      'Every ambitious commercial leader wants rapid market capture. Yet when campaign KPIs are disconnected from budget realities, distribution footprint, or category buying cycles, even exceptional creative gets judged prematurely.',
      'Realistic goal-setting never means lowering ambition—it means sequencing it intelligently. Market-entry brands in agritech, clean energy, or fintech must first earn familiarity and regional trust before expecting low-cost direct conversion.',
      'When client and agency synchronize the brief early around honest numbers, media buying becomes surgical. Rather than spreading a focused budget thinly across six channels, spend concentrates where frequency moves real market behavior.',
      'Clear, realistic milestones create shared executive accountability—turning post-campaign analytics into a repeatable blueprint for scale.',
    ],
  },
  {
    id: 'successful-advertising-campaign',
    title: 'What Makes an Advertising Campaign Successful?',
    date: 'NOVEMBER 2023',
    tag: 'CAMPAIGNS',
    readTime: '5 MIN READ',
    excerpt:
      'Unforgettable campaigns share three essentials: sharp human truth, cohesive cross-channel choreography, and verifiable post-launch proof.',
    paragraphs: [
      'Great advertising is rarely an accident of aesthetics alone. A campaign succeeds when commercial clarity meets bold storytelling—and when the operational machinery behind airtime negotiation and field logistics is equally disciplined.',
      'First comes genuine audience empathy. Whether speaking to C-suite buyers in Nairobi or smallholder farmers across forty rural counties, resonance happens when the brand speaks in the audience’s real cultural and practical language.',
      'Second is cross-channel orchestration. When a consumer hears a trusted radio presenter endorsement in the morning, passes an illuminated billboard at dusk, and sees a cohesive digital retargeting unit in the evening, brand memory locks into place.',
      'Finally, success demands proof. From spot compliance logs to MRC viewability and conversion attribution, closing the loop on ROI is what turns a single campaign into a long-term partnership.',
    ],
  },
];
