import React from 'react';
import Link from 'next/link';
import { FunnelHeader } from '@/components/website/FunnelHeader';
import { FunnelFooter } from '@/components/website/FunnelFooter';
import { AnimatedStatCounter } from '@/components/website/AnimatedStatCounter';
import { assetPath } from '@/lib/utils';
import {
  Check,
  X,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Film,
  ShieldCheck,
  HelpCircle,
  Users,
} from 'lucide-react';

export const metadata = {
  title: 'Koko Digital Studio | Claim Your Free Growth Video — Established Businesses',
  description:
    'For established businesses in Kampala and Nairobi doing UGX 30M+ a month. Claim your free video or get a free 90-day growth plan.',
};

const BRAND_LOGOS = [
  { name: 'Glovo', logo: '/images/brands/glovo-clean.png', heightClass: 'h-8 sm:h-9' },
  { name: 'JESA', logo: '/images/brands/jesa-clean.png', heightClass: 'h-11 sm:h-13' },
  { name: 'Jumia', logo: '/images/brands/jumia-clean.png', heightClass: 'h-6 sm:h-7' },
  { name: 'Olives Restaurant & Bar', logo: '/images/brands/olives-clean.png', heightClass: 'h-11 sm:h-12' },
  { name: 'Bulungi Town', logo: '/images/brands/bulungi-clean.png', heightClass: 'h-12 sm:h-14' },
];

const PROOF_STATS = [
  { target: 25, suffix: '+', label: 'Active & partner client brands' },
  { target: 500, suffix: '+', label: 'Short-form videos produced' },
  { target: 15, suffix: 'M+', label: 'Organic views delivered across clients' },
];

const CLIENT_RESULTS = [
  {
    name: 'Névo Café',
    metric: '29.7K+ Views on TikTok',
    summary:
      'Came back to Koko after trying another agency — case study reel reached 29.7K+ views on TikTok with consistent weekend queues.',
    tag: 'Hospitality Growth · Kampala',
  },
  {
    name: 'Total Tools Uganda',
    metric: 'B2B & Showroom Leads',
    summary:
      'High-conversion product demonstrations driving direct contractor inquiries and showroom visits across Uganda.',
    tag: 'Retail & Industrial · Uganda',
  },
  {
    name: 'Signature Homes',
    metric: '1.2M+ Organic Views',
    summary:
      '1.2M+ cumulative reel impressions and 640+ direct WhatsApp purchase inquiries generated from interactive stories & reels.',
    tag: 'Luxury Retail · Kampala',
  },
];

const FREE_VIDEO_PARTS = [
  {
    part: 'Part 01',
    title: 'We review your content',
    description:
      'We look at your last 30 days and see which posts earned attention, so the video builds on what works.',
  },
  {
    part: 'Part 02',
    title: 'We plan the video',
    description:
      'On a short call we agree the idea, the hook and the offer, built on your three content pillars.',
  },
  {
    part: 'Part 03',
    title: 'We make it',
    description:
      'We shoot and edit it, you approve it, and it is yours to post. No obligation to continue.',
  },
];

const ACCOUNT_MANAGEMENT = [
  {
    badge: 'Dedicated Squad',
    title: 'A dedicated team',
    description:
      'A strategist, shooter and editor assigned to your business, with one account manager as your single contact.',
  },
  {
    badge: 'Full Control',
    title: 'You approve everything',
    description: 'Nothing posts without your sign-off, with revision rounds built in.',
  },
  {
    badge: 'Quarterly Reset',
    title: 'A strategy review every 3 months',
    description:
      'We reset goals for the next 90 days so we stay aligned on where your business is going.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Answer four quick questions',
    description: 'Share your handle, your revenue and what you want social media to do more of.',
  },
  {
    step: '02',
    title: 'Qualified? We make your first video free',
    description: 'Book a short planning call. We agree the idea, shoot it and edit it for you.',
  },
  {
    step: '03',
    title: 'Not yet? Get a free 90-day growth plan',
    description:
      'You still leave with a plan. Come back for the video when your revenue and budget are ready.',
  },
];

