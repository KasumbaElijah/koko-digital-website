'use client';

import React from 'react';
import { FunnelHeader } from '@/components/website/FunnelHeader';
import { FunnelFooter } from '@/components/website/FunnelFooter';
import { Camera, CheckCircle2, ArrowRight, Film, MapPin, Phone, Sparkles } from 'lucide-react';
import { assetPath } from '@/lib/utils';

const CASTING_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScv86tlfXWqADS5NY-IJXTWE_EZoN-HIB6eHq1QHsUBHBENtA/viewform';

const SHOOT_CATEGORIES = [
  {
    title: 'Hospitality, Cafes & Dining',
    description:
      'Aesthetic lifestyle reels for premier cafes, restaurants, lounges, and boutique hotels across Kampala & Nairobi.',
    badge: 'High Frequency',
  },
  {
    title: 'Luxury Retail, Watches & Fashion',
    description:
      'High-concept editorial verticals, lookbooks, and luxury product showcases requiring strong visual poise.',
    badge: 'Editorial & Macro',
  },
  {
    title: 'Real Estate & Modern Living',
    description:
      'Walkthrough hosts and aspirational lifestyle talent for luxury apartments, interiors, and home appliance brands.',
    badge: 'On-Camera Host',
  },
  {
    title: 'Street Culture & Viral Skits',
    description:
      'High-energy creators with natural charisma, expressive reactions, and quick comedic or storytelling timing.',
    badge: 'Personality First',
  },
];

const CASTING_STEPS = [
  {
    step: '01',
    title: 'Submit Your Casting Form',
    description:
      'Complete our official 3-minute Google Form with your contact info, social handles, and recent photos or video links.',
  },
  {
    step: '02',
    title: 'Creative Director Review',
    description:
      'Our production team reviews submissions weekly and categorizes talent by look, energy, and brand fit.',
  },
  {
    step: '03',
    title: 'Get Booked on Client Shoots',
    description:
      'When a matching brand campaign kicks off in Kampala or Nairobi, we reach out directly via WhatsApp with shoot dates and rates.',
  },
];

export default function ModelsPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0C] flex flex-col font-sans antialiased selection:bg-[#E50914] selection:text-white">
      <FunnelHeader mode="neutral" />

      <main className="flex-1">
        {/* Hero Casting Section */}
        <section className="relative py-16 sm:py-20 px-6 border-b border-zinc-200/80 bg-white overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none" />

          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#E50914] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Official Casting Call · Open Now</span>
                </span>
                <span className="text-xs font-semibold text-zinc-700 bg-[#F8F8FA] px-3.5 py-1.5 rounded-full border border-zinc-200">
                  Kampala · Nairobi
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0A0A0C] tracking-[-0.03em] leading-[1.06]">
                We are looking for{' '}
                <span className="font-serif italic font-black text-[#E50914]">models</span> &amp;
                on-camera talent.
              </h1>

              <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
                Koko Digital Studio is expanding our official roster of models, actors, and
                on-camera personalities for paid 9:16 TikToks, Instagram Reels, and commercial brand
                shoots across Kampala and Nairobi.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Paid Commercial Brand Shoots',
                  'Expressive Energy & Camera Presence',
                  'No Prior Modeling Agency Required',
                  'Flexible Schedules (Kampala & Nairobi)',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-semibold text-[#0A0A0C] bg-[#F8F8FA] px-4 py-3.5 rounded-2xl border border-zinc-200/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-8 sm:p-9 rounded-3xl bg-[#0A0A0C] text-white border border-black shadow-2xl space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] uppercase font-bold tracking-widest text-[#E50914]">
                      KOKO TALENT ROSTER
                    </p>
                    <h2 className="text-2xl font-bold text-white mt-1">Apply as a Model</h2>
                  </div>
                  <img
                    src={assetPath('/images/koko-avatar.png')}
                    alt="Koko Digital Studio"
                    className="w-12 h-12 rounded-full border border-white/15"
                  />
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  Click below to open our official Google Form and submit your details, social
                  handles, and photos so our creative directors can match you with upcoming shoots.
                </p>

                <a
                  href={CASTING_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[56px] px-6 rounded-full bg-[#E50914] hover:bg-[#ff121e] text-white text-base font-bold shadow-xl shadow-red-600/30 flex items-center justify-center gap-2 transition-all group"
                >
                  <span>Open Model Casting Form</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
                    Kampala &amp; Nairobi
                  </span>
                  <a
                    href="tel:+256790654575"
                    className="flex items-center gap-1 text-zinc-300 hover:text-white font-mono"
                  >
                    <Phone className="w-3 h-3 text-[#E50914]" />
                    +256 790 654575
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Shoot Categories */}
        <section className="py-20 px-6 bg-[#F8F8FA] border-b border-zinc-200/80">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E50914] mb-2">
                <Film className="w-3.5 h-3.5" />
                <span>Campaign Categories</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0C] tracking-tight">
                What kind of shoots we cast for
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {SHOOT_CATEGORIES.map((cat) => (
                <div
                  key={cat.title}
                  className="p-7 rounded-3xl bg-white border border-zinc-200/90 flex flex-col justify-between space-y-5 shadow-2xs hover:shadow-lg transition-all"
                >
                  <div className="space-y-3">
                    <span className="inline-block px-3 py-1 rounded-full bg-red-50 border border-[#E50914]/20 text-[11px] font-bold uppercase tracking-wider text-[#E50914]">
                      {cat.badge}
                    </span>
                    <h3 className="text-lg font-bold text-[#0A0A0C]">{cat.title}</h3>
                    <p className="text-sm text-zinc-600 leading-relaxed m-0">{cat.description}</p>
                  </div>
                  <a
                    href={CASTING_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#E50914] hover:underline flex items-center gap-1 pt-2"
                  >
                    <span>Apply for this category</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3-Step Casting Process */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E50914] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>How To Join</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0C] tracking-tight">
                How the casting process works
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {CASTING_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="p-7 rounded-3xl bg-[#F8F8FA] border border-zinc-200/90"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#0A0A0C] text-white flex items-center justify-center font-mono font-bold text-base mb-5 shadow-md">
                    {s.step}
                  </div>
                  <h3 className="text-xl font-bold text-[#0A0A0C] mb-2">{s.title}</h3>
                  <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed m-0">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <FunnelFooter />
    </div>
  );
}
