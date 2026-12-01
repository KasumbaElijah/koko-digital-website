'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { FunnelHeader } from '@/components/website/FunnelHeader';
import { FunnelFooter } from '@/components/website/FunnelFooter';
import { Download, MessageSquare, FileText, CheckCircle2, ArrowLeft } from 'lucide-react';

function FreePlanContent() {
  const searchParams = useSearchParams();
  const type = searchParams?.get('type') === 'growth' ? 'growth' : 'launch';
  const planLabel = type === 'growth' ? 'growth' : 'launch';
  const [showPlanPreview, setShowPlanPreview] = useState(false);

  const handlePrintOrDownload = () => {
    setShowPlanPreview(true);
    setTimeout(() => {
      window.print();
    }, 200);
  };

  return (
    <div className="min-h-screen bg-white text-[#0A0A0C] flex flex-col font-sans antialiased">
      <FunnelHeader mode={type} />

      <main className="flex-1 py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F8FA] border border-zinc-200 text-[#0A0A0C] text-xs font-bold uppercase tracking-wider mb-5">
            <FileText className="w-3.5 h-3.5 text-[#E50914]" />
            <span>Free Resource · 90-Day {planLabel === 'launch' ? 'Launch' : 'Growth'} Playbook</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight mb-4 text-[#0A0A0C]">
            Thanks. Here is your{' '}
            <span className="font-serif italic font-black text-[#E50914]">free 90-day plan.</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 max-w-2xl mb-10 leading-relaxed">
            You are not quite at the free video stage yet, but you should not leave empty-handed.
            Use this plan yourself, then come back when you are ready.
          </p>

          {/* Plan Card */}
          <div className="rounded-3xl border border-zinc-200/90 bg-[#F8F8FA] p-7 sm:p-9 flex flex-wrap gap-8 items-center mb-12 shadow-xs">
            <div className="w-44 aspect-3/4 rounded-2xl border-2 border-[#0A0A0C] bg-[#0A0A0C] text-white flex flex-col items-center justify-between p-5 text-center shrink-0 shadow-xl">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#E50914] font-bold">
                KOKO STUDIO
              </span>
              <div>
                <FileText className="w-9 h-9 text-[#E50914] mx-auto mb-2.5" />
                <div className="font-bold text-base leading-snug">
                  90-Day {planLabel === 'launch' ? 'Launch' : 'Growth'} Plan
                </div>
              </div>
              <span className="text-[10px] text-zinc-400">Kampala · Nairobi</span>
            </div>

            <div className="flex-1 min-w-[280px]">
              <div className="font-extrabold text-2xl text-[#0A0A0C] mb-2">
                Your 90-day {planLabel} plan
              </div>
              <p className="text-sm sm:text-[15px] text-zinc-600 mb-6 leading-relaxed">
                A week-by-week outline with the three content pillars, a posting rhythm, and what to
                measure at day 30, 60 and 90.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrintOrDownload}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#E50914] hover:bg-[#cc0711] text-white font-bold text-sm px-7 rounded-full transition-all cursor-pointer shadow-md shadow-red-600/20"
                >
                  <Download className="w-4 h-4" />
                  <span>Download the plan (PDF)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowPlanPreview(!showPlanPreview)}
                  className="inline-flex items-center justify-center min-h-[48px] bg-white hover:bg-zinc-100 text-[#0A0A0C] border border-zinc-300 font-semibold text-sm px-6 rounded-full transition-colors cursor-pointer"
                >
                  {showPlanPreview ? 'Hide Plan Outline' : 'Read Plan Online'}
                </button>

                <a
                  href={`https://wa.me/256790654575?text=${encodeURIComponent(
                    `Hi Koko Digital, please send me the 90-day ${planLabel} plan PDF on WhatsApp.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0C] hover:text-[#E50914] underline ml-1"
                >
                  <MessageSquare className="w-4 h-4 text-[#E50914]" />
                  <span>Send to my WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Expandable / Printable 90-Day Plan Breakdown */}
          {showPlanPreview && (
            <div className="mb-12 border-2 border-[#0A0A0C] rounded-3xl p-7 sm:p-9 bg-white space-y-6 shadow-lg">
              <div className="border-b border-zinc-200 pb-4 flex items-center justify-between flex-wrap gap-2">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#E50914]">
                    Koko Digital Studio · 90-Day {planLabel === 'launch' ? 'Launch' : 'Growth'} Playbook
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#0A0A0C]">
                    The 3-Pillar Content &amp; Measurement System
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-full bg-[#0A0A0C] text-white text-xs font-semibold cursor-pointer"
                >
                  Print / Save as PDF
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-[#F8F8FA] border border-zinc-200">
                  <div className="text-xs font-bold text-[#E50914] uppercase mb-1">
                    Pillar 1 · 40% of Posts
                  </div>
                  <div className="font-bold text-base mb-1.5">Proof &amp; Product Craft</div>
                  <p className="text-xs text-zinc-600 m-0 leading-relaxed">
                    Show how the product/experience is made in the first 3 seconds. Sensory close-ups,
                    real customer reactions, and behind-the-scenes preparation.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-[#F8F8FA] border border-zinc-200">
                  <div className="text-xs font-bold text-[#E50914] uppercase mb-1">
                    Pillar 2 · 35% of Posts
                  </div>
                  <div className="font-bold text-base mb-1.5">Human &amp; Cultural Hook</div>
                  <p className="text-xs text-zinc-600 m-0 leading-relaxed">
                    Founder POV, staff spotlights, and local Kampala/Nairobi stories that make people
                    feel part of a familiar community rather than an ad.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-[#F8F8FA] border border-zinc-200">
                  <div className="text-xs font-bold text-[#E50914] uppercase mb-1">
                    Pillar 3 · 25% of Posts
                  </div>
                  <div className="font-bold text-base mb-1.5">Direct Offer &amp; Conversion</div>
                  <p className="text-xs text-zinc-600 m-0 leading-relaxed">
                    Clear reason to visit or inquire this week: signature item spotlight, limited
                    drop, or WhatsApp booking prompt.
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm text-zinc-600">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#0A0A0C]">Days 1–30 (Foundation &amp; Hook Testing):</strong>{' '}
                    Post 4 vertical videos (9:16) per week + daily stories. Track 3-second hold rate
                    and saves.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#0A0A0C]">Days 31–60 (Double Down on Winners):</strong>{' '}
                    Take the top 2 performing video formats from Month 1 and turn them into a
                    recurring weekly series.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#0A0A0C]">Days 61–90 (Conversion Scaling):</strong>{' '}
                    Pair your highest-retention reels with direct WhatsApp/DM calls-to-action and
                    measure weekly customer inquiries.
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Come back for your free video when */}
          <div className="rounded-3xl border border-zinc-200/90 bg-white p-7 sm:p-8 mb-8">
            <h2 className="text-2xl font-extrabold text-[#0A0A0C] mb-4">
              Come back for your free video when
            </h2>
            <ul className="pl-5 list-disc text-zinc-600 space-y-2.5 max-w-2xl text-sm sm:text-[15px]">
              <li>
                Your opening date is confirmed within 90 days (launch), or your business is doing UGX
                30M+ a month (growth)
              </li>
              <li>You are the owner or decision maker</li>
              <li>You can invest from UGX 3.2M a month in content</li>
            </ul>
          </div>

          <Link
            href={`/apply?type=${type}`}
            className="inline-flex items-center justify-center gap-2 min-h-[52px] border-2 border-[#0A0A0C] bg-white hover:bg-[#0A0A0C] text-[#0A0A0C] hover:text-white font-bold text-sm px-7 rounded-full transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Update my answers</span>
          </Link>
        </div>
      </main>

      <FunnelFooter />
    </div>
  );
}

export default function FreePlanPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <FreePlanContent />
    </Suspense>
  );
}
