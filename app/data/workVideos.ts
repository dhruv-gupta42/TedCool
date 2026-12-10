export interface WorkVideoItem {
  id: string;
  number: string;
  tag: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  videoUrl?: string;
  posterImage?: string;
  objectPosition?: string;
  isVertical?: boolean;
  youtubeUrl?: string;
}

export function getYouTubeId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export const HERO_VIDEO = {
  src: '/videos/projects/purva-mantri-concert.mp4',
  poster: '/images/projects/purva-mantri-concert.jpg',
} as const;

export const FEATURED_ITEMS: Record<string, WorkVideoItem> = {
  limelight: {
    id: 'limelight',
    number: '08',
    tag: 'FILM',
    title: 'Mangalsutra — Limelight',
    client: 'Limelight Lab Grown Diamonds',
    category: 'Video Production',
    summary:
      'Cinema-grade 4K brand film spotlighting modern heirloom craftsmanship and intimate storytelling.',
    videoUrl: '/videos/projects/mangalsutra-limelight.mp4',
    posterImage: '/images/projects/mangalsutra-limelight.jpg',
  },
  concert: {
    id: 'concert',
    number: '04',
    tag: 'EVENT',
    title: 'Purva Mantri — Live In Concert',
    client: 'Purva Mantri',
    category: 'Event Coverage',
    summary:
      'Multi-camera live stage production capturing electrifying performance, crowd energy and lighting.',
    videoUrl: '/videos/projects/purva-mantri-concert.mp4',
    posterImage: '/images/projects/purva-mantri-concert.jpg',
  },
  matchday: {
    id: 'matchday',
    number: '03',
    tag: 'SPORTS',
    title: 'Match Day 3 — World Pickleball League',
    client: 'Mumbai Pickle Power',
    category: 'Sports & Reels',
    summary:
      'Fast-turnaround courtside vertical reel capturing peak match-day intensity for social feeds.',
    videoUrl: '/videos/projects/match-day-3.mp4',
    posterImage: '/images/projects/match-day-3.jpg',
    objectPosition: '50% 18%',
    isVertical: true,
  },
  citroen: {
    id: 'citroen',
    number: '02',
    tag: 'AUTO',
    title: 'Citroën — Gudi Padwa Edition Drive',
    client: 'Citroën India',
    category: 'Brand Campaign',
    summary:
      'Festive automotive showcase uniting regional cultural celebration with sleek convoy cinematography.',
    videoUrl: '/videos/projects/citroen-gudipadva.mp4',
    posterImage: '/images/projects/citroen-gudipadva.jpg',
  },
  vaderAditya: {
    id: 'vader-pro-aditya',
    number: '05',
    tag: 'COMMERCIAL',
    title: 'Vader Pro — Built For The Grind',
    client: 'Vader Pro',
    category: 'Commercial Reel',
    summary:
      '4K vertical athletic footwear campaign shot in moody high-contrast studio light.',
    videoUrl: '/videos/projects/vader-pro-aditya.mp4',
    posterImage: '/images/projects/vader-pro-aditya.jpg',
    objectPosition: '50% 15%',
    isVertical: true,
  },
  viaaShowroom: {
    id: 'viaa-showroom',
    number: '06',
    tag: 'INTERIORS',
    title: 'Viaa — Architectural Lighting & Decor',
    client: 'Viaa',
    category: 'Brand Film',
    summary:
      'Steadycam showroom walkthrough highlighting bespoke chandeliers, sculptural decor and warm spatial design.',
    videoUrl: '/videos/projects/viaa-showroom.mp4',
    posterImage: '/images/projects/viaa-showroom.jpg',
  },
  arham: {
    id: 'arham',
    number: '07',
    tag: 'DOCUMENTARY',
    title: 'Arham Always Care — Parasdham',
    client: 'Parasdham',
    category: 'Brand Campaign',
    summary:
      'Aerial architectural unveiling and purpose-driven documentary storytelling produced end to end.',
    videoUrl: '/videos/projects/arham-always-care.mp4',
    posterImage: '/images/projects/arham-always-care.jpg',
  },
  reserve: {
    id: 'reserve-onchain-campaign',
    number: '01',
    tag: 'DIGITAL',
    title: 'Reserve — Onchain Nessa Campaign',
    client: 'Reserve Protocol',
    category: 'Campaign Film',
    summary:
      'Narrative-led brand sketch engineered for social distribution and high audience retention.',
    videoUrl: '/videos/projects/reserve-onchain-campaign.mp4',
    posterImage: '/images/projects/reserve-onchain-campaign.jpg',
    objectPosition: '50% 25%',
  },
  multipolitan: {
    id: 'multipolitan-mixer',
    number: '09',
    tag: 'AFTERMOVIE',
    title: 'Multipolitan — Executive Mixer',
    client: 'Multipolitan',
    category: 'Event Film',
    summary:
      'Candid evening coverage capturing founders, conversations and hospitality atmosphere.',
    videoUrl: '/videos/projects/multipolitan-mixer.mp4',
    posterImage: '/images/projects/multipolitan-mixer.jpg',
    objectPosition: '50% 25%',
  },
  jarFeature: {
    id: 'jar-gujarat-story',
    number: '10',
    tag: 'FEATURE',
    title: 'Jar — Market Deep Dive Documentary',
    client: 'Jar',
    category: 'Long-Form Production',
    summary:
      'Full-length analytical storytelling combining studio presenter framing with dynamic motion graphics.',
    videoUrl: '/videos/projects/jar-gujarat-story.mp4',
    posterImage: '/images/projects/jar-gujarat-story.jpg',
    objectPosition: '50% 20%',
  },
  youtubeFeature: {
    id: 'youtubeFeature',
    number: '11',
    tag: 'YOUTUBE',
    title: 'Citroën Owned the Vibe at Sula Fest 2026',
    client: 'Citroën India',
    category: 'YouTube Feature',
    summary:
      'Festival brand film capturing Citroën India taking center stage at Sula Fest 2026 — watch live on page or launch directly on YouTube.',
    youtubeUrl: 'https://youtu.be/RaFBQp3McyU?si=4IS6U0cVsp86erc4',
  },
};