const FAQS = [
  {
    q: 'Is the first video really free?',
    a: 'Yes, for businesses that qualify, with no obligation to sign. A sample of your content tells you more than a pitch does.',
  },
  {
    q: 'What does qualify mean?',
    a: 'You are the owner or decision maker, your business does UGX 30M+ a month, and you have a content budget from UGX 3.2M a month.',
  },
  {
    q: 'We already have an agency or an in-house team. Is this still useful?',
    a: 'Yes. The review is a second opinion on your content, and there is no obligation to change anything.',
  },
  {
    q: 'What if I do not qualify?',
    a: 'You still get a free 90-day growth plan. Use it yourself, or come back for the free video when your revenue and budget fit.',
  },
];

export default function GrowthPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0C] flex flex-col font-sans antialiased selection:bg-[#E50914] selection:text-white">
      {/* 01 STICKY BAR */}
      <FunnelHeader mode="growth" />

      <main className="flex-1">
        {/* 02 HERO */}
        <section className="relative pt-14 pb-20 sm:pt-20 sm:pb-24 px-6 border-b border-zinc-200/80 overflow-hidden bg-white">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-red-500/5 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 border border-zinc-200 bg-white/90 backdrop-blur-xs rounded-full px-4 py-1.5 text-xs sm:text-[13px] font-semibold text-zinc-800 mb-7 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#E50914]" />
              <span>For established businesses in Kampala and Nairobi</span>
            </div>

            <h1 className="mx-auto mb-5 max-w-4xl text-4xl sm:text-6xl md:text-[64px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0A0A0C]">
              You post every week.{' '}
              <span className="font-serif italic font-black text-[#E50914]">Nothing moves.</span>
            </h1>

            <p className="mx-auto mb-8 max-w-2xl text-lg sm:text-[21px] font-medium text-zinc-600 leading-relaxed">
              We&apos;re so confident you&apos;ll pick us that your first video is free.
            </p>

            {/* 3 Value Pills */}
            <div className="flex flex-wrap gap-2.5 sm:gap-3 justify-center mx-auto mb-10 max-w-2xl">
              {['Test our process', 'Meet your team', 'See the quality first'].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-2 border border-zinc-200/90 bg-[#F8F8FA] rounded-full px-4 py-2 text-xs sm:text-sm font-semibold text-[#0A0A0C] shadow-2xs"
                >
                  <span className="w-4 h-4 rounded-full bg-[#E50914]/10 text-[#E50914] flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  <span>{pill}</span>
                </span>
              ))}
            </div>

            {/* Cinema-Framed 16:9 YouTube VSL Player */}
            <div className="max-w-[820px] mx-auto mb-10 rounded-3xl p-2 sm:p-3 bg-[#0A0A0C] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.3)] ring-1 ring-black/10">
              <div className="flex items-center justify-between px-3 pt-1 pb-2.5 text-[11px] font-mono text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#E50914] animate-pulse" />
                  <span className="uppercase tracking-wider text-zinc-300 font-semibold">
                    Koko Studio Briefing · Breaking the Social Plateau
                  </span>
                </div>
                <span className="hidden sm:inline text-zinc-500">Kampala · Nairobi</span>
              </div>
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/_ubeUcUP_jI?rel=0"
                  title="Koko Digital Studio — Why Established Businesses Plateau on Social"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Primary CTA */}
            <div className="flex flex-col items-center">
              <Link
                href="/apply?type=growth"
                className="inline-flex items-center justify-center gap-3 min-h-[60px] bg-[#E50914] hover:bg-[#cc0711] text-white font-bold text-base sm:text-lg px-10 rounded-full transition-all shadow-xl shadow-red-600/25 hover:shadow-red-600/40 hover:-translate-y-0.5 active:translate-y-0 group"
              >
                <span>Claim my free video</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <p className="mt-4 text-xs sm:text-sm font-medium text-zinc-500">
                Free video for qualified businesses · Retainer packages from UGX 3.2M / month
              </p>
            </div>

            {/* Qualifier Callout Card */}
            <div className="mt-10 mx-auto max-w-2xl rounded-2xl bg-[#F8F8FA] border border-zinc-200/90 p-5 sm:p-6 text-left flex items-start gap-4">
              <div className="w-9 h-9 rounded-xl bg-[#0A0A0C] text-white flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5 text-[#E50914]" />
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed m-0">
                <strong className="text-[#0A0A0C] font-bold">
                  The free video is for qualified businesses:
                </strong>{' '}
                owners and decision makers at businesses doing UGX 30M+ a month, with a content
                budget from UGX 3.2M a month. Not there yet? You still get our{' '}
                <span className="text-[#0A0A0C] font-semibold underline decoration-[#E50914]/60">
                  free 90-day growth plan
                </span>
                .
              </p>
            </div>
          </div>
        </section>

        {/* 03 PROOF STRIP */}
        <section className="py-16 px-6 bg-[#F8F8FA] border-b border-zinc-200/80">
          <div className="max-w-6xl mx-auto">
            <p className="text-center text-xs font-bold tracking-[0.16em] uppercase text-zinc-400 mb-6">
              Trusted by leading brands across East Africa including
            </p>

            {/* Unified Editorial Transparent Logo Strip */}
            <div className="rounded-3xl bg-white border border-zinc-200/90 px-6 sm:px-10 py-8 mb-10 shadow-2xs">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-8 sm:gap-6 items-center justify-items-center">
                {BRAND_LOGOS.map((brand) => (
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
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PROOF_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="relative rounded-2xl bg-white border border-zinc-200/90 p-7 text-center shadow-2xs overflow-hidden"
                >
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0A0A0C] via-[#E50914] to-[#0A0A0C]" />
                  <AnimatedStatCounter target={stat.target} suffix={stat.suffix} />
                  <div className="text-sm font-medium text-zinc-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 NAMED RESULTS */}
        <section className="py-20 px-6 border-b border-zinc-200/80 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E50914] mb-2">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Proven Client Outcomes</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0C]">
                Results from our clients
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CLIENT_RESULTS.map((client) => (
                <div
                  key={client.name}
                  className="group rounded-3xl border border-zinc-200/90 bg-white overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-xl hover:border-zinc-300 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="aspect-16/10 bg-gradient-to-br from-[#16171D] via-[#0A0A0C] to-[#240b0e] p-6 flex flex-col justify-between relative overflow-hidden">
                    <div className="flex items-center justify-between relative z-10">
                      <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs text-[11px] font-semibold text-zinc-200 border border-white/10">
                        {client.tag}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-[#E50914] text-white flex items-center justify-center shadow-md">
                        <Film className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="relative z-10">
                      <div className="inline-block px-2.5 py-0.5 rounded-md bg-[#E50914]/20 border border-[#E50914]/40 text-[#ff4d57] text-[11px] font-bold uppercase tracking-wider mb-1">
                        {client.metric}
                      </div>
                      <h3 className="text-2xl font-bold text-white tracking-tight">
                        {client.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                    <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed m-0">
                      {client.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 WHAT HAPPENS WITH YOUR FREE VIDEO */}
        <section className="py-20 px-6 bg-[#F8F8FA] border-b border-zinc-200/80">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E50914] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Zero-Obligation Trial</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0C]">
                What happens with your free video
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FREE_VIDEO_PARTS.map((p) => (
                <div
                  key={p.part}
                  className="bg-white border border-zinc-200/90 rounded-3xl p-8 shadow-xs hover:shadow-lg hover:border-[#E50914]/40 transition-all"
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-red-50 border border-[#E50914]/20 text-xs font-bold text-[#E50914] uppercase tracking-wider mb-5">
                    {p.part}
                  </span>
                  <h3 className="text-2xl font-bold text-[#0A0A0C] mb-3 tracking-tight">
                    {p.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed m-0">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06 HOW WE RUN YOUR ACCOUNT */}
        <section className="py-20 px-6 border-b border-zinc-200/80 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E50914] mb-2">
                <Users className="w-3.5 h-3.5" />
                <span>Full-Service Retainer Standards</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0C]">
                How we run your account
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ACCOUNT_MANAGEMENT.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-zinc-200/90 p-8 bg-[#F8F8FA] hover:bg-white hover:shadow-lg transition-all"
                >
                  <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-400 mb-3">
                    {item.badge}
                  </span>
                  <h3 className="text-xl font-bold text-[#0A0A0C] mb-2.5">{item.title}</h3>
                  <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed m-0">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 07 HOW IT WORKS */}
        <section className="py-20 px-6 bg-[#F8F8FA] border-b border-zinc-200/80">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E50914] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Simple 3-Step Process</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0C]">
                How it works
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {HOW_IT_WORKS.map((s) => (
                <div
                  key={s.step}
                  className="relative p-7 rounded-3xl bg-white border border-zinc-200/90 shadow-2xs"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#0A0A0C] text-white flex items-center justify-center font-mono font-bold text-base mb-5 shadow-md">
                    {s.step}
                  </div>
                  <h3 className="text-xl font-bold text-[#0A0A0C] mb-2.5 tracking-tight">
                    {s.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed m-0">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 08 SCREENING: FOR YOU / NOT FOR YOU */}
        <section className="py-20 px-6 border-b border-zinc-200/80 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border-2 border-[#0A0A0C] rounded-3xl p-8 shadow-md">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0A0C] text-white text-xs font-bold uppercase tracking-wider mb-4">
                  <Check className="w-3.5 h-3.5 text-[#E50914] stroke-[3]" />
                  <span>Ideal Fit</span>
                </div>
                <h3 className="text-2xl font-bold text-[#0A0A0C] mb-5">This is for you if</h3>
                <ul className="space-y-3.5 text-sm sm:text-[15px] text-zinc-700 p-0 m-0 list-none">
                  {[
                    'You are the owner or decision maker',
                    'Your business does UGX 30M+ a month',
                    'You can invest from UGX 3.2M a month in content, on a 3-month minimum',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-red-50 text-[#E50914] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F8F8FA] border border-zinc-200/90 rounded-3xl p-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-200/80 text-zinc-600 text-xs font-bold uppercase tracking-wider mb-4">
                  <X className="w-3.5 h-3.5 text-zinc-500 stroke-[2.5]" />
                  <span>Not A Fit Right Now</span>
                </div>
                <h3 className="text-2xl font-bold text-[#0A0A0C] mb-5">This is not for you if</h3>
                <ul className="space-y-3.5 text-sm sm:text-[15px] text-zinc-600 p-0 m-0 list-none">
                  {[
                    'You only want one-off posts or a quick fix',
                    'Your content budget is below UGX 3.2M a month',
                    'You cannot give feedback and approvals within a couple of days',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-zinc-200/70 text-zinc-500 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 09 PRICE + CTA */}
        <section className="py-16 px-6 bg-[#F8F8FA] border-b border-zinc-200/80">
          <div className="max-w-4xl mx-auto text-center">
            <p className="mx-auto mb-7 max-w-2xl text-xl sm:text-2xl font-bold leading-snug text-[#0A0A0C]">
              The first video is free for qualified businesses. Packages start at{' '}
              <span className="text-[#E50914]">UGX 3.2M a month</span> on a 3-month minimum.
            </p>
            <Link
              href="/apply?type=growth"
              className="inline-flex items-center justify-center gap-2.5 min-h-[56px] bg-[#E50914] hover:bg-[#cc0711] text-white font-bold text-base sm:text-lg px-9 rounded-full transition-all shadow-lg shadow-red-600/25 hover:-translate-y-0.5"
            >
              <span>Claim my free video</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>

        {/* 10 FAQ */}
        <section className="py-20 px-6 border-b border-zinc-200/80 bg-white">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E50914] mb-2">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Common Questions</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0C]">
                Questions
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {FAQS.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl bg-[#F8F8FA] border border-zinc-200/90 p-6 sm:p-7"
                >
                  <h3 className="text-lg font-bold text-[#0A0A0C] mb-2">{item.q}</h3>
                  <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed m-0">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11 FINAL CTA */}
        <section className="relative py-24 px-6 bg-[#0A0A0C] text-white text-center overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#E50914]/15 blur-[130px] rounded-full pointer-events-none" />
          <div className="max-w-3xl mx-auto relative z-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-zinc-300 text-xs font-semibold uppercase tracking-widest mb-5">
              Kampala · Nairobi
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold leading-[1.12] tracking-tight mb-8">
              Posting every week and still flat?{' '}
              <span className="font-serif italic font-normal text-[#E50914]">
                Claim your free video.
              </span>
            </h2>
            <Link
              href="/apply?type=growth"
              className="inline-flex items-center justify-center gap-3 min-h-[60px] bg-[#E50914] hover:bg-[#ff121e] text-white font-bold text-base sm:text-lg px-10 rounded-full transition-all shadow-2xl shadow-red-600/40 hover:-translate-y-0.5 group"
            >
              <span>Claim my free video</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </main>

      {/* 12 FOOTER */}
      <FunnelFooter />
    </div>
  );
}
