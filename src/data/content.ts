export type BriefChannel =
  | 'TV'
  | 'Radio'
  | 'OOH / Billboards'
  | 'Digital'
  | 'Branding'
  | 'Consultancy';

export interface CampaignReelStop {
  id: string;
  stageNumber: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  deliverables: string[];
  imageUrl: string;
  imageAlt: string;
  ctaLabel: string;
  actionType: 'brief' | 'scroll';
  targetId?: string;
  preselectChannels?: BriefChannel[];
}

export interface CaseStudy {
  id: string;
  client: string;
  sector: string;
  categories: string[];
  summary: string;
  accentLabel: string;
  region: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  outcomes: { metric: string; label: string }[];
  briefChannels: BriefChannel[];
  imageUrl: string;
  imageAlt: string;
}

export interface ServicePillar {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights: string[];
  briefChannel: BriefChannel;
  previewImage: string;
  previewAlt: string;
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
  headline: string;
  description: string;
  clientTouchpoint: string;
  deliverables: string[];
}

export interface InsightArticle {
  id: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  takeaways: string[];
  paragraphs: string[];
}

export const HERO_IMAGE_URL =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85';

export const BRIEF_CHANNELS: BriefChannel[] = [
  'TV',
  'Radio',
  'OOH / Billboards',
  'Digital',
  'Branding',
  'Consultancy',
];

export const TIMELINES = [
  'Immediate (Within 2 weeks)',
  'Next 30–60 Days',
  'Quarterly Campaign',
  'Annual Retainer / 2026–2027',
];

