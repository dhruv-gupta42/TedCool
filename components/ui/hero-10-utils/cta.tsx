'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface CtaProps {
  text: string;
  href?: string;
  target?: string;
  rel?: string;
  ctaEnabled?: boolean;
  variant?: 'default' | 'outline' | 'ghost' | 'secondary';
  onClick?: () => void;
  className?: string;
  icon?: React.ReactNode;
}

export function Cta({ cta, className }: { cta: CtaProps; className?: string }) {
  if (!cta.ctaEnabled && cta.ctaEnabled !== undefined) return null;

  const isOutline = cta.variant === 'outline';
  const baseStyles =
    'group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full text-xs sm:text-sm font-body uppercase tracking-widest font-medium transition-all duration-300 cursor-pointer select-none';

  const variantStyles = isOutline
    ? 'bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/20 hover:border-white/40 backdrop-blur-md'
    : 'bg-brand hover:bg-[#ff1a26] text-white border border-brand shadow-[0_0_30px_rgba(200,0,0,0.45)] hover:shadow-[0_0_45px_rgba(200,0,0,0.7)] hover:-translate-y-0.5';

  const content = (
    <>
      <span>{cta.text}</span>
      {cta.icon || (
        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (cta.href) {
    const isExternal = cta.href.startsWith('http') || cta.href.startsWith('mailto:') || cta.href.startsWith('https://wa.me');
    if (isExternal) {
      return (
        <a
          href={cta.href}
          target={cta.target ?? (cta.href.startsWith('http') ? '_blank' : undefined)}
          rel={cta.rel ?? (cta.href.startsWith('http') ? 'noopener noreferrer' : undefined)}
          onClick={cta.onClick}
          className={cn(baseStyles, variantStyles, cta.className, className)}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        href={cta.href}
        onClick={cta.onClick}
        className={cn(baseStyles, variantStyles, cta.className, className)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={cta.onClick}
      className={cn(baseStyles, variantStyles, cta.className, className)}
    >
      {content}
    </button>
  );
}

export default Cta;
