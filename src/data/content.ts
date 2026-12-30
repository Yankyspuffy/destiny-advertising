export type WorkFilter =
  | 'All'
  | 'TV & Radio'
  | 'Out of Home'
  | 'Branding & Events'
  | 'Digital & Strategy';

export interface StoryChapter {
  id: 'brief' | 'design' | 'channels' | 'execution';
  number: string;
  label: string;
  title: string;
  body: string;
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
  logoUrl?: string;
  cropRoundedEdges?: boolean;
}

export interface PartnerLogo {
  id: string;
  name: string;
  src: string;
}

export interface ServicePillar {
  id: string;
  number: string;
  title: string;
  description: string;
  channelName: string;
  imageUrl: string;
  imageAlt: string;
  cropRoundedEdges?: boolean;
}

export interface CompetencyGroup {
  id: string;
  title: string;
  items: string[];
}

export interface InsightArticle {
  id: string;
  title: string;
  date: string;
  author: string;
  category: string;
  excerpt: string;
  paragraphs: string[];
}

export const AGENCY_COPY = {
  headlineLines: ['Make your', 'advertising', 'move with us.'],
  subheadline:
    'We help businesses to co-create memorable experiences that scale their solutions to a wider audience.',
  manifesto:
    'We deliver bold brand experiences across Africa because businesses thrive when people relate.',
  bio: "We are a boutique agency with a dedicated team and years of experience. Our focus is making sure that our clients' brands reach their target consumer effectively and creatively whilst ensuring that our clients always make the most beneficial marketing and advertising decisions within their budget.",
  ethos: 'Solving Problems Through Insight & Creativity',
  executionStatement:
    'Ideas are only as good as the execution. We plan, develop, polish, and deliver a quality product that captures attention and provokes an action that can be measured in gasps, shares, and most importantly, results.',
  cultureQuote:
    'We work to inspire them and produce work that is bold, memorable and relevant. Work that elevates the brand experience and gets our clients talked about.',
  contact: {
    phoneDisplay: '+254 700 029 360',
    phoneHref: 'tel:+254700029360',
    email: 'info@destinyadvertising.org',
    address: 'Zarafa Towers, 3rd Floor, Kilimani, Nairobi.',
    whatsappBase: 'https://wa.me/254700029360',
    xUrl: 'https://x.com',
  },
};

export const HERO_TRIPTYCH = [
  {
    id: 'capwell',
    client: 'Capwell Industries',
    caption: 'Retail roadshow & Capwell Duka activation',
    imageUrl: '/work/capwell-duka.webp',
    imageAlt: 'Capwell Duka retail activation booth and branded yellow tuk-tuk in Kenya',
    cropRoundedEdges: true,
  },
  {
    id: 'homes-expo',
    client: 'Kenya Homes Expo',
    caption: 'Outdoor banner & KICC exhibition branding',
    imageUrl: '/work/kenya-homes-expo.webp',
    imageAlt: 'Kenya Homes Expo banner and branded entrance at KICC Nairobi',
    cropRoundedEdges: true,
  },
  {
    id: 'eabl',
    client: 'EABL',
    caption: 'National TV, radio & Tusker brand visibility',
    imageUrl: '/work/eabl-tusker.webp',
    imageAlt: 'Cold Tusker Lager bottles and poured glass at a bar in Rongai, Nairobi',
    cropRoundedEdges: false,
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'brief',
    number: '01',
    label: 'Brief',
    title: 'Start with the real objective.',
    body: 'So you have it together, you know the numbers and impact you are looking for. Sit with us, talk, tell us in your language what you want to accomplish.',
  },
  {
    id: 'design',
    number: '02',
    label: 'Design',
    title: 'Shape a story people remember.',
    body: 'We love thinking. Our team is passionate to creatively design your strategies through powerful story-telling by brainstorming and consistent consultation.',
  },
  {
    id: 'channels',
    number: '03',
    label: 'Channels & Reach',
    title: 'Place it where Kenya listens.',
    body: 'We collaborate with our partners to design world-class advertising campaigns, and source for the right channels that give you an advertising push.',
  },
  {
    id: 'execution',
    number: '04',
    label: 'Execution & Results',
    title: 'Deliver gasps, shares, and results.',
    body: "Happy? Now let's hit the road running! Nothing is done until you are contented. We are confident that what is at this point is ready to go out.",
  },
];

