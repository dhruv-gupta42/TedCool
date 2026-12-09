export interface ServiceVisual {
  src: string;
  alt: string;
  label: string;
  objectPosition?: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  capabilities: string[];
  bullets: string[];
  trustLine?: string;
  brands: string[];
  visuals: ServiceVisual[];
  metric: string;
  metricLabel: string;
}

export const services: Service[] = [
  {
    id: 'social-media-marketing',
    number: '01',
    title: 'Social Media Marketing',
    description:
      'We turn your social media into a growth engine. Scroll-stopping content, a community that actually shows up, and followers who become paying customers. All of it runs across Instagram, YouTube and TikTok, and we handle it end to end.',
    capabilities: ['Content Strategy', 'Reels & Short-Form', 'Community Management', 'Monthly Reports'],
    bullets: [
      'Content built around your brand. Strategy shaped by your goals and the audience you want to win.',
      'Reels that get watched. Short-form videos made to stop the scroll and get shared.',
      "Always-on community management. We reply, engage and ride trends while they're hot, so your page never goes quiet.",
      'Results you can see. Clear monthly reports that tie your growth to real business numbers.',
    ],
    trustLine: 'Trusted by 150+ brands, from local gyms to HYROX.',
    brands: ['HYROX', 'SPOTIFY', 'NETFLIX', 'ONEPLUS', 'ZOMATO', 'SWIGGY', 'BOAT', 'PUMA', 'AMAZON'],
    visuals: [
      {
        src: '/images/showcase/vader-duffel-portrait.jpg',
        alt: 'Vader Pro studio social campaign portrait',
        label: 'Brand Identity',
        objectPosition: '50% 18%',
      },
      {
        src: '/images/showcase/promo-video-production.jpg',
        alt: 'Tedcool Media camera viewfinder production visual',
        label: 'Social Creative',
        objectPosition: '50% 45%',
      },
    ],
    metric: '150+',
    metricLabel: 'Brands Trusted Worldwide',
  },
  {
    id: 'video-production',
    number: '02',
    title: 'Video Production',
    description:
      "From idea to final cut, we handle it all. Whether it's a brand campaign, an influencer shoot or live coverage of events like HYROX, our team takes care of every stage: planning, shooting, editing and delivery. You just show up, and we make you look great.",
    capabilities: ['Concept', 'Production', 'Event Coverage', 'Post-Production', 'Motion Graphics'],
    bullets: [
      'Concept to script. We plan the idea, storyboard and shot list so every frame has a purpose.',
      'Full shoot, fully handled. Cinema cameras, crew, lighting and locations, managed start to finish.',
      "Event coverage that hits. We capture the energy of fitness events like HYROX with fast turnarounds, so you can post while it's still trending.",
      'Polished edits, ready to post. Colour grading, sound design and motion graphics, cut for Reels, YouTube and ads.',
    ],
    trustLine: 'Brands, creators and events: one team, end to end.',
    brands: ['HYROX', 'BMW', 'HEINEKEN', 'TATA', 'SONY MUSIC', "LEVI'S", 'PEPSI', 'MAHINDRA', 'AIRTEL'],
    visuals: [
      {
        src: '/images/showcase/bts-chandelier-gimbal.jpg',
        alt: 'Cinema gimbal operator filming luxury chandelier interior',
        label: 'On Location',
        objectPosition: '50% 30%',
      },
      {
        src: '/images/showcase/vader-belt-clean.jpg',
        alt: 'High-shutter commercial motion photography frame',
        label: 'Studio Frame',
        objectPosition: '50% 14%',
      },
    ],
    metric: '4K/6K',
    metricLabel: 'Master Commercial & Event Deliveries',
  },
  {
    id: 'performance-ads',
    number: '03',
    title: 'Performance Ads',
    description:
      'Great content gets attention. Ads turn it into customers. We run targeted campaigns on Instagram, Facebook and YouTube that bring in real leads, memberships and sales, using the content we already create for you.',
    capabilities: ['Meta Ads', 'YouTube Ads', 'Lead Generation', 'Retargeting', 'Performance Reports'],
    bullets: [
      'Ads that bring in leads. Campaigns built to fill your gym, sell your product or grow your event sign-ups.',
      "Your best content, boosted. We turn top-performing Reels into ads, so you're paying to promote what's already working.",
      'Smart targeting. We reach the right people by location, interests and behaviour, with no wasted spend.',
      "Clear monthly reports. You'll see what you spent, what came back and what we're improving next.",
    ],
    brands: ['HYROX', 'BEASTLIFE', 'FAST&UP', 'STAYVISTA', 'ULTRAHUMAN', 'PHILIPS', 'SWISS MILITARY', 'WESTSIDE', 'CRED'],
    visuals: [
      {
        src: '/images/showcase/wpbl-bigflex-ad.jpg',
        alt: 'BigFlex performance sports campaign creative',
        label: 'Paid Social',
        objectPosition: '50% 25%',
      },
      {
        src: '/images/showcase/vader-blue-shoe.jpg',
        alt: 'Vader Pro footwear conversion ad visual',
        label: 'Product Hero',
        objectPosition: '50% 6%',
      },
    ],
    metric: '3.8x',
    metricLabel: 'Average Campaign ROAS',
  },
  {
    id: 'influencer-marketing',
    number: '04',
    title: 'Influencer Marketing',
    description:
      'We work both sides of the deal. Brands get the right creators to grow their reach and sales. Creators get full management and steady brand deals. From finding the match to the final post, we take care of every step, so both sides can focus on what they do best.',
    capabilities: ['Creator Matching', 'Talent Management', 'Brand Deals', 'Campaign Management', 'Performance Tracking'],
    bullets: [
      'For brands: the right creators, not just big names. We pick creators whose audience actually fits your brand, from rising stars to top-tier talent.',
      'For creators: we bring the brands to you. Our team pitches you to brands, lands paid collaborations and negotiates fair deals on your behalf.',
      'We handle the hard parts. Briefs, contracts, timelines, shoots and approvals are all managed by us, so nothing falls through the cracks.',
      'Results that are tracked. Promo codes, links and clear reports show exactly what each campaign delivered.',
    ],
    trustLine: '45+ exclusive creators. 150+ brands. One team connecting them.',
    brands: ['AJIO', 'MTN DEW', 'URBAN CO.', 'LICIOUS', 'BBNOW', 'ASIAN PAINTS', 'ONEPLUS', 'IKEA', 'CENTRUM'],
    visuals: [
      {
        src: '/images/showcase/fitness-club-amber.jpg',
        alt: 'Athlete creator collaboration under warm studio tungsten lighting',
        label: 'Creator Shoot',
        objectPosition: '50% 20%',
      },
      {
        src: '/images/showcase/vader-hood-profile.jpg',
        alt: 'Talent lookbook campaign profile frame',
        label: 'Talent Roster',
        objectPosition: '50% 22%',
      },
    ],
    metric: '45+',
    metricLabel: 'Exclusive Creators & 150+ Brands',
  },
];
