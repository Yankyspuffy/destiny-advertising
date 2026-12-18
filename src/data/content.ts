export interface CaseStudy {
  id: string;
  client: string;
  disciplines: string;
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
  previewImage: string;
  previewAlt: string;
}

export interface CapabilityColumn {
  title: string;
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

export const HERO_CINEMA_IMAGE =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85';

export const PRESTIGE_CLIENTS = [
  'EABL',
  'BASF',
  'Sun King',
  'Capwell Industries',
  'Apollo Agriculture',
  'Kenya Homes Expo',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'eabl',
    client: 'EABL',
    disciplines: 'Radio · TV · Media Buying',
    summary:
      'We ran multiple campaigns, leveraging paid media investment and channels to drive national visibility for EABL. The focus was on cross-platform consistency, blending product messaging and creative to reach retail buyers and consumers.',
    channels: ['TV Advertising', 'Radio Advertising', 'Media Buying'],
    region: 'Nationwide, Kenya',
    imageUrl:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Moody hospitality and lifestyle interior lighting',
  },
  {
    id: 'sun-king',
    client: 'Sun King',
    disciplines: 'Energy · Branding · Design',
    summary:
      'We helped Sun King amplify their solar energy brand life through strategic outdoor placements and channel activations. The goal was to drive rural awareness and product recall by leveraging physical touchpoints, including roadshows and billboard campaigns.',
    channels: ['Out of Home & On Ground', 'Branding'],
    region: 'Peri-Urban & Rural Corridors, Kenya',
    imageUrl:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=85',
    imageAlt: 'Architectural solar energy panels at golden hour',
  },
  {
    id: 'basf',
    client: 'BASF',
    disciplines: 'TV · Media Buying · Digital',
    summary:
      'We supported BASF in driving market education and brand awareness through media activation and digital visibility campaigns. This included media buying across multiple outlets and engagement through social media awareness, driving brand perception and engagement.',
    channels: ['TV Advertising', 'Digital Marketing', 'Media Buying'],
    region: 'National & Digital, Kenya',
    imageUrl:
      'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Precision scientific and agricultural research imagery',
  },
  {
    id: 'apollo-agriculture',
    client: 'Apollo Agriculture',
    disciplines: 'Agriculture · Radio · Media Buying',
    summary:
      'We supported Apollo Agriculture in reaching smallholder farmers through targeted radio campaigns. Our cross-channel media buying strategy ensured optimal airtime placement and maximum reach, helping to drive awareness and adoption of their agricultural solutions in key rural markets.',
    channels: ['Radio Advertising', 'Consultancy'],
    region: '40+ Agricultural Counties, Kenya',
    imageUrl:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=85',
    imageAlt: 'Sunlit agricultural fields across rural Kenya',
  },
  {
    id: 'capwell-industries',
    client: 'Capwell Industries',
    disciplines: 'Roadshows · TV · Radio · Media Strategy',
    summary:
      'Capwell Industries tapped into our full-spectrum services—from strategic design and roadshows to in-store activations and market research—to help reposition their brand, elevate product visibility, and drive strong consumer recall in retail-heavy markets.',
    channels: ['Out of Home & On Ground', 'TV Advertising', 'Radio Advertising'],
    region: 'Retail-Heavy Urban & Regional Markets',
    imageUrl:
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Golden grain harvest representing food manufacturing scale',
  },
  {
    id: 'kenya-homes-expo',
    client: 'Kenya Homes Expo',
    disciplines: 'Billboards · Branding · TV · Media Buying',
    summary:
      "To boost attendance and brand engagement for Kenya's premier property showcase, we developed a multi-layered media strategy. This included billboards, on-ground activations, and media buying across digital and radio platforms.",
    channels: ['Out of Home & On Ground', 'Branding', 'TV Advertising'],
    region: 'Nairobi Metropolitan',
    imageUrl:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Contemporary architectural residence exterior',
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
    previewImage:
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80',
    previewAlt: 'Broadcast television production studio',
  },
  {
    id: 'radio',
    number: '02',
    title: 'Radio Advertising',
    description:
      'We plan and execute targeted radio campaigns across channels—backed by data, strong media relationships, and performance tracking. Expect smart strategy, efficient buying, and transparent billing.',
    channelName: 'Radio Advertising',
    previewImage:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    previewAlt: 'Nationwide Kenyan radio audience reach',
  },
  {
    id: 'digital',
    number: '03',
    title: 'Digital Marketing',
    description:
      'We blend social media, SEM, and display ads with creative content and analytics. From strategy to conversion, we drive results across the digital ecosystem—measuring everything that matters.',
    channelName: 'Digital Marketing',
    previewImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    previewAlt: 'Digital campaign performance analytics',
  },
  {
    id: 'ooh',
    number: '04',
    title: 'Out of Home & On Ground',
    description:
      "Whether it's billboards, roadshows, or branded experiences, we bring outdoor campaigns to life. We combine creative execution with smart location strategy and post-campaign impact tracking.",
    channelName: 'Out of Home & On Ground',
    previewImage:
      'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80',
    previewAlt: 'Illuminated metropolitan corridors and outdoor media',
  },
  {
    id: 'branding',
    number: '05',
    title: 'Branding',
    description:
      'We develop brands through compelling visuals, immersive events, and consistent touchpoints. From collateral design to on-ground experiences—we make your brand unforgettable.',
    channelName: 'Branding',
    previewImage:
      'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80',
    previewAlt: 'Editorial brand identity and visual systems',
  },
  {
    id: 'consultancy',
    number: '06',
    title: 'Consultancy',
    description:
      'We partner with brands to align goals with execution—from market entry strategies to capacity building and digital transformation. Our insights turn ambition into action.',
    channelName: 'Consultancy',
    previewImage:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
    previewAlt: 'Executive brand and market entry consultancy',
  },
];

export const CAPABILITY_COLUMNS: CapabilityColumn[] = [
  {
    title: 'Experiential',
    items: [
      'Events Planning & Execution',
      'Roadshows',
      'On Ground Activation',
      'Billboards',
      'Branding',
    ],
  },
  {
    title: 'Strategy',
    items: [
      'Media & Communication Strategy',
      'Briefs (analysis/synchronizing)',
      'Strategy formulation',
      'Rationales',
      'Go to Market',
    ],
  },
  {
    title: 'Post Campaign Analysis',
    items: [
      'Campaign measurement (ROI)',
      'Post Campaign Analytics',
      'Monitoring',
    ],
  },
  {
    title: 'Production',
    items: ['Photography & Videography', 'Livestreams'],
  },
  {
    title: 'Design',
    items: ['UI/UX', 'Mock-ups & Renders', 'Branding Collateral'],
  },
  {
    title: 'Technology Support',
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
