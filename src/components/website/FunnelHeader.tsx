'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Sparkles } from 'lucide-react';
import { assetPath } from '@/lib/utils';

interface FunnelHeaderProps {
  mode?: 'launch' | 'growth' | 'neutral';
}

export function FunnelHeader({ mode = 'neutral' }: FunnelHeaderProps) {
  const pathname = usePathname();
  const isGrowth = mode === 'growth' || pathname?.startsWith('/growth');
  const isModels = pathname?.startsWith('/models');
  const isLaunch = !isGrowth && !isModels;

  const ctaHref = isGrowth ? '/apply?type=growth' : '/apply?type=launch';
  const ctaLabel = isGrowth ? 'Claim Free Video' : 'Claim Free Launch Video';
  const qualifierText = isGrowth
    ? 'Doing UGX 30M+/mo?'
    : 'Opening in 90 days?';

  return (
    <header className="sticky top-0 z-50 bg-[#0A0A0C]/95 backdrop-blur-md text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        {/* Left: Brand Logo (Single clean unit, never wraps) */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative">
            <img
              src={assetPath('/images/koko-avatar.png')}
              alt="Koko Digital Studio"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/15 shadow-sm group-hover:scale-105 transition-transform"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#E50914] ring-2 ring-[#0A0A0C]" />
          </div>
          <div className="flex flex-col">
            <img
              src={assetPath('/images/koko-logo-white.png')}
              alt="KOKO"
              className="h-4 sm:h-[18px] w-auto object-contain object-left"
            />
            <span className="text-[8.5px] font-semibold tracking-[0.22em] text-zinc-400 uppercase mt-0.5 leading-none">
              DIGITAL STUDIO
            </span>
          </div>
        </Link>

        {/* Center: Sleek Segmented Pill Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center bg-white/[0.06] p-1 rounded-full border border-white/10"
        >
          <Link
            href="/"
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
              isLaunch
                ? 'bg-[#E50914] text-white shadow-md shadow-red-600/30'
                : 'text-zinc-300 hover:text-white'
            }`}
          >
            New Launch
          </Link>
          <Link
            href="/growth"
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
              isGrowth
                ? 'bg-[#E50914] text-white shadow-md shadow-red-600/30'
                : 'text-zinc-300 hover:text-white'
            }`}
          >
            Established Growth
          </Link>
          <Link
            href="/models"
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
              isModels
                ? 'bg-[#E50914] text-white shadow-md shadow-red-600/30'
                : 'text-zinc-300 hover:text-white'
            }`}
          >
            Models
          </Link>
        </nav>

        {/* Right: Qualifier Pill + Primary CTA Button */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:flex items-center gap-2 text-xs font-medium text-zinc-300 bg-white/[0.04] px-3 py-1.5 rounded-full border border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] animate-pulse" />
            <span>{qualifierText}</span>
          </div>

          <Link
            href={ctaHref}
            className="inline-flex items-center justify-center gap-2 bg-[#E50914] hover:bg-[#ff121e] text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-full transition-all whitespace-nowrap shadow-lg shadow-red-600/25 hover:shadow-red-600/40 hover:-translate-y-0.5 active:translate-y-0 group"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Compact Mobile Switcher Bar (only shown on small screens below 768px) */}
      <div className="flex md:hidden items-center justify-center gap-1 px-4 py-2 bg-[#121318] border-t border-white/10 text-xs font-semibold">
        <Link
          href="/"
          className={`flex-1 text-center py-1.5 rounded-full transition-colors ${
            isLaunch ? 'bg-[#E50914] text-white' : 'text-zinc-400 hover:text-white'
          }`}
        >
          New Launch
        </Link>
        <Link
          href="/growth"
          className={`flex-1 text-center py-1.5 rounded-full transition-colors ${
            isGrowth ? 'bg-[#E50914] text-white' : 'text-zinc-400 hover:text-white'
          }`}
        >
          Established Growth
        </Link>
        <Link
          href="/models"
          className={`px-4 py-1.5 rounded-full transition-colors ${
            isModels ? 'bg-[#E50914] text-white' : 'text-zinc-400 hover:text-white'
          }`}
        >
          Models
        </Link>
      </div>
    </header>
  );
}