export const WORK_FILTERS: WorkFilter[] = [
  'All',
  'TV & Radio',
  'Out of Home',
  'Branding & Events',
  'Digital & Strategy',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'capwell-industries',
    client: 'Capwell Industries',
    disciplines: 'Roadshows · TV · Radio · Media Strategy',
    filterTags: ['Out of Home', 'TV & Radio', 'Digital & Strategy'],
    summary:
      'Capwell Industries tapped into our full-spectrum services—from strategic design and roadshows to in-store activations and market research—to help reposition their brand, elevate product visibility, and drive strong consumer recall in retail-heavy markets.',
    channels: ['Roadshows', 'TV Advertising', 'Radio Advertising', 'Media Strategy'],
    region: 'Retail-Heavy Markets, Kenya',
    imageUrl: '/work/capwell-duka.webp',
    imageAlt: 'Capwell Duka exhibition booth with branded tuk-tuk and stacked product displays',
    logoUrl: '/partners/capwell.webp',
    cropRoundedEdges: true,
  },
  {
    id: 'kenya-homes-expo',
    client: 'Kenya Homes Expo',
    disciplines: 'Billboards · Branding · TV · Media Buying',
    filterTags: ['Out of Home', 'Branding & Events', 'TV & Radio'],
    summary:
      "To boost attendance and brand engagement for Kenya's premier property showcase, we developed a multi-layered media strategy. This included billboards, on-ground activations, and media buying across digital and radio platforms.",
    channels: ['Billboards', 'Branding', 'TV Advertising', 'Media Buying'],
    region: 'Nairobi, Kenya',
    imageUrl: '/work/kenya-homes-expo.webp',
    imageAlt: 'Kenya Homes Expo outdoor orange banner and branded entrance tent in Nairobi',
    logoUrl: '/partners/homes-expo.webp',
    cropRoundedEdges: true,
  },
  {
    id: 'sun-king',
    client: 'Sun King',
    disciplines: 'Energy · Branding · Design',
    filterTags: ['Out of Home', 'Branding & Events'],
    summary:
      'We helped Sun King amplify their solar energy brand life through strategic outdoor placements and channel activations. The goal was to drive rural awareness and product recall by leveraging physical touchpoints, including roadshows and billboard campaigns.',
    channels: ['Energy', 'Branding', 'Design', 'Out of Home & On Ground'],
    region: 'Rural & Regional Markets, Kenya',
    imageUrl: '/work/sun-king.webp',
    imageAlt: 'Sun King yellow solar home lighting unit and lamp',
    logoUrl: '/partners/sun-king.webp',
  },
  {
    id: 'eabl',
    client: 'EABL',
    disciplines: 'Radio · TV · Media Buying',
    filterTags: ['TV & Radio', 'Branding & Events'],
    summary:
      'We ran multiple campaigns, leveraging paid media investment and channels to drive national visibility for EABL. The focus was on cross-platform consistency, blending product messaging and creative to reach retail buyers and consumers.',
    channels: ['Radio Advertising', 'TV Advertising', 'Media Buying'],
    region: 'Nationwide, Kenya',
    imageUrl: '/work/eabl-tusker.webp',
    imageAlt: 'Cold Tusker Lager bottles and poured glass at a bar in Rongai, Nairobi',
    logoUrl: '/partners/eabl.webp',
  },
  {
    id: 'apollo-agriculture',
    client: 'Apollo Agriculture',
    disciplines: 'Agriculture · Radio · Media Buying',
    filterTags: ['TV & Radio', 'Digital & Strategy'],
    summary:
      'We supported Apollo Agriculture in reaching smallholder farmers through targeted radio campaigns. Our cross-channel media buying strategy ensured optimal airtime placement and maximum reach, helping to drive awareness and adoption of their agricultural solutions in key rural markets.',
    channels: ['Agriculture', 'Radio Advertising', 'Media Buying'],
    region: 'Key Rural Markets, Kenya',
    imageUrl: '/work/apollo-farmers.webp',
    imageAlt: 'Kenyan women smallholder farmers tending maize crops in a rural shamba',
    logoUrl: '/partners/apollo.webp',
  },
  {
    id: 'basf',
    client: 'BASF',
    disciplines: 'TV · Media Buying · Digital · Awareness',
    filterTags: ['TV & Radio', 'Digital & Strategy'],
    summary:
      'We supported BASF in driving market education and brand awareness through media activation and digital visibility campaigns. This included media buying across multiple outlets and engagement through social media awareness, driving brand perception and engagement.',
    channels: ['TV Advertising', 'Media Buying', 'Digital Marketing', 'Awareness'],
    region: 'Kenya',
    imageUrl: '/work/basf-field.webp',
    imageAlt: 'Kenyan farmer applying crop protection in a green maize field',
    logoUrl: '/partners/basf.webp',
  },
];

