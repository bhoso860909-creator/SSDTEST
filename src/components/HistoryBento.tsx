/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookOpen, Award, Sparkles, Building2 } from "lucide-react";
import { HISTORY_CARDS } from "../data";

export default function HistoryBento() {
  const intro = HISTORY_CARDS.find((c) => c.id === "intro-card")!;
  const quote = HISTORY_CARDS.find((c) => c.id === "quote-card")!;
  const pride = HISTORY_CARDS.find((c) => c.id === "pride-card")!;
  const sharing = HISTORY_CARDS.find((c) => c.id === "sharing-card")!;
  const photo = HISTORY_CARDS.find((c) => c.id === "photo-card")!;

  return (
    <section
      id="our-story"
      className="py-20 bg-[#fdf9f0] border-b border-[#ece8df] relative overflow-hidden"
    >
      {/* Decorative light elements to add premium texture */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#ece8df]/30 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#e6e2d9]/40 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-[#944a00] uppercase block mb-2 font-sans">
            OUR STORY & HERITAGE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#442a22] font-extrabold tracking-tight">
            성심당의 발자취, 나눔의 기적
          </h2>
          <div className="w-12 h-[2px] bg-[#944a00] mx-auto mt-4" />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Column 1: Intro Card (Covers 5 grid columns on lg, beautifully structured) */}
          <div className="lg:col-span-5 bg-[#ece8df]/40 border border-[#827470]/20 rounded-2xl p-8 sm:p-10 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#442a22]/5 rounded-bl-full pointer-events-none" />
            <div>
              <span className="text-xs font-bold text-[#944a00] uppercase tracking-wider font-sans block mb-3">
                {intro.subtitle}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#442a22] font-black mb-6 leading-tight">
                {intro.title}
              </h3>
              <p className="font-sans text-neutral-700 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line">
                {intro.description}
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-[#827470]/10 flex items-center space-x-3 text-[#442a22]">
              <div className="p-2 bg-[#442a22] text-[#fdf9f0] rounded-lg">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="font-sans font-semibold text-xs uppercase tracking-widest">
                SINCE 1956 TRADITION
              </span>
            </div>
          </div>

          {/* Column 2: Quote & Sharing (Covers 4 grid columns on lg) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Quote tile */}
            <div className="flex-1 bg-[#ece8df]/35 border border-[#827470]/15 rounded-2xl p-8 flex flex-col justify-center items-center text-center shadow-inner relative overflow-hidden">
              <div className="absolute top-4 left-4 text-6xl font-serif text-[#827470]/10 select-none">
                “
              </div>
              <h4 className="font-serif text-xl sm:text-2xl text-[#442a22] italic font-medium leading-relaxed max-w-xs whitespace-pre-line mb-4">
                &ldquo;{quote.quote?.replace("\n", "\n")}&rdquo;
              </h4>
              <p className="font-sans text-neutral-600 text-xs sm:text-sm max-w-[240px]">
                {quote.description}
              </p>
              <div className="absolute bottom-4 right-4 text-6xl font-serif text-[#827470]/10 select-none">
                ”
              </div>
            </div>

            {/* Sharing list tile */}
            <div className="bg-[#fdf9f0] border border-[#827470]/20 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-300 relative">
              <div>
                <div className="flex items-center space-x-3 text-[#944a00] mb-4">
                  <div className="w-8 h-8 rounded-lg bg-[#944a00]/10 flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-[#442a22]">
                    {sharing.title}
                  </h4>
                </div>
                <p className="font-sans text-neutral-700 text-xs sm:text-sm leading-relaxed">
                  {sharing.description}
                </p>
              </div>
            </div>
          </div>

          {/* Column 3: Pride & Vintage Photo (Covers 3 grid columns on lg) */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            {/* Pride tile */}
            <div className="bg-white border border-[#827470]/15 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-300">
              <div>
                <div className="flex items-center space-x-3 text-[#01363a] mb-4">
                  <div className="w-8 h-8 rounded-lg bg-[#01363a]/10 flex items-center justify-center">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-[#442a22]">
                    {pride.title}
                  </h4>
                </div>
                <p className="font-sans text-neutral-700 text-xs sm:text-sm leading-relaxed">
                  {pride.description}
                </p>
              </div>
            </div>

            {/* Vintage Photo card */}
            <div className="flex-1 bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden relative group min-h-[180px] shadow-sm hover:shadow-md transition-all duration-300">
              <img
                src={photo.image}
                alt={photo.title}
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent z-10" />
              <div className="absolute bottom-0 left-0 right-0 p-5 z-20">
                <span className="text-[10px] font-sans font-bold text-[#fc8f34] uppercase tracking-wider block mb-1">
                  PHOTOS
                </span>
                <h4 className="font-serif text-sm font-bold text-white mb-1">
                  {photo.title}
                </h4>
                <p className="font-sans text-neutral-300 text-[11px] leading-relaxed line-clamp-2">
                  {photo.description}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