export const LATEST_REELS: WorkVideoItem[] = [
  {
    id: 'ultrafitness-first-day',
    number: 'R01',
    tag: 'FITNESS',
    title: 'First Day At The Gym — Ultra Fitness',
    client: 'Ultra Fitness',
    category: 'Social Storytelling',
    summary:
      'Relatable day-one member story turning organic fitness reels into consistent gym inquiries.',
    videoUrl: '/videos/projects/ultrafitness-first-day.mp4',
    posterImage: '/images/projects/ultrafitness-first-day.jpg',
    objectPosition: '50% 15%',
    isVertical: true,
  },
  {
    id: 'bigflex-eaa',
    number: 'R02',
    tag: 'CAMPAIGN',
    title: 'Essential Aminos (EAA) Commercial',
    client: 'BigFlex',
    category: 'Product Commercial',
    summary:
      'High-pace vertical commercial built to stop the scroll and showcase BigFlex Essential Aminos.',
    videoUrl: '/videos/projects/bigflex-eaa.mp4',
    posterImage: '/images/projects/bigflex-eaa.jpg',
    isVertical: true,
  },
  {
    id: 'vader-pro-craft',
    number: 'R03',
    tag: 'FOOTWEAR',
    title: 'Engineered Footwork — Vader Pro',
    client: 'Vader Pro',
    category: 'Brand Reel',
    summary:
      'Tactile detail cinematography pairing warm studio rim light with sharp kinetic edits.',
    videoUrl: '/videos/projects/vader-pro-craft.mp4',
    posterImage: '/images/projects/vader-pro-craft.jpg',
    isVertical: true,
  },
  {
    id: 'purva-mantri-stage-reel',
    number: 'R04',
    tag: 'MUSIC',
    title: 'Live Tour Vertical Cut',
    client: 'Purva Mantri',
    category: 'Event Reel',
    summary:
      'Front-row vertical concert highlight cut for rapid social turnaround while the show trends.',
    videoUrl: '/videos/projects/purva-mantri-stage-reel.mp4',
    posterImage: '/images/projects/purva-mantri-stage-reel.jpg',
    objectPosition: '50% 20%',
    isVertical: true,
  },
  {
    id: 'wpbl-day-2',
    number: 'R05',
    tag: 'SPORTS',
    title: 'Day 2 Highlights — World Pickleball League',
    client: 'Mumbai Pickle Power',
    category: 'Sports & Reels',
    summary:
      'On-court rally speed and Sidelines reactions delivered straight from tournament floor.',
    videoUrl: '/videos/projects/wpbl-day-2.mp4',
    posterImage: '/images/projects/wpbl-day-2.jpg',
    objectPosition: '50% 22%',
    isVertical: true,
  },
  {
    id: 'vader-pro-built-for-pressure',
    number: 'R06',
    tag: 'PRODUCT',
    title: 'Built For Pressure — Studio Spin',
    client: 'Vader Pro',
    category: 'Performance Ad',
    summary:
      'Precision studio product reel engineered for conversion across Paid Social & Meta Reels.',
    videoUrl: '/videos/projects/vader-pro-built-for-pressure.mp4',
    posterImage: '/images/projects/vader-pro-built-for-pressure.jpg',
    isVertical: true,
  },
  {
    id: 'steadfast-pro-show',
    number: 'R07',
    tag: 'EVENT',
    title: 'Pro Show Stage Recap',
    client: 'Steadfast Nutrition',
    category: 'Creator & Event',
    summary:
      'Championship stage coverage and creator collaboration captured across peak crowd moments.',
    videoUrl: '/videos/projects/steadfast-pro-show.mp4',
    posterImage: '/images/projects/steadfast-pro-show.jpg',
    objectPosition: '50% 18%',
    isVertical: true,
  },
  {
    id: 'ishmeet-singh-scent',
    number: 'R08',
    tag: 'CREATOR',
    title: 'Ishmeet Singh × Signature Scent',
    client: 'Ishmeet Singh',
    category: 'Creator Collaboration',
    summary:
      'Lifestyle creator reel blending natural lighting, product ritual and crisp audio pacing.',
    videoUrl: '/videos/projects/ishmeet-singh-scent.mp4',
    posterImage: '/images/projects/ishmeet-singh-scent.jpg',
    objectPosition: '50% 18%',
    isVertical: true,
  },
  {
    id: 'push-india-track',
    number: 'R09',
    tag: 'TALENT',
    title: 'Trackside Feature — Push India Road',
    client: 'Push India Road',
    category: 'Talent Spotlight',
    summary:
      'Outdoors athletic feature spotlighting community movement and real-world training energy.',
    videoUrl: '/videos/projects/push-india-track.mp4',
    posterImage: '/images/projects/push-india-track.jpg',
    objectPosition: '50% 15%',
    isVertical: true,
  },
  {
    id: 'bigflex-preworkout',
    number: 'R10',
    tag: 'ADS',
    title: 'Pre-Workout Turf Campaign',
    client: 'BigFlex',
    category: 'Performance Ad',
    summary:
      'High-impact outdoor supplement reel built for thumb-stopping acquisition campaigns.',
    videoUrl: '/videos/projects/bigflex-preworkout.mp4',
    posterImage: '/images/projects/bigflex-preworkout.jpg',
    isVertical: true,
  },
  {
    id: 'greek-god-parfum',
    number: 'R11',
    tag: 'LUXURY',
    title: 'Greek God — Extrait De Parfum',
    client: 'Greek God',
    category: 'Brand Visuals',
    summary:
      'Atmospheric fragrance reveal balancing mist, cold blue highlights and bottle typography.',
    videoUrl: '/videos/projects/greek-god-parfum.mp4',
    posterImage: '/images/projects/greek-god-parfum.jpg',
    isVertical: true,
  },
  {
    id: 'wood-of-calm-parfum',
    number: 'R12',
    tag: 'BOTANICAL',
    title: 'Wood Of Calm — Extrait Visuals',
    client: 'Wood of Calm',
    category: 'Product Aesthetic',
    summary:
      'Golden-hour botanical frame crafted for serene luxury fragrance storytelling.',
    videoUrl: '/videos/projects/wood-of-calm-parfum.mp4',
    posterImage: '/images/projects/wood-of-calm-parfum.jpg',
    isVertical: true,
  },
];

