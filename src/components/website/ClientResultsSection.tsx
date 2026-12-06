'use client';

import React, { useRef, useState, useEffect } from 'react';
import {
  TrendingUp,
  Film,
  ArrowUpRight,
  Play,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export interface ClientResultCard {
  name: string;
  metric: string;
  summary: string;
  tag: string;
  tiktokVideoId?: string;
  tiktokCreatorHandle?: string;
  tiktokUrl?: string;
  tiktokHandle?: string;
}

interface ClientResultsSectionProps {
  results: ClientResultCard[];
}

export function ClientResultsSection({ results }: ClientResultsSectionProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);

    // Estimate active card index based on first card width + gap
    const firstCard = el.firstElementChild as HTMLElement | null;
    if (firstCard) {
      const cardStep = firstCard.offsetWidth + 24;
      const idx = Math.round(scrollLeft / cardStep);
      setActiveIndex(Math.max(0, Math.min(results.length - 1, idx)));
    }
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [results.length]);

  const scrollByDirection = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : 380;
    el.scrollBy({
      left: direction === 'right' ? step : -step,
      behavior: 'smooth',
    });
  };

  const scrollToIndex = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const child = el.children[index] as HTMLElement | undefined;
    if (child) {
      el.scrollTo({
        left: child.offsetLeft - el.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-20 px-6 border-b border-zinc-200/80 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header Row with Slider Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E50914] mb-2">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Proven Client Outcomes</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0C]">
              Results from our clients
            </h2>
            <p className="text-sm text-zinc-500 mt-2 max-w-xl">
              Real 9:16 vertical campaigns and client accounts managed and scaled by Koko Digital
              Studio. Slide left to right to explore.
            </p>
          </div>

          {/* Desktop & Mobile Left / Right Controls */}
          <div className="flex items-center gap-3 self-start sm:self-end shrink-0">
            <span className="text-xs font-mono font-bold text-zinc-400 mr-1">
              0{activeIndex + 1} / 0{results.length}
            </span>
            <button
              type="button"
              onClick={() => scrollByDirection('left')}
              disabled={!canScrollLeft}
              aria-label="Previous client card"
              className="w-11 h-11 rounded-full border border-zinc-200 bg-white hover:bg-[#0A0A0C] hover:text-white hover:border-[#0A0A0C] text-[#0A0A0C] flex items-center justify-center transition-all shadow-2xs disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#0A0A0C] disabled:hover:border-zinc-200 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection('right')}
              disabled={!canScrollRight}
              aria-label="Next client card"
              className="w-11 h-11 rounded-full border border-[#0A0A0C] bg-[#0A0A0C] hover:bg-[#E50914] hover:border-[#E50914] text-white flex items-center justify-center transition-all shadow-md disabled:opacity-35 disabled:hover:bg-[#0A0A0C] disabled:hover:border-[#0A0A0C] cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Left-to-Right Slider Track */}
        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {results.map((client) => {
            const hasVideo = Boolean(client.tiktokVideoId);
            const hasCreator = Boolean(!client.tiktokVideoId && client.tiktokCreatorHandle);

            return (
              <div
                key={client.name}
                className="w-[86vw] sm:w-[356px] shrink-0 snap-start group rounded-3xl border border-zinc-200/90 bg-white overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-xl hover:border-zinc-300 transition-all duration-300"
              >
                {/* Top Video / Profile Preview Area */}
                {hasVideo ? (
                  <div className="bg-[#0A0A0C] flex flex-col">
                    <div className="px-4 py-2.5 flex items-center justify-between border-b border-white/10">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-zinc-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] animate-pulse" />
                        <span>{client.tiktokHandle || client.name}</span>
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-bold uppercase tracking-wider text-zinc-300">
                        TikTok Reel
                      </span>
                    </div>
                    <div className="w-full h-[460px] bg-black overflow-hidden">
                      <iframe
                        src={`https://www.tiktok.com/player/v1/${client.tiktokVideoId}?music_info=1&description=1&autoplay=0`}
                        title={`${client.name} TikTok Case Study`}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                  </div>
                ) : hasCreator ? (
                  <div className="bg-[#0A0A0C] flex flex-col">
                    <div className="px-4 py-2.5 flex items-center justify-between border-b border-white/10">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-zinc-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] animate-pulse" />
                        <span>@{client.tiktokCreatorHandle}</span>
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E50914]/20 border border-[#E50914]/40 text-[10px] font-bold uppercase tracking-wider text-[#ff4d57]">
                        TikTok Account
                      </span>
                    </div>
                    <div className="w-full h-[460px] bg-white overflow-hidden">
                      <iframe
                        src={`https://www.tiktok.com/embed/@${client.tiktokCreatorHandle}`}
                        title={`${client.name} TikTok Profile`}
                        className="w-full h-full border-0"
                        loading="lazy"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="h-[501px] bg-gradient-to-br from-[#16171D] via-[#0A0A0C] to-[#240b0e] p-6 flex flex-col justify-between relative overflow-hidden">
                    <div className="flex items-center justify-between relative z-10">
                      <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs text-[11px] font-semibold text-zinc-200 border border-white/10">
                        {client.tag}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-[#E50914] text-white flex items-center justify-center shadow-md">
                        <Film className="w-4 h-4" />
                      </span>
                    </div>

                    {/* Center Visual Reel Frame Indicator */}
                    <div className="my-auto flex flex-col items-center justify-center text-center px-4 relative z-10">
                      <div className="w-16 h-16 rounded-full bg-white/10 border border-white/15 flex items-center justify-center mb-4 backdrop-blur-xs">
                        <Play className="w-6 h-6 text-[#E50914] fill-current ml-0.5" />
                      </div>
                      <div className="inline-block px-3 py-1 rounded-full bg-[#E50914]/20 border border-[#E50914]/40 text-[#ff4d57] text-[11px] font-bold uppercase tracking-wider mb-2">
                        {client.metric}
                      </div>
                      <p className="text-xs text-zinc-400 max-w-[220px] leading-relaxed">
                        9:16 vertical production · Video reel link coming shortly
                      </p>
                    </div>

                    <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
                      <span>Koko Production</span>
                      <span className="text-white font-semibold">Kampala · Nairobi</span>
                    </div>
                  </div>
                )}

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between bg-white space-y-4 border-t border-zinc-100">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#E50914]">
                        {client.metric}
                      </span>
                      <span className="text-[11px] font-medium text-zinc-400">{client.tag}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0A0A0C] tracking-tight mb-2">
                      {client.name}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed m-0">{client.summary}</p>
                  </div>

                  {client.tiktokUrl && (
                    <div className="pt-3 border-t border-zinc-100">
                      <a
                        href={client.tiktokUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A0A0C] hover:text-[#E50914] transition-colors"
                      >
                        <span>
                          {hasVideo ? 'Watch Video on TikTok' : 'View Profile on TikTok'}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#E50914]" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Client Jump Pills / Progress Dots */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {results.map((client, idx) => (
            <button
              key={client.name}
              type="button"
              onClick={() => scrollToIndex(idx)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeIndex === idx
                  ? 'bg-[#0A0A0C] text-white shadow-xs'
                  : 'bg-[#F8F8FA] text-zinc-500 hover:text-[#0A0A0C] border border-zinc-200/80'
              }`}
            >
              {client.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
