'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { gsap, EASE, DURATION } from '@/app/lib/animations/gsapConfig';
import MobileMenu from './MobileMenu';

const navLinks = [
  { label: 'Services', href: '/#services' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const connectCenterRef = useRef<HTMLDivElement>(null);
  const connectButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  // Initial entrance animation for logo and links (nav container itself stays locked at top: 0)
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const ctx = gsap.context(() => {
      if (logoRef.current && linksRef.current) {
        gsap.fromTo(
          [logoRef.current, linksRef.current],
          { y: -25, opacity: 0 },
          { y: 0, opacity: 1, duration: DURATION.normal, ease: EASE.smooth, delay: 0.2, stagger: 0.1 }
        );
      }
    }, nav);

    return () => ctx.revert();
  }, []);

  // Ensure "Connect Us" is always visible in navbar position
  useEffect(() => {
    const el = connectCenterRef.current;
    if (!el) return;
    gsap.set(el, { y: 0, opacity: 1 });
  }, [pathname]);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
    document.body.classList.remove('mobile-menu-open');
  }, []);

  useEffect(() => {
    document.body.classList.remove('mobile-menu-open');
    return () => {
      document.body.classList.remove('mobile-menu-open');
    };
  }, [pathname]);

  const handleServicesClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (pathname === '/') {
      const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string, o?: { duration?: number }) => void } }).__lenis;
      if (lenis) {
        lenis.scrollTo('#services', { duration: 1.4 });
      } else {
        const servicesSection = document.getElementById('services');
        if (servicesSection) {
          servicesSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else {
      router.push('/#services');
    }
    closeMobileMenu();
  };

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string, o?: { duration?: number }) => void } }).__lenis;
      if (lenis) {
        lenis.scrollTo('#contact', { duration: 1.4 });
      } else {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      router.push('/#contact');
    }
    closeMobileMenu();
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        document.body.classList.add('mobile-menu-open');
      } else {
        document.body.classList.remove('mobile-menu-open');
      }
      return next;
    });
  };

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between bg-transparent mix-blend-difference pointer-events-none"
      >
        {/* LEFT: White Logo in original place */}
        <Link ref={logoRef} href="/" className="relative z-50 pointer-events-auto" onClick={closeMobileMenu}>
          <Image
            src="/images/logo-white.svg"
            alt="Tedcool Media"
            width={140}
            height={70}
            className="h-10 w-auto md:h-12"
            preload
          />
        </Link>

        {/* CENTER: Connect Us as a text element of navbar — travels from bottom center to top center */}
        <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 pointer-events-auto">
          <div
            id="navbar-connect-center"
            ref={connectCenterRef}
            className="flex items-center justify-center"
            style={{ willChange: 'transform' }}
          >
            <button
              ref={connectButtonRef}
              type="button"
              onClick={handleContactClick}
              className="text-xs uppercase tracking-[0.25em] text-white hover:text-white/80 transition-colors duration-300 font-body font-medium cursor-pointer select-none"
              aria-label="Connect with us"
            >
              <span>Connect Us</span>
            </button>
          </div>
        </div>

        {/* RIGHT: Desktop Nav Links (Services, Work, About) */}
        <div ref={linksRef} className="hidden md:flex items-center gap-8 pointer-events-auto">
          {navLinks.map((link) =>
            link.href === '/#services' ? (
              <button
                key={link.label}
                onClick={handleServicesClick}
                className="text-xs uppercase tracking-[0.25em] text-white/80 hover:text-white transition-colors duration-300 font-body font-medium cursor-pointer"
              >
                {link.label}
              </button>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className={`text-xs uppercase tracking-[0.25em] transition-colors duration-300 font-body font-medium ${pathname === link.href
                  ? 'text-white'
                  : 'text-white/80 hover:text-white'
                  }`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={toggleMobileMenu}
          className="relative z-50 md:hidden flex flex-col items-end gap-1.5 p-2 cursor-pointer pointer-events-auto"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <span
            className={`block h-[2px] bg-text-primary transition-all duration-300 ${isMobileMenuOpen ? 'w-6 rotate-45 translate-y-[8px]' : 'w-6'
              }`}
          />
          <span
            className={`block h-[2px] bg-text-primary transition-all duration-300 ${isMobileMenuOpen ? 'w-0 opacity-0' : 'w-4'
              }`}
          />
          <span
            className={`block h-[2px] bg-text-primary transition-all duration-300 ${isMobileMenuOpen ? 'w-6 -rotate-45 -translate-y-[8px]' : 'w-6'
              }`}
          />
        </button>
      </nav>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
        onServicesClick={handleServicesClick}
        onContactClick={handleContactClick}
        pathname={pathname}
      />
    </>
  );
}
