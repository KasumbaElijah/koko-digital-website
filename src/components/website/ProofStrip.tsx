'use client';

import React from 'react';
import { AnimatedStatCounter } from '@/components/website/AnimatedStatCounter';
import { assetPath } from '@/lib/utils';

const FEATURED_LOGOS = [
  { name: 'Glovo', logo: '/images/brands/glovo-clean.png', heightClass: 'h-8 sm:h-9' },
  { name: 'JESA', logo: '/images/brands/jesa-clean.png', heightClass: 'h-11 sm:h-13' },
  { name: 'Jumia', logo: '/images/brands/jumia-clean.png', heightClass: 'h-6 sm:h-7' },
  {
    name: 'Olives Restaurant & Bar',
    logo: '/images/brands/olives-clean.png',
    heightClass: 'h-11 sm:h-12',
  },
  { name: 'Bulungi Town', logo: '/images/brands/bulungi-clean.png', heightClass: 'h-12 sm:h-14' },
];

export const CLIENT_ROSTER = [
  'Molecule',
  'One Padel Up',
  'Ivoryy Restaurant',
  'Burst',
  'Nile Glow',
  'Oriki Spa Uganda',
  'Lubiri Gardens',
  'Oxygas',
  'Olives Amalfi',
  'La Pinsa Romana - Muyenga',
  'Pizza Connection - Kisementi',
  'Lohana',
  'Dr Aman',
  'Oriki Spa Nairobi',
  'Tamambo',
  'Tuffsteel',
  'Imaara Mall',
  'Meza & Salt',
  'Olives GG',
  'BlackRose',
  'Appetite',
  'Nevo',
  'Jesa',
  'Glovo',
  'Total Tools Uganda',
];

interface ProofStripProps {
  firstStatLabel?: string;
}

export function ProofStrip({
  firstStatLabel = 'Launches & new brands supported',
}: ProofStripProps) {
  const stats = [
    { target: 25, suffix: '+', label: firstStatLabel },
    { target: 2500, suffix: '+', label: 'Short-form videos produced' },
    { target: 25, suffix: 'M+', label: 'Organic views delivered across clients' },
  ];

  return (
    <section className="py-16 px-6 bg-[#F8F8FA] border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-xs font-bold tracking-[0.16em] uppercase text-zinc-400 mb-6">
          Trusted by leading brands across East Africa including
        </p>

        {/* Unified Editorial Transparent Logo Strip */}
        <div className="rounded-3xl bg-white border border-zinc-200/90 px-6 sm:px-10 py-8 mb-6 shadow-2xs">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-8 sm:gap-6 items-center justify-items-center">
            {FEATURED_LOGOS.map((brand) => (
              <div
                key={brand.name}
                title={brand.name}
                className="group flex items-center justify-center w-full h-16 px-2"
              >
                <img
                  src={assetPath(brand.logo)}
                  alt={brand.name}
                  className={`${brand.heightClass} w-auto max-w-[140px] object-contain opacity-80 grayscale hover:grayscale-0 hover:opacity-100 hover:scale-105 transition-all duration-300`}
                />
              </div>
            ))}
          </div>

          {/* Full Client Roster Pills */}
          <div className="mt-7 pt-6 border-t border-zinc-100">
            <p className="text-center text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400 mb-4">
              Brands &amp; Partners · Kampala &amp; Nairobi
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {CLIENT_ROSTER.map((client) => (
                <span
                  key={client}
                  className="px-3.5 py-1.5 rounded-full bg-[#F8F8FA] border border-zinc-200/90 text-xs font-semibold text-zinc-800 hover:border-[#E50914]/50 hover:text-[#0A0A0C] hover:bg-red-50/40 transition-colors"
                >
                  {client}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Bento Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="relative rounded-2xl bg-white border border-zinc-200/90 p-7 text-center shadow-2xs overflow-hidden group hover:border-zinc-300 transition-all"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0A0A0C] via-[#E50914] to-[#0A0A0C]" />
              <AnimatedStatCounter target={stat.target} suffix={stat.suffix} />
              <div className="text-sm font-medium text-zinc-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
