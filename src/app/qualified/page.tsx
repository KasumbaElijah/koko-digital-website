'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { FunnelHeader } from '@/components/website/FunnelHeader';
import { FunnelFooter } from '@/components/website/FunnelFooter';
import { Calendar, MessageSquare, ArrowRight, CheckCircle2 } from 'lucide-react';

const CALENDLY_URL = 'https://calendly.com/akankundavannessa7/koko-digital-meeting';

function QualifiedContent() {
  const searchParams = useSearchParams();
  const type = searchParams?.get('type') === 'growth' ? 'growth' : 'launch';
  const name = searchParams?.get('name') || '';
  const wa = searchParams?.get('wa') || '';
  const handle = searchParams?.get('handle') || '';

  const calendlyEmbedUrl = `${CALENDLY_URL}?hide_gdpr_banner=1${
    name ? `&name=${encodeURIComponent(name)}` : ''
  }`;

  const whatsappText = encodeURIComponent(
    `Hi Koko Digital! I just qualified for my free ${type} video.${
      name ? ` Name: ${name}.` : ''
    }${handle ? ` Handle: ${handle}.` : ''}`
  );

  return (
    <div className="min-h-screen bg-white text-[#0A0A0C] flex flex-col font-sans antialiased">
      <FunnelHeader mode={type} />

      <main className="flex-1 py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-[#E50914]/25 text-[#E50914] text-xs font-bold uppercase tracking-wider mb-5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Application Qualified · Book Your Planning Call</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight mb-4 text-[#0A0A0C]">
            You qualify for a free video.{' '}
            <span className="font-serif italic font-black text-[#E50914]">
              Check your WhatsApp.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 max-w-2xl mb-10 leading-relaxed">
            We&apos;ll message you within 5 minutes during working hours. Pick a time below for a
            short call to plan your video.
          </p>

          {/* Calendly Booking Embed + Fast Action Bar */}
          <div className="rounded-3xl border border-zinc-200/90 bg-[#0A0A0C] p-2 sm:p-3 mb-12 shadow-2xl">
            <div className="px-4 py-3 text-white flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                <Calendar className="w-4 h-4 text-[#E50914]" />
                <span>Select a Time for Your Video Planning Call</span>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={`https://wa.me/256790654575?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#E50914]" />
                  <span>Ping Us on WhatsApp</span>
                </a>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#E50914] hover:bg-[#ff121e] text-white text-xs font-semibold transition-colors"
                >
                  <span>Open Full Calendar</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="w-full h-[640px] bg-white rounded-2xl overflow-hidden">
              <iframe
                src={calendlyEmbedUrl}
                title="Book Your Free Video Planning Call on Calendly"
                className="w-full h-full border-0"
              />
            </div>
          </div>

          {/* What happens next */}
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0C] mb-6 tracking-tight">
            What happens next
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              {
                step: '01',
                text: `We message you on WhatsApp${wa ? ` (${wa})` : ''} to confirm your slot.`,
              },
              {
                step: '02',
                text: 'On the call we agree the idea, the hook and the shoot for your free video.',
              },
              {
                step: '03',
                text: 'We shoot and edit it. You approve it, and there is no obligation to continue.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-3xl bg-[#F8F8FA] border border-zinc-200/90"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0A0A0C] text-white flex items-center justify-center font-mono font-bold text-sm mb-4">
                  {item.step}
                </div>
                <p className="text-sm sm:text-[15px] text-zinc-600 m-0 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* While you wait video card */}
          <div className="rounded-3xl border border-zinc-200/90 bg-[#F8F8FA] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 aspect-video rounded-2xl overflow-hidden border border-black bg-[#0A0A0C] shadow-md">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/_ubeUcUP_jI?rel=0"
                title="While you wait — Koko Digital Client Results"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="md:col-span-7">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#E50914] mb-1">
                Koko Studio Overview
              </span>
              <div className="font-bold text-xl text-[#0A0A0C] mb-2">While you wait</div>
              <p className="text-sm sm:text-[15px] text-zinc-600 m-0 leading-relaxed">
                Watch our short briefing video to see how we plan, shoot, and edit high-converting
                content for businesses like yours in Kampala and Nairobi.
              </p>
            </div>
          </div>
        </div>
      </main>

      <FunnelFooter />
    </div>
  );
}

export default function QualifiedPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <QualifiedContent />
    </Suspense>
  );
}