// 8 curated strictly-vertical videos for the landing page "Selected Work" Shorts carousel
export const SELECTED_WORK_SHORTS: WorkVideoItem[] = [
  LATEST_REELS[7], // ishmeet-singh-scent (C9146)
  FEATURED_ITEMS.matchday,
  LATEST_REELS[0], // ultrafitness-first-day
  LATEST_REELS[1], // bigflex-eaa
  LATEST_REELS[3], // purva-mantri-stage-reel
  LATEST_REELS[5], // vader-pro-built-for-pressure
  LATEST_REELS[6], // steadfast-pro-show
  LATEST_REELS[10], // greek-god-parfum
];

const FEATURED_LIST: WorkVideoItem[] = [
  FEATURED_ITEMS.reserve,
  FEATURED_ITEMS.citroen,
  FEATURED_ITEMS.matchday,
  FEATURED_ITEMS.concert,
  FEATURED_ITEMS.vaderAditya,
  FEATURED_ITEMS.viaaShowroom,
  FEATURED_ITEMS.arham,
  FEATURED_ITEMS.limelight,
  FEATURED_ITEMS.multipolitan,
  FEATURED_ITEMS.jarFeature,
  FEATURED_ITEMS.youtubeFeature,
];

export const ALL_PLAYABLE_WORK_VIDEOS: WorkVideoItem[] = [...FEATURED_LIST, ...LATEST_REELS].filter(
  (item) => Boolean(item.videoUrl || getYouTubeId(item.youtubeUrl))
);

export function findWorkVideoById(id: string | null): WorkVideoItem | null {
  if (!id) return null;
  return ALL_PLAYABLE_WORK_VIDEOS.find((item) => item.id === id) ?? null;
}