export const CAMPAIGN_REEL_STOPS: CampaignReelStop[] = [
  {
    id: 'brief',
    stageNumber: '01',
    shortLabel: 'BRIEF',
    eyebrow: '01 / THE BRIEF',
    title: 'Strategy, market positioning & audience insight.',
    description:
      'Every high-performing campaign begins with commercial honesty. We synchronize your revenue numbers, cultural nuance, and regional audience behavior into one sharp strategic brief.',
    metricValue: '01 · STRATEGY',
    metricLabel: 'Synchronized Briefs & Go-To-Market Rationales',
    deliverables: [
      'Commercial & audience alignment',
      'Category & competitor intelligence',
      'Integrated channel architecture',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85',
    imageAlt: 'Minimalist architectural creative strategy studio',
    ctaLabel: 'Start Your Campaign Brief',
    actionType: 'brief',
  },
  {
    id: 'broadcast',
    stageNumber: '02',
    shortLabel: 'BROADCAST',
    eyebrow: '02 / TV & RADIO',
    title: 'National broadcast dominance & media buying.',
    description:
      'End-to-end TV and Radio campaigns backed by audience data, deep Kenyan media house relationships, precision rate negotiation, and prime daypart airtime placement.',
    metricValue: '40+ COUNTIES',
    metricLabel: 'Swahili, English & Vernacular Broadcast Footprint',
    deliverables: [
      'TV & Radio media planning & buying',
      'Prime daypart & rate negotiation',
      'Spot compliance & transparent billing',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1800&q=85',
    imageAlt: 'Broadcast and audio production studio console',
    ctaLabel: 'Explore Broadcast Capabilities',
    actionType: 'scroll',
    targetId: 'services',
    preselectChannels: ['TV', 'Radio'],
  },
  {
    id: 'ooh',
    stageNumber: '03',
    shortLabel: 'OUT OF HOME',
    eyebrow: '03 / OUT OF HOME & ON GROUND',
    title: 'Nairobi billboards, roadshows & physical activations.',
    description:
      'Commanding outdoor sightlines along high-velocity Kenyan transit corridors paired with energetic roadshows and branded experiences engineered for unmistakable recall.',
    metricValue: 'HIGH RECALL',
    metricLabel: 'Smart Location Mapping & Field Activations',
    deliverables: [
      'Highway & urban billboard placements',
      'Mobile roadshow convoys & demos',
      'Spatial & environmental brand design',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1800&q=85',
    imageAlt: 'Nocturnal metropolitan highway and illuminated urban corridors',
    ctaLabel: 'Inspect Field Case Studies',
    actionType: 'scroll',
    targetId: 'case-studies',
    preselectChannels: ['OOH / Billboards', 'Branding'],
  },
  {
    id: 'digital',
    stageNumber: '04',
    shortLabel: 'SCALE',
    eyebrow: '04 / DIGITAL & ROI',
    title: 'Full-funnel performance, live tracking & measurable scale.',
    description:
      'Social, SEM, display, and conversion-focused analytics unified with continuous post-campaign monitoring—turning every shilling of media spend into verifiable ROI.',
    metricValue: '100% VERIFIED',
    metricLabel: 'Live Monitoring & Post-Campaign ROI Attribution',
    deliverables: [
      'SEM, SEO & conversion tracking',
      'Cross-channel attribution dashboards',
      'Post-campaign ROI measurement',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=85',
    imageAlt: 'High-contrast performance analytics and telemetry display',
    ctaLabel: 'Brief a Full-Funnel Campaign',
    actionType: 'brief',
    preselectChannels: ['Digital', 'Consultancy'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'apollo-agriculture',
    client: 'Apollo Agriculture',
    sector: 'Agritech & Rural Financial Inclusion',
    categories: ['Agriculture', 'Radio', 'Media Buying'],
    summary:
      'We supported Apollo Agriculture in reaching smallholder farmers through targeted radio campaigns. Our cross-channel media buying strategy ensured optimal airtime placement and maximum reach, helping to drive awareness and adoption of their agricultural solutions in key rural markets.',
    accentLabel: 'RURAL REACH & MEDIA PRECISION',
    region: '40+ Agricultural Counties, Kenya',
    challenge:
      'Smallholder farmers across Kenya are geographically dispersed, multilingual, and frequently underserved by conventional urban-centric media. Apollo Agriculture needed trusted, high-frequency voice outreach timed precisely around planting cycles.',
    approach:
      'Destiny engineered a hyper-targeted vernacular and Swahili radio media-buying matrix. By pairing audience daypart data with trusted regional stations and live-read presenter endorsements, every shilling bought high-attention airtime when farmers were listening.',
    deliverables: [
      'Cross-channel regional & vernacular radio planning',
      'Prime agricultural daypart airtime negotiation',
      'Presenter live-read scripting & compliance QA',
      'Spot verification, call-tracking & post-campaign attribution',
    ],
    outcomes: [
      { metric: 'Optimal', label: 'Airtime Placement Across Peak Planting Windows' },
      { metric: 'Cross-Channel', label: 'Synchronized Vernacular & National Radio Mix' },
      { metric: '100%', label: 'Transparent Spot Logs & Media Billing' },
    ],
    briefChannels: ['Radio', 'Consultancy'],
    imageUrl:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=85',
    imageAlt: 'Golden-hour agricultural farmland across Kenya',
  },
  {
    id: 'sun-king',
    client: 'Sun King',
    sector: 'Clean Energy & Off-Grid Solar',
    categories: ['Energy', 'Branding', 'Design'],
    summary:
      'We helped Sun King amplify their solar energy brand life through strategic outdoor placements and channel activations. The goal was to drive rural awareness and product recall by leveraging physical touchpoints, including roadshows and billboard campaigns.',
    accentLabel: 'OUTDOOR PRESENCE & FIELD ACTIVATION',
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
      { metric: 'High-Recall', label: 'Outdoor Sightlines Along Key Transit Arteries' },
      { metric: 'On-Ground', label: 'Interactive Community Roadshows & Demos' },
      { metric: 'Unified', label: 'Cohesive Visual Identity Across All Touchpoints' },
    ],
    briefChannels: ['OOH / Billboards', 'Branding'],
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
    briefChannel: 'TV',
    previewImage:
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1800&q=85',
    previewAlt: 'Broadcast television production and control desk',
  },
  {
    id: 'radio',
    number: '02',
    title: 'Radio Advertising',
    description:
      'Targeted radio campaigns across channels, backed by data, strong media relationships, performance tracking, and transparent billing.',
    highlights: ['Data-Backed Channels', 'Performance Tracking', 'Transparent Billing'],
    briefChannel: 'Radio',
    previewImage:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=85',
    previewAlt: 'Regional reach across Kenya rural and urban corridors',
  },
  {
    id: 'digital',
    number: '03',
    title: 'Digital Marketing',
    description:
      'Social media, SEM, display ads, creative content, and conversion-focused analytics.',
    highlights: ['SEM & Display Ads', 'Creative Content', 'Conversion Analytics'],
    briefChannel: 'Digital',
    previewImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=85',
    previewAlt: 'Conversion-focused digital performance telemetry',
  },
  {
    id: 'ooh',
    number: '04',
    title: 'Out of Home & On Ground',
    description:
      'Billboards, roadshows, branded experiences, smart location strategy, and post-campaign impact tracking.',
    highlights: ['Billboards & Roadshows', 'Smart Location Strategy', 'Impact Tracking'],
    briefChannel: 'OOH / Billboards',
    previewImage:
      'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1800&q=85',
    previewAlt: 'Metropolitan transit corridors and outdoor sightlines',
  },
  {
    id: 'branding',
    number: '05',
    title: 'Branding',
    description:
      'Compelling visuals, immersive events, collateral design, and consistent on-ground touchpoints.',
    highlights: ['Compelling Visuals', 'Collateral Design', 'Immersive Events'],
    briefChannel: 'Branding',
    previewImage:
      'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80',
    previewAlt: 'Architectural brand identity and design craft',
  },
  {
    id: 'consultancy',
    number: '06',
    title: 'Consultancy',
    description:
      'Market entry strategies, capacity building, and digital transformation.',
    highlights: ['Market Entry', 'Capacity Building', 'Digital Transformation'],
    briefChannel: 'Consultancy',
    previewImage:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
    previewAlt: 'Executive market strategy and leadership consultancy',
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
    title: 'Brief',
    headline: 'Aligning ambition, numbers, and market reality.',
    description:
      'So you have it together, you know the numbers and impact you are looking for. Sit with us, talk, tell us in your language what you want to accomplish.',
    clientTouchpoint: 'Discovery Session · Kilimani Studio or Virtual',
    deliverables: [
      'Commercial & audience alignment audit',
      'Synchronized brief & KPI definition',
      'Channel feasibility & budget framing',
    ],
  },
  {
    number: '02',
    title: 'Design',
    headline: 'Strategic storytelling shaped through rigorous collaboration.',
    description:
      'We love thinking. Our team is passionate to creatively design your strategies through powerful story-telling by brainstorming and consistent consultation.',
    clientTouchpoint: 'Creative & Media Rationale Workshop',
    deliverables: [
      'Strategic rationale & media schedule',
      'Creative concepts, storyboards & visual mock-ups',
      'Transparent rate-card & placement plan',
    ],
  },
  {
    number: '03',
    title: 'Execution',
    headline: 'Disciplined rollout, live monitoring, and measurable scale.',
    description:
      "Happy? Now let's hit the road running! Nothing is done until you are contented. We are confident that what is at this point is ready to go out.",
    clientTouchpoint: 'Full Deployment & Post-Campaign ROI Desk',
    deliverables: [
      'Production, media buying & field activation',
      'Real-time spot, site & digital monitoring',
      'Post-campaign analytics & ROI report',
    ],
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'rethink-ooh-strategy',
    title: 'Why you need to rethink your out of home advertising strategy?',
    date: 'June 2025',
    category: 'Out of Home & Strategy',
    readTime: '5 min read',
    excerpt:
      'Modern urban corridors and peri-urban growth hubs demand smarter sightlines, contextual creative, and integrated mobile follow-through—not static billboard buying by habit.',
    takeaways: [
      'Evaluate billboard inventory by dwell time and traffic speed, not just raw impressions.',
      'Pair roadside visibility with local activations and digital retargeting for compounding recall.',
      'Design for 3-second comprehension: bold contrast, single hierarchy, unforgettable brand mark.',
    ],
    paragraphs: [
      'For decades, Out of Home (OOH) advertising was bought on familiarity: a handful of legacy highways, a static logo lockup, and a twelve-month renewal cycle. Yet commuter behavior across Nairobi and Kenya’s fast-growing regional towns has shifted dramatically.',
      'High-performing OOH today treats physical space as an extension of a connected media funnel. When a billboard along Mombasa Road or a peri-urban trading center speaks the exact language of the neighborhood—and connects cleanly with regional radio or geo-fenced mobile search—brand recall multiplies.',
      'Creative discipline is equally decisive. Viewers in moving traffic give an outdoor structure less than three seconds of attention. Overcrowded layouts dilute brand equity; high-contrast typography, unmistakable visual silhouettes, and smart location strategy win the mental shelf.',
      'At Destiny Advertising, we audit sightlines, traffic flow, and post-campaign impact so your outdoor spend operates as a measurable growth lever rather than ambient wallpaper.',
    ],
  },
  {
    id: 'realistic-marketing-goals',
    title: 'Why Does It Matter to be realistic with your marketing goals?',
    date: 'November 2024',
    category: 'Strategy & ROI',
    readTime: '4 min read',
    excerpt:
      'Ambitious growth requires honest baselines. Aligning budget, channel maturity, and timeline prevents wasted media spend and builds sustainable executive trust.',
    takeaways: [
      'Match campaign KPIs to the actual buying cycle of your category.',
      'Separate awareness objectives from immediate direct-response conversion targets.',
      'Establish transparent measurement baselines before the first shilling is deployed.',
    ],
    paragraphs: [
      'Every ambitious brand wants overnight transformation. Yet when marketing objectives are detached from budget realities, distribution readiness, or category buying cycles, even exceptional creative gets unfairly judged as underperforming.',
      'Realistic goal-setting does not mean lowering ambition—it means sequencing it intelligently. A market-entry campaign in agricultural or clean-energy sectors must first build familiarity and trust before expecting high-velocity conversion.',
      'When client and agency synchronize the brief early around honest numbers, media planning becomes surgical. Instead of spreading a modest budget thinly across six channels, resources concentrate where they reach critical frequency and move real business metrics.',
      'Clear, realistic milestones create shared accountability—turning post-campaign analytics into a roadmap for scaling what works.',
    ],
  },
  {
    id: 'successful-advertising-campaign',
    title: 'What Makes an Advertising Campaign Successful?',
    date: 'November 2023',
    category: 'Campaign Craft',
    readTime: '5 min read',
    excerpt:
      'Memorable campaigns share three non-negotiables: sharp audience insight, cohesive cross-channel execution, and relentless post-launch verification.',
    takeaways: [
      'Start with human truth—speak in the audience’s real cultural and commercial language.',
      'Synchronize TV, radio, OOH, and digital so every touchpoint reinforces one core idea.',
      'Treat monitoring and post-campaign ROI analysis as part of the craft, not an afterthought.',
    ],
    paragraphs: [
      'Great advertising is rarely an accident of aesthetics alone. A campaign succeeds when strategic clarity meets unforgettable storytelling—and when the operational machinery behind media placement is equally sharp.',
      'First comes deep audience empathy. Whether reaching corporate decision-makers in Nairobi or smallholder farmers across rural counties, resonance happens when the message respects how people actually live, decide, and buy.',
      'Second is orchestration. When a consumer hears a trusted radio spot in the morning, passes a commanding billboard at midday, and encounters a cohesive digital follow-up in the evening, brand memory locks into place.',
      'Finally, success demands proof. From spot verification to conversion tracking, closing the loop between creative expression and commercial ROI is what turns a single campaign into a long-term brand partnership.',
    ],
  },
];
