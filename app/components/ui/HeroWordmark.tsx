'use client';

import React from 'react';

interface HeroWordmarkProps {
  className?: string;
  preserveAspectRatio?: string;
}

const TEDCOOL_PATH = "M180 691L180 161L211 131L148 131Q87 131 79 164L57 164L0 82Q12 63 31 48Q50 33 68 33L332 33Q393 33 401 0L423 0L480 82Q468 101 449 116Q430 131 412 131L300 131L300 639Q300 676 308 692Q316 708 341 708L341 739L136 825L120 793Q142 793 162 767Q180 742 180 691M611 120Q601 120 593 130L593 394L734 394L734 418L684 443L593 443L593 543Q593 654 615 673Q648 701 687 705Q726 709 771 709L771 738Q766 738 697 765.50Q628 793 613 793Q582 793 527.50 745Q473 697 473 641L473 115Q473 108 587.50 65.50Q702 23 719 23Q725 23 733 52Q741 81 751.50 122Q762 163 773.50 182.50Q785 202 817 202L817 222Q795 232 742.50 257.50Q690 283 686 283Q671 283 648 201.50Q625 120 611 120M1208 138L1208 700Q1208 708 1098.50 750.50Q989 793 964.50 793Q940 793 908.50 750Q877 707 877 647L877 167Q877 113 836 104L836 82L937 25Q959 34 978 54.50Q997 75 997 93L1121 23Q1139 23 1173.50 64Q1208 105 1208 138M1048 701Q1067 701 1087 685L1087 213Q1087 142 1036 142Q1016 142 997 157L997 627Q997 701 1048 701M1446 120Q1436 120 1428 130L1428 543Q1428 585 1433 610.50Q1438 636 1455 661Q1488 709 1606 709L1606 738Q1601 738 1532 765.50Q1463 793 1448 793Q1398 793 1353 735.50Q1308 678 1308 614L1308 115Q1308 108 1422.50 65.50Q1537 23 1554 23Q1560 23 1568 52Q1576 81 1586.50 122Q1597 163 1608.50 182.50Q1620 202 1652 202L1652 222Q1630 232 1577.50 257.50Q1525 283 1521 283Q1506 283 1483 201.50Q1460 120 1446 120M1712 647L1712 115Q1712 108 1826 65.50Q1940 23 1957 23Q1974 23 2008.50 64Q2043 105 2043 138L2043 700Q2043 708 1933.50 750.50Q1824 793 1799.50 793Q1775 793 1743.50 750Q1712 707 1712 647M1883 701Q1902 701 1922 685L1922 190Q1922 116 1871 116Q1851 116 1832 131L1832 627Q1832 701 1883 701M2143 647L2143 115Q2143 108 2257 65.50Q2371 23 2388 23Q2405 23 2439.50 64Q2474 105 2474 138L2474 700Q2474 708 2364.50 750.50Q2255 793 2230.50 793Q2206 793 2174.50 750Q2143 707 2143 647M2314 701Q2333 701 2353 685L2353 190Q2353 116 2302 116Q2282 116 2263 131L2263 627Q2263 701 2314 701M2574 642L2574 208Q2574 171 2566 155Q2558 139 2533 139L2533 108L2738 22L2754 54Q2732 54 2712 80Q2694 105 2694 156L2694 565Q2694 645 2708 661Q2732 691 2755 697Q2808 709 2872 709L2872 737Q2739 793 2720.50 793Q2702 793 2670 776.50Q2638 760 2606 723Q2574 686 2574 642";

/**
 * TEDCOOL Capital Display Wordmark:
 * 100% mathematically exact vector paths extracted from Pirata One Blackletter,
 * normalized with zero margin (width: 2872, height: 825).
 * Covers 100% edge-to-edge from left to right and fits responsively on all screens.
 */
export default function HeroWordmark({
  className = '',
  preserveAspectRatio = 'none',
}: HeroWordmarkProps) {
  return (
    <svg
      viewBox="0 0 2872 825"
      preserveAspectRatio={preserveAspectRatio}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="TEDCOOL"
      role="img"
    >
      <defs>
        {/* Top-to-bottom pale-pink glowing crown gradient matching Melon Studio */}
        <linearGradient id="wm-glow-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF2F7" stopOpacity="0.98" />
          <stop offset="15%" stopColor="#FFE0EE" stopOpacity="0.88" />
          <stop offset="32%" stopColor="#FFABC8" stopOpacity="0.65" />
          <stop offset="52%" stopColor="#E60020" stopOpacity="0.25" />
          <stop offset="74%" stopColor="#C80000" stopOpacity="0" />
        </linearGradient>

        {/* Deep crimson base gradient */}
        <linearGradient id="wm-base-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E80000" />
          <stop offset="25%" stopColor="#CF0000" />
          <stop offset="60%" stopColor="#950000" />
          <stop offset="100%" stopColor="#550000" />
        </linearGradient>

        {/* Fine stipple dither noise filter for the glowing crown */}
        <filter id="wm-stipple" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={7} result="stipple-noise" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.65 0.35"
            result="stipple-mask"
          />
          <feComposite in="SourceGraphic" in2="stipple-mask" operator="in" />
        </filter>
      </defs>

      {/* Layer 1: Deep Crimson Base */}
      <path d={TEDCOOL_PATH} fill="url(#wm-base-grad)" />

      {/* Layer 2: Pale-pink glowing crown with subtle stipple texture */}
      <path d={TEDCOOL_PATH} fill="url(#wm-glow-grad)" filter="url(#wm-stipple)" />
    </svg>
  );
}
