'use client';

import { useState, useEffect } from 'react';
import TedcoolPreloader from '@/app/components/ui/tedcool-preloader';

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [done]);

  if (done) return null;

  return (
    <div className="fixed inset-0 z-[10000] bg-[#080808]">
      <TedcoolPreloader
        logoSrc="/images/tedcool-logo-white.png"
        logoAlt="Tedcool Media"
        caption="we create what moves the world"
        durationMs={3000}
        palette={{
          paper: '#080808',
          ink: '#F5F5F5',
          sun: '#E50914',
          core: '#800000',
          glow: '#FFFFFF',
        }}
        height="100vh"
        onComplete={() => {
          document.body.style.overflow = '';
          window.scrollTo(0, 0);
          window.dispatchEvent(new Event('tedcool:preloader-complete'));
          setDone(true);
        }}
      />
    </div>
  );
}