export const CLIENT_LOGOS: PartnerLogo[] = [
  { id: 'eabl', name: 'EABL', src: '/partners/eabl.webp' },
  { id: 'sun-king', name: 'Sun King', src: '/partners/sun-king.webp' },
  { id: 'apollo', name: 'Apollo Agriculture', src: '/partners/apollo.webp' },
  { id: 'homes-expo', name: 'Kenya Homes Expo', src: '/partners/homes-expo.webp' },
  { id: 'basf', name: 'BASF', src: '/partners/basf.webp' },
  { id: 'capwell', name: 'Capwell Industries', src: '/partners/capwell.webp' },
  { id: 'sun-culture', name: 'SunCulture', src: '/partners/sun-culture.webp' },
  { id: 'homelink-mabati', name: 'Homelink Mabati', src: '/partners/homelink-mabati.webp' },
  { id: 'mawega-properties', name: 'Mawega Properties', src: '/partners/mawega-properties.webp' },
  { id: 'giant-millers', name: 'Giant Millers Ltd', src: '/partners/giant-millers.webp' },
  { id: 'fam-limited', name: 'FAM Limited', src: '/partners/fam-limited.webp' },
  { id: 'farm-fix', name: 'Farm Fix', src: '/partners/farm-fix.webp' },
  { id: 'span-institute', name: 'Span Institute', src: '/partners/span-institute.webp' },
  { id: 'thika-institute', name: 'Thika Institute', src: '/partners/thika-institute.webp' },
];

export const MEDIA_PARTNER_LOGOS: PartnerLogo[] = [
  { id: 'citizen', name: 'Citizen TV', src: '/partners/citizen.webp' },
  { id: 'ntv', name: 'NTV', src: '/partners/ntv.webp' },
  { id: 'ktn', name: 'KTN', src: '/partners/ktn.webp' },
  { id: 'k24', name: 'K24', src: '/partners/k24.webp' },
  { id: 'tv47', name: 'TV47', src: '/partners/tv47.webp' },
  { id: 'kass-tv', name: 'Kass TV', src: '/partners/kass-tv.webp' },
  { id: 'west-tv', name: 'West TV', src: '/partners/west-tv.webp' },
  { id: 'radio47', name: 'Radio 47', src: '/partners/radio47.webp' },
  { id: 'inoro-fm', name: 'Inooro FM', src: '/partners/inoro-fm.webp' },
  { id: 'kameme', name: 'Kameme FM', src: '/partners/kameme.webp' },
  { id: 'ramogi-fm', name: 'Ramogi FM', src: '/partners/ramogi-fm.webp' },
  { id: 'chamgei-fm', name: 'Chamgei FM', src: '/partners/chamgei-fm.webp' },
  { id: 'kass-fm', name: 'Kass FM', src: '/partners/kass-fm.webp' },
  { id: 'bahari-fm', name: 'Bahari FM', src: '/partners/bahari-fm.webp' },
  { id: 'pwani-fm', name: 'Pwani FM', src: '/partners/pwani-fm.webp' },
  { id: 'namlolwe', name: 'Namlolwe FM', src: '/partners/namlolwe.webp' },
  { id: 'west-fm', name: 'West FM', src: '/partners/west-fm.webp' },
];

