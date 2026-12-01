'use client';

import React from 'react';
import Link from 'next/link';
import { assetPath } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';

export function FunnelFooter() {
  return (
    <footer className="py-12 px-6 bg-[#0A0A0C] text-zinc-400 text-sm border-t border-white/10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={assetPath('/images/koko-avatar.png')}
            alt="Koko Digital Studio"
            className="w-8 h-8 rounded-full border border-white/15"
          />
          <div>
            <div className="font-bold text-white tracking-tight">
              Koko Digital Studio <span className="text-[#E50914]">·</span> Kampala &amp; Nairobi
            </div>
            <div className="text-xs text-zinc-500">
              High-converting short-form video &amp; launch campaigns
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm">
          <a
            href="https://wa.me/256790654575?text=Hi%20Koko%20Digital,%20I'd%20like%20to%20discuss%20a%20video%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-[#E50914] transition-colors font-semibold"
          >
            WhatsApp: +256 790 654575
          </a>
          <a
            href="https://www.instagram.com/koko_digital_studio/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://www.tiktok.com/@koko_digital_studios"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            TikTok
          </a>
          <a
            href="https://www.linkedin.com/company/koko-digital-studios/home/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <Link
            href="/models"
            className="inline-flex items-center gap-1 text-[#E50914] hover:text-red-400 font-semibold transition-colors"
          >
            <span>Models Casting</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
