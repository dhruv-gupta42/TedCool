export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  service: string;
  metric: string;
  metricLabel: string;
  portrait?: string;
  portraitPosition?: string;
  brandLogo?: string;
  brandLogoLightBg?: boolean;
  year?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 'vader-pro',
    quote:
      "Tedcool didn't just run our socials. They built Vader Pro a real identity online. The content finally looks like the brand we see in our heads.",
    author: 'Akshay Haldipur',
    role: 'Owner',
    company: 'Vader Pro',
    service: 'Social Media Marketing',
    metric: '01 / 05',
    metricLabel: 'Brand Identity',
    portrait: '/images/testimonials/akshay.jpg',
    portraitPosition: '50% 24%',
  },
  {
    id: 'ishmeet-singh',
    quote:
      'Working with Tedcool feels like having a full team behind me. They handle the shoots, the edits and the brand conversations, so I can just create. My content has never looked this good, and the collaborations keep coming.',
    author: 'Ishmeet Singh',
    role: 'Influencer',
    company: '',
    service: 'Influencer & Talent',
    metric: '02 / 05',
    metricLabel: 'Creator Growth',
    portrait: '/images/testimonials/ishmeet.jpg',
    portraitPosition: '50% 20%',
  },
  {
    id: 'yash-sharma',
    quote:
      "What I value most is that they get my style. Every shoot is planned, every edit is sharp, and they've connected me with brands that actually fit who I am. Easily the best decision for my growth this year.",
    author: 'Yash Sharma',
    role: 'Influencer',
    company: '',
    service: 'Influencer & Talent',
    metric: '03 / 05',
    metricLabel: 'Brand Collaborations',
    portrait: '/images/testimonials/yash.jpg',
    portraitPosition: '50% 18%',
  },
  {
    id: 'ultrafitness-gym',
    quote:
      'Running a gym leaves no time for content. Tedcool took it all off my plate, from shoots to posting to engagement. Our page is active and professional, and new members tell us they found us on Instagram.',
    author: 'Chirag Jain',
    role: 'Owner',
    company: 'Ultrafitness Gym',
    service: 'Social Media Marketing',
    metric: '04 / 05',
    metricLabel: 'Inbound Members',
    brandLogo: '/images/brands/ultrafitness.png',
    brandLogoLightBg: true,
  },
  {
    id: 'bigflex',
    quote:
      'Tedcool understands fitness audiences like no one else. From concept to final cut, they handled our campaign end to end, and the response was our biggest launch month yet.',
    author: 'Brand Team',
    role: '',
    company: 'Bigflex',
    service: 'Campaign & Video Production',
    metric: '05 / 05',
    metricLabel: 'Launch Campaign',
    brandLogo: '/images/brands/bigflex-white.png',
  },
];
