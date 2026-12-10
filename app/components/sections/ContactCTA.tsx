'use client';

import React from 'react';
import FanCardContact from '@/components/ui/fan-card-contact';
import { getWhatsAppUrl, getEmailUrl } from '@/app/data/siteContent';

interface ContactCTAProps {
  headline?: React.ReactNode;
  description?: string;
  videos?: (string | undefined)[];
}

const SHOWCASE_IMAGES = [
  '/images/showcase/bts-boxing-ring-collage.jpg',
  '/images/showcase/fitness-club-amber.jpg',
  '/images/showcase/concert-kinetic-blur.jpg',
  '/images/showcase/vader-blue-shoe.jpg',
  '/images/showcase/bts-chandelier-gimbal.jpg',
];

const SHOWCASE_ALTS = [
  'Behind The Scenes Boxing Ring Footwear Campaign',
  'Tungsten Lit Athletic Studio Production',
  'Live Concert Stage Energy & Photography',
  'Vader Pro Footwear Commercial Shoot',
  'On-Location Gimbal Production Beneath Chandelier',
];

// Optional: Add video URLs here (e.g. ['/videos/reel-1.mp4', undefined, '/videos/reel-2.mp4', undefined, undefined])
// Any card with a valid video URL will auto-play muted inline on loop with click-to-pause.
// Cards without a video URL fall back seamlessly to their high-res poster image.
const SHOWCASE_VIDEOS: (string | undefined)[] = [
  undefined,
  undefined,
  undefined,
  undefined,
  undefined,
];

export default function ContactCTA({ headline, description, videos = SHOWCASE_VIDEOS }: ContactCTAProps = {}) {
  return (
    <div id="contact" className="w-full scroll-mt-20 font-qurova">
      <FanCardContact
        headline={headline}
        title={headline ? undefined : "HAVE A PROJECT IN MIND?"}
        titleLine2Prefix="LET'S BUILD"
        titleHighlight="SOMETHING ICONIC."
        description={
          description ||
          "We partner with bold brands and visionary creators to produce culture-defining campaigns across social, talent, and cinematic video. Reach out and let's make noise."
        }
        //socialProof="Direct collaboration with Creative Directors • Responses within 2 hours"
        images={SHOWCASE_IMAGES}
        imageAlts={SHOWCASE_ALTS}
        videos={videos}
        animation="subtle"
        primaryCTA={{
          text: 'Chat on WhatsApp',
          href: getWhatsAppUrl(),
          ctaEnabled: true,
          variant: 'default',
        }}
        secondaryCTA={{
          text: 'Send Direct Email',
          href: getEmailUrl(
            'Project Commission',
            'Hello Tedcool Media,\n\nI would like to discuss a project commission with your team.'
          ),
          ctaEnabled: true,
          variant: 'outline',
        }}
        variant="standard"
      />
    </div>
  );
}
