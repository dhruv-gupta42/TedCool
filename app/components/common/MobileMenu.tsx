'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap, EASE } from '@/app/lib/animations/gsapConfig';
import { getWhatsAppUrl, getEmailUrl, contactInfo } from '@/app/data/siteContent';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onServicesClick: (e: React.MouseEvent) => void;
  onContactClick?: (e: React.MouseEvent) => void;
  pathname: string;
}

const menuLinks = [
  { label: 'Services', href: '/#services', isServices: true },
  { label: 'Work', href: '/work', isServices: false },
  { label: 'About', href: '/about', isServices: false },
];

export default function MobileMenu({ isOpen, onClose, onServicesClick, pathname }: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuRef.current || !linksRef.current) return;

    const lenis = (
      window as unknown as { __lenis?: { stop?: () => void; start?: () => void } }
    ).__lenis;

    if (isOpen) {
      lenis?.stop?.();
    } else {
      lenis?.start?.();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (isOpen && e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const ctx = gsap.context(() => {
      const links = linksRef.current?.querySelectorAll('.menu-link');
      const contactItems = linksRef.current?.querySelectorAll('.menu-contact');

      if (isOpen) {
        gsap.to(menuRef.current, {
          opacity: 1,
          duration: 0.35,
          ease: EASE.smooth,
        });

        if (links) {
          gsap.fromTo(
            links,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: EASE.smooth, delay: 0.1 }
          );
        }

        if (contactItems) {
          gsap.fromTo(
            contactItems,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, stagger: 0.07, ease: EASE.smooth, delay: 0.3 }
          );
        }
      } else {
        gsap.to(menuRef.current, {
          opacity: 0,
          duration: 0.25,
          ease: EASE.smooth,
        });
      }
    }, menuRef.current);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      ctx.revert();
    };
  }, [isOpen, onClose]);

  return (
    <div
      id="mobile-menu"
      ref={menuRef}
      role="dialog"
      aria-modal={isOpen}
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-[45] bg-background flex flex-col justify-center items-center opacity-0 md:hidden ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div ref={linksRef} className="flex flex-col items-center gap-8">
        {menuLinks.map((link) =>
          link.isServices ? (
            <button
              key={link.label}
              onClick={onServicesClick}
              className="menu-link text-4xl font-heading font-bold uppercase tracking-wider text-text-primary hover:text-brand transition-colors"
            >
              {link.label}
            </button>
          ) : (
            <Link
              key={link.label}
              href={link.href}
              onClick={onClose}
              className={`menu-link text-4xl font-heading font-bold uppercase tracking-wider transition-colors ${
                pathname === link.href ? 'text-brand' : 'text-text-primary hover:text-brand'
              }`}
            >
              {link.label}
            </Link>
          )
        )}

        <div className="mt-10 flex flex-col items-center gap-3 w-full max-w-xs">
          <span className="text-xs uppercase tracking-[0.3em] text-text-muted font-body font-medium mb-1">
            Connect Us
          </span>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="menu-contact w-full py-3 px-6 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 text-white flex items-center justify-center gap-2 text-sm font-body font-medium tracking-wider uppercase hover:bg-[#25D366] transition-colors"
          >
            Chat on WhatsApp
          </a>
          <a
            href={getEmailUrl('Project Enquiry')}
            onClick={onClose}
            className="menu-contact w-full py-3 px-6 rounded-full bg-white/5 border border-white/10 text-text-secondary flex items-center justify-center gap-2 text-sm font-body font-medium tracking-wider uppercase hover:border-brand hover:text-brand transition-colors"
          >
            Email Us
          </a>
        </div>
      </div>
    </div>
  );
}