export const STORY_BROADCAST_NODES = [
  'Citizen TV',
  'NTV',
  'KTN',
  'Radio 47',
  'Inooro FM',
  'Kameme FM',
  'Ramogi FM',
  'Kass FM',
  'Billboards',
  'Roadshows',
  'Digital',
  'Activations',
];

export const SERVICES: ServicePillar[] = [
  {
    id: 'tv',
    number: '01',
    title: 'TV Advertising',
    description:
      'From media planning and buying to ROI analysis, we manage end-to-end TV campaigns. Our strength lies in strategic implementation, optimized placement, and delivering value through negotiation and measurement.',
    channelName: 'TV Advertising',
    imageUrl: '/services/tv-broadcast.webp',
    imageAlt: 'Nairobi skyline and KICC at sunset representing national broadcast reach',
  },
  {
    id: 'radio',
    number: '02',
    title: 'Radio Advertising',
    description:
      'We plan and execute targeted radio campaigns across channels—backed by data, strong media relationships, and performance tracking. Expect smart strategy, efficient buying, and transparent billing.',
    channelName: 'Radio Advertising',
    imageUrl: '/services/radio-studio.webp',
    imageAlt: 'Radio presenter speaking into a studio microphone with headphones',
    cropRoundedEdges: true,
  },
  {
    id: 'digital',
    number: '03',
    title: 'Digital Marketing',
    description:
      'We blend social media, SEM, and display ads with creative content and analytics. From strategy to conversion, we drive results across the digital ecosystem—measuring everything that matters.',
    channelName: 'Digital Marketing',
    imageUrl: '/services/digital-marketing.webp',
    imageAlt: 'Digital strategist planning campaign performance at a laptop desk',
  },
  {
    id: 'ooh',
    number: '04',
    title: 'Out of Home & On Ground',
    description:
      "Whether it's billboards, roadshows, or branded experiences, we bring outdoor campaigns to life. We combine creative execution with smart location strategy and post-campaign impact tracking.",
    channelName: 'Out of Home & On Ground',
    imageUrl: '/services/ooh-nairobi.webp',
    imageAlt: 'Wide view of Nairobi CBD skyline and highway corridors for outdoor visibility',
  },
  {
    id: 'branding',
    number: '05',
    title: 'Branding',
    description:
      'We develop brands through compelling visuals, immersive events, and consistent touchpoints. From collateral design to on-ground experiences—we make your brand unforgettable.',
    channelName: 'Branding',
    imageUrl: '/services/branding-studio.webp',
    imageAlt: 'Graphic designer reviewing printed brand identity collateral in a design studio',
  },
  {
    id: 'consultancy',
    number: '06',
    title: 'Consultancy',
    description:
      'We partner with brands to align goals with execution—from market entry strategies to capacity building and digital transformation. Our insights turn ambition into action.',
    channelName: 'Consultancy',
    imageUrl: '/services/consultancy.webp',
    imageAlt: 'Kenyan farmer inspecting maize crop illustrating grounded market insight',
  },
];

