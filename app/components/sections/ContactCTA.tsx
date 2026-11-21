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
  'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop', // Post-Production & Motion Design
  'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop', // Viral Social Campaign
  'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop', // Cinematic Cinema Camera / Video Production
  'https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1200&auto=format&fit=crop', // Creator / Influencer Visual
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop', // Editorial Fashion & Brand Culture
];

const SHOWCASE_ALTS = [
  'Post-Production & Motion Design',
  'Viral Social Campaign',
  'Cinematic Video Production',
  'Influencer Creative Strategy',
  'Editorial Fashion & Talent Campaign',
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
    <div id="contact" className="w-full scroll-mt-20">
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
