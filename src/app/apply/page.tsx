'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FunnelHeader } from '@/components/website/FunnelHeader';
import { FunnelFooter } from '@/components/website/FunnelFooter';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

function ApplyFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialType = searchParams?.get('type') === 'growth' ? 'growth' : 'launch';

  const [formType, setFormType] = useState<'launch' | 'growth'>(initialType);

  useEffect(() => {
    const t = searchParams?.get('type');
    if (t === 'growth' || t === 'launch') {
      setFormType(t);
    }
  }, [searchParams]);

  // Shared fields
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [handle, setHandle] = useState('');

  // Launch specific
  const [openingWindow, setOpeningWindow] = useState('');
  const [launchBudget, setLaunchBudget] = useState('');

  // Growth specific
  const [monthlyRevenue, setMonthlyRevenue] = useState('');
  const [socialGoal, setSocialGoal] = useState('');

  const [error, setError] = useState('');

  const handleLaunchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !whatsapp.trim() || !handle.trim() || !openingWindow || !launchBudget) {
      setError('Please complete all required fields to continue.');
      return;
    }
    setError('');

    const isOpeningWithin90Days =
      openingWindow === 'Within 30 days' ||
      openingWindow === '30 to 60 days' ||
      openingWindow === '60 to 90 days';
    const hasQualifiedBudget =
      launchBudget === 'UGX 3.2M to 5M' || launchBudget === 'UGX 5M or more';

    const params = new URLSearchParams({
      type: 'launch',
      name: name.trim(),
      wa: whatsapp.trim(),
      handle: handle.trim(),
    });

    if (isOpeningWithin90Days && hasQualifiedBudget) {
      router.push(`/qualified?${params.toString()}`);
    } else {
      router.push(`/free-plan?${params.toString()}`);
    }
  };

  const handleGrowthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !whatsapp.trim() || !handle.trim() || !monthlyRevenue) {
      setError('Please complete all required fields to continue.');
      return;
    }
    setError('');

    const hasQualifiedRevenue =
      monthlyRevenue === '30M to 100M' || monthlyRevenue === '100M or more';

    const params = new URLSearchParams({
      type: 'growth',
      name: name.trim(),
      wa: whatsapp.trim(),
      handle: handle.trim(),
    });

    if (hasQualifiedRevenue) {
      router.push(`/qualified?${params.toString()}`);
    } else {
      router.push(`/free-plan?${params.toString()}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F8FA] text-[#0A0A0C] flex flex-col font-sans antialiased">
      <FunnelHeader mode={formType} />

      <main className="flex-1 py-14 sm:py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-50 pointer-events-none" />

        <div className="max-w-xl mx-auto relative z-10">
          {/* Funnel Version Switcher Tabs */}
          <div className="inline-flex items-center bg-white border border-zinc-200/90 p-1 rounded-full mb-7 shadow-2xs">
            <button
              type="button"
              onClick={() => {
                setFormType('launch');
                setError('');
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                formType === 'launch'
                  ? 'bg-[#0A0A0C] text-white shadow-xs'
                  : 'text-zinc-500 hover:text-[#0A0A0C]'
              }`}
            >
              New Launch
            </button>
            <button
              type="button"
              onClick={() => {
                setFormType('growth');
                setError('');
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                formType === 'growth'
                  ? 'bg-[#0A0A0C] text-white shadow-xs'
                  : 'text-zinc-500 hover:text-[#0A0A0C]'
              }`}
            >
              Established Growth
            </button>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold leading-[1.12] tracking-tight mb-3 text-[#0A0A0C]">
            Almost there.{' '}
            <span className="font-serif italic font-black text-[#E50914]">
              Four quick questions.
            </span>
          </h1>
          <p className="text-base sm:text-[17px] text-zinc-600 mb-8 leading-relaxed">
            Then we tell you straight away whether your free video is ready to book, or send you
            your free 90-day plan. It takes under a minute.
          </p>

          {error && (
            <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-[#E50914]/40 text-[#E50914] text-sm font-semibold">
              {error}
            </div>
          )}

          {formType === 'launch' ? (
            /* VERSION A: LAUNCH FORM */
            <form
              onSubmit={handleLaunchSubmit}
              className="bg-white border border-zinc-200/90 rounded-3xl p-7 sm:p-9 shadow-xl shadow-black/[0.04]"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-[#E50914]/20 text-[11px] font-bold text-[#E50914] uppercase tracking-wider mb-6">
                <Sparkles className="w-3 h-3" />
                <span>Launch Application · Kampala &amp; Nairobi</span>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="a-name"
                    className="block font-bold text-sm text-[#0A0A0C] mb-1.5"
                  >
                    Your name
                  </label>
                  <input
                    id="a-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Elijah Kasumba"
                    className="block w-full h-12 px-4 border border-zinc-300 rounded-xl text-sm text-[#0A0A0C] bg-white focus:outline-none focus:border-[#0A0A0C] focus:ring-2 focus:ring-[#0A0A0C]/10 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="a-wa"
                    className="block font-bold text-sm text-[#0A0A0C] mb-1.5"
                  >
                    WhatsApp number
                  </label>
                  <input
                    id="a-wa"
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+256 790 654575"
                    className="block w-full h-12 px-4 border border-zinc-300 rounded-xl text-sm text-[#0A0A0C] bg-white focus:outline-none focus:border-[#0A0A0C] focus:ring-2 focus:ring-[#0A0A0C]/10 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="a-handle"
                    className="block font-bold text-sm text-[#0A0A0C] mb-1.5"
                  >
                    Business Instagram or TikTok handle
                  </label>
                  <input
                    id="a-handle"
                    type="text"
                    required
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="@yourbusiness"
                    className="block w-full h-12 px-4 border border-zinc-300 rounded-xl text-sm text-[#0A0A0C] bg-white focus:outline-none focus:border-[#0A0A0C] focus:ring-2 focus:ring-[#0A0A0C]/10 transition-all"
                  />
                </div>

                <fieldset className="border-0 p-0 m-0">
                  <legend className="font-bold text-sm text-[#0A0A0C] mb-2.5 p-0">
                    When do you open?
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      'Within 30 days',
                      '30 to 60 days',
                      '60 to 90 days',
                      'Later or not sure',
                    ].map((option) => (
                      <label
                        key={option}
                        className={`flex items-center gap-3 min-h-[48px] px-4 rounded-xl border text-sm cursor-pointer transition-all ${
                          openingWindow === option
                            ? 'border-[#0A0A0C] bg-[#0A0A0C] text-white font-semibold shadow-sm'
                            : 'border-zinc-200 bg-[#F8F8FA] text-zinc-700 hover:border-zinc-400'
                        }`}
                      >
                        <input
                          type="radio"
                          name="a-open"
                          value={option}
                          checked={openingWindow === option}
                          onChange={() => setOpeningWindow(option)}
                          className="w-4 h-4 accent-[#E50914]"
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="border-0 p-0 m-0 pt-1">
                  <legend className="font-bold text-sm text-[#0A0A0C] mb-2.5 p-0">
                    Monthly content budget
                  </legend>
                  <div className="flex flex-col gap-2.5">
                    {['Under UGX 3.2M', 'UGX 3.2M to 5M', 'UGX 5M or more'].map((option) => (
                      <label
                        key={option}
                        className={`flex items-center gap-3 min-h-[48px] px-4 rounded-xl border text-sm cursor-pointer transition-all ${
                          launchBudget === option
                            ? 'border-[#0A0A0C] bg-[#0A0A0C] text-white font-semibold shadow-sm'
                            : 'border-zinc-200 bg-[#F8F8FA] text-zinc-700 hover:border-zinc-400'
                        }`}
                      >
                        <input
                          type="radio"
                          name="a-bud"
                          value={option}
                          checked={launchBudget === option}
                          onChange={() => setLaunchBudget(option)}
                          className="w-4 h-4 accent-[#E50914]"
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full min-h-[56px] bg-[#E50914] hover:bg-[#cc0711] text-white border-0 rounded-full font-bold text-base cursor-pointer transition-all shadow-lg shadow-red-600/25 flex items-center justify-center gap-2"
                  >
                    <span>Claim my free launch video</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="mt-3.5 text-xs text-zinc-500 text-center flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#E50914]" />
                    <span>We reply on WhatsApp within 5 minutes during working hours.</span>
                  </p>
                </div>
              </div>
            </form>
          ) : (
            /* VERSION B: GROWTH FORM */
            <form
              onSubmit={handleGrowthSubmit}
              className="bg-white border border-zinc-200/90 rounded-3xl p-7 sm:p-9 shadow-xl shadow-black/[0.04]"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-[#E50914]/20 text-[11px] font-bold text-[#E50914] uppercase tracking-wider mb-6">
                <Sparkles className="w-3 h-3" />
                <span>Growth Application · Established Businesses</span>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="b-name"
                    className="block font-bold text-sm text-[#0A0A0C] mb-1.5"
                  >
                    Your name
                  </label>
                  <input
                    id="b-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Elijah Kasumba"
                    className="block w-full h-12 px-4 border border-zinc-300 rounded-xl text-sm text-[#0A0A0C] bg-white focus:outline-none focus:border-[#0A0A0C] focus:ring-2 focus:ring-[#0A0A0C]/10 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="b-wa"
                    className="block font-bold text-sm text-[#0A0A0C] mb-1.5"
                  >
                    WhatsApp number
                  </label>
                  <input
                    id="b-wa"
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+256 790 654575"
                    className="block w-full h-12 px-4 border border-zinc-300 rounded-xl text-sm text-[#0A0A0C] bg-white focus:outline-none focus:border-[#0A0A0C] focus:ring-2 focus:ring-[#0A0A0C]/10 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="b-handle"
                    className="block font-bold text-sm text-[#0A0A0C] mb-1.5"
                  >
                    Business Instagram or TikTok handle
                  </label>
                  <input
                    id="b-handle"
                    type="text"
                    required
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="@yourbusiness"
                    className="block w-full h-12 px-4 border border-zinc-300 rounded-xl text-sm text-[#0A0A0C] bg-white focus:outline-none focus:border-[#0A0A0C] focus:ring-2 focus:ring-[#0A0A0C]/10 transition-all"
                  />
                </div>

                <fieldset className="border-0 p-0 m-0">
                  <legend className="font-bold text-sm text-[#0A0A0C] mb-2.5 p-0">
                    Monthly revenue (UGX)
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {['Under 10M', '10M to 30M', '30M to 100M', '100M or more'].map((option) => (
                      <label
                        key={option}
                        className={`flex items-center gap-3 min-h-[48px] px-4 rounded-xl border text-sm cursor-pointer transition-all ${
                          monthlyRevenue === option
                            ? 'border-[#0A0A0C] bg-[#0A0A0C] text-white font-semibold shadow-sm'
                            : 'border-zinc-200 bg-[#F8F8FA] text-zinc-700 hover:border-zinc-400'
                        }`}
                      >
                        <input
                          type="radio"
                          name="b-rev"
                          value={option}
                          checked={monthlyRevenue === option}
                          onChange={() => setMonthlyRevenue(option)}
                          className="w-4 h-4 accent-[#E50914]"
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="b-goal"
                    className="block font-bold text-sm text-[#0A0A0C] mb-1.5"
                  >
                    What should social media do more of for you?{' '}
                    <span className="font-normal text-zinc-400">(optional)</span>
                  </label>
                  <input
                    id="b-goal"
                    type="text"
                    value={socialGoal}
                    onChange={(e) => setSocialGoal(e.target.value)}
                    placeholder="e.g. Drive more foot traffic, table bookings, or WhatsApp inquiries"
                    className="block w-full h-12 px-4 border border-zinc-300 rounded-xl text-sm text-[#0A0A0C] bg-white focus:outline-none focus:border-[#0A0A0C] focus:ring-2 focus:ring-[#0A0A0C]/10 transition-all"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full min-h-[56px] bg-[#E50914] hover:bg-[#cc0711] text-white border-0 rounded-full font-bold text-base cursor-pointer transition-all shadow-lg shadow-red-600/25 flex items-center justify-center gap-2"
                  >
                    <span>Claim my free video</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="mt-3.5 text-xs text-zinc-500 text-center flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#E50914]" />
                    <span>We reply on WhatsApp within 5 minutes during working hours.</span>
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>
      </main>

      <FunnelFooter />
    </div>
  );
}

export default function ApplyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8F8FA]" />}>
      <ApplyFormContent />
    </Suspense>
  );
}