export const CORE_COMPETENCIES: CompetencyGroup[] = [
  {
    id: 'experiential',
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
    id: 'media-buying',
    title: 'Media Buying & Investment',
    items: [
      'Campaign implementation',
      'Cross channel planning',
      'Cross channel buying & negotiations',
      'Value addition',
      'Reconciliation',
      'Billing',
    ],
  },
  {
    id: 'strategy',
    title: 'Strategy',
    items: [
      'Media & Communication Strategy',
      'Briefs – analysis / synchronizing',
      'Strategy formulation',
      'Rationales',
      'Go to Market',
    ],
  },
  {
    id: 'post-campaign',
    title: 'Post Campaign Analysis',
    items: ['Campaign measurement (ROI)', 'Post Campaign Analytics', 'Monitoring'],
  },
  {
    id: 'production',
    title: 'Production',
    items: ['Photography & Videography', 'Livestreams'],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    items: ['Social Media Management', 'Digital platforms Advertising', 'Sales'],
  },
  {
    id: 'design',
    title: 'Design',
    items: ['UI/UX', 'Mock-ups & Renders', 'Branding Collateral'],
  },
  {
    id: 'capacity-building',
    title: 'Capacity Building',
    items: ['Consultancy', 'Sales', 'Conversions'],
  },
  {
    id: 'technology-support',
    title: 'Technology Support',
    items: ['Search Engine Marketing', 'Search Engine Optimisation', 'Website Tracking'],
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'rethink-ooh-strategy',
    title: 'Why you need to rethink your out of home advertising strategy?',
    date: '23 June 2025',
    author: 'Annette Obeoh',
    category: 'Out of Home',
    excerpt:
      'In a world of digital saturation, smart OOH advertising can cut through the noise. But your strategy needs to adapt.',
    paragraphs: [
      'In a world of digital saturation, smart OOH advertising can cut through the noise. But your strategy needs to adapt to new behaviors, technologies, and expectations to truly stand out and drive impact. Today’s consumers are constantly on the move, split between screens, and flooded with messaging.',
      'Out of Home advertising is no longer limited to static billboards or bus stop posters. The rise of digital out of home (DOOH), programmatic placements, and interactive formats has transformed OOH into a dynamic, data-driven channel that delivers targeted, time-sensitive, and location-specific messages.',
      'Traditional OOH still plays a vital role in brand visibility, but relying solely on it without integrating digital and behavioral insights lacks targeting, measurability, and engagement. Modern OOH is about contextual intelligence—not just where you show up, but when and why.',
      'Digital Out of Home (DOOH) allows advertisers to update creative in real time, run A/B tests across regions, adapt messages based on time of day, weather, or location demographics, and measure audience impressions through mobile data and geofencing.',
      'OOH performs best when it is part of an integrated marketing ecosystem. Using QR codes or NFC for immediate engagement, driving viewers to a mobile experience or landing page, and retargeting exposed audiences blurs the line between offline recall and online conversion.',
    ],
  },
  {
    id: 'realistic-marketing-goals',
    title: 'Why Does It Matter to be realistic with your marketing goals?',
    date: '15 Nov 2024',
    author: 'Erastus Karanja',
    category: 'Strategy',
    excerpt:
      'Setting realistic goals isn’t about playing small—it’s about setting the foundation to scale smart.',
    paragraphs: [
      'Setting realistic goals isn’t about playing small—it’s about setting the foundation to scale smart. When you’re honest about where you are and what resources you have, you position your business to grow with clarity, agility, and purpose.',
      'One of the most common traps in marketing strategy is setting goals that are driven by ambition but disconnected from reality. Goals that are not backed by data, experience, or available resources often lead to underperformance, wasted budget, and demoralized teams—and erode brand credibility.',
      'Being realistic means being grounded: rooted in data (past performance, current trends, competitor benchmarks), aligned with budget and resources, and time-sensitive and measurable using SMART principles.',
      'Every successful marketing campaign is built on momentum. Think of it like setting the right pace in a marathon: you’re more likely to cross the finish line strong rather than burning out halfway through from chasing an unsustainable sprint.',
      'For agencies, realism is a cornerstone of client trust. Being candid about what is achievable—whether ad spend, audience reach, or conversion targets—shows clients you are delivering a strategic plan tailored to what is actually possible, laying down a structured path for sustainable growth.',
    ],
  },
  {
    id: 'successful-advertising-campaign',
    title: 'What Makes an Advertising Campaign Successful?',
    date: '23 Nov 2023',
    author: 'Zack Oluoch',
    category: 'Campaign Craft',
    excerpt:
      'A successful advertising campaign isn’t just about flashy graphics or catchy slogans—it’s about clear strategy and measurable results.',
    paragraphs: [
      'A successful advertising campaign isn’t just about flashy graphics or catchy slogans—it’s about clear strategy, measurable goals, and connecting with the right audience at the right time.',
      'Defined Objectives: Whether it’s brand awareness, lead generation, or conversions, success starts with knowing exactly what you are trying to achieve.',
      'Audience Insight: Successful campaigns are rooted in deep understanding—who your audience is, what they care about, and how they consume media every day.',
      'Creative with Purpose: Creativity is essential, but it has to be intentional. Great creative does not just look good—it provokes action.',
      'Channel Mix: Knowing where to show up is just as important as how. The most effective campaigns are omni-channel, strategically planned around consumer behaviour—blending strategy, creativity, and performance.',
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
