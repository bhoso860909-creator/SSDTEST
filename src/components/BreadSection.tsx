/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Plus, ArrowRight } from "lucide-react";
import { BREAD_ITEMS } from "../data";
import { BreadItem } from "../types";
import BreadDetailsModal from "./BreadDetailsModal";
import { AnimatePresence } from "motion/react";

export default function BreadSection() {
  const [selectedBread, setSelectedBread] = useState<BreadItem | null>(null);

  return (
    <section
      id="best-bread"
      className="py-20 bg-white border-b border-[#ece8df] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-[#944a00] uppercase block mb-2 font-sans">
            SIGNATURE MENU
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#442a22] font-black tracking-tight">
            성심당의 자랑, 대표 빵
          </h2>
          <div className="w-12 h-[2px] bg-[#944a00] mx-auto mt-4" />
        </div>

        {/* Core Signature Breads Block (Side by side for primary items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
          {BREAD_ITEMS.slice(0, 2).map((bread) => {
            const isNo1 = bread.id === "soboro";
            return (
              <div
                key={bread.id}
                className="flex flex-col group bg-[#fdf9f0] border border-[#827470]/15 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-transform duration-300 transform hover:-translate-y-1"
              >
                {/* Image Wrap */}
                <div className="relative h-64 sm:h-72 overflow-hidden bg-neutral-900">
                  <img
                    src={bread.image}
                    alt={bread.name}
                    className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating custom top tag element exactly inspired by markup image */}
                  <span className={`absolute top-4 right-4 text-[10px] font-bold tracking-wider px-3 py-1.5 rounded uppercase shadow-sm text-white ${
                    isNo1 ? "bg-[#944a00]" : "bg-[#1c1c17]"
                  }`}>
                    {bread.badge}
                  </span>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-baseline justify-between mb-3">
                      <div>
                        <h3 className="font-serif text-2xl font-extrabold text-[#442a22]">
                          {bread.name}
                        </h3>
                        <span className="text-[11px] font-sans text-neutral-500 font-medium tracking-wide uppercase">
                          {bread.englishName}
                        </span>
                      </div>
                      <span className="font-sans text-xl font-black text-[#944a00]">
                        ₩{bread.price.toLocaleString()}
                      </span>
                    </div>

                    <p className="font-sans text-[#504441] text-sm leading-relaxed mb-6 font-light">
                      {bread.description}
                    </p>

                    {/* Badge pills */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {bread.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-[#f1eee5] text-[#504441] text-[11px] font-medium px-2.5 py-1 rounded"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Read More Button */}
                  <div className="border-t border-[#ece8df] pt-5 mt-auto flex justify-between items-center">
                    <span className="text-[10px] sm:text-xs font-sans font-bold text-[#827470] tracking-widest uppercase">
                      since {bread.launchYear}
                    </span>
                    <button
                      onClick={() => setSelectedBread(bread)}
                      className="inline-flex items-center space-x-1 font-sans text-xs font-bold text-[#944a00] hover:text-[#442a22] transition-colors group-hover:underline"
                    >
                      <span>스토리 & 아카이브 기록 보기</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Secondary Hot Seller Grid */}
        <div className="mt-16">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#442a22] mb-6 text-center sm:text-left">
            함께 사랑받아 온 또 다른 명작들 (Steady Sellers)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
            {BREAD_ITEMS.slice(2).map((bread) => (
              <div
                key={bread.id}
                className="flex flex-col sm:flex-row bg-[#ece8df]/25 border border-[#827470]/10 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* Left side brief image */}
                <div className="w-full sm:w-1/3 min-h-[160px] relative bg-neutral-900">
                  <img
                    src={bread.image}
                    alt={bread.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Right side description */}
                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-serif text-lg font-extrabold text-[#442a22]">
                        {bread.name}
                      </h4>
                      <span className="font-sans text-sm font-bold text-[#944a00]">
                        ₩{bread.price.toLocaleString()}
                      </span>
                    </div>
                    <p className="font-sans text-neutral-600 text-xs leading-relaxed mb-4 line-clamp-2">
                      {bread.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#ece8df]/40">
                    <div className="flex gap-1">
                      {bread.tags.slice(0, 2).map((t) => (
                        <span key={t} className="text-[10px] text-[#827470] font-sans">
                          #{t}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => setSelectedBread(bread)}
                      className="text-[11px] font-sans font-bold text-[#944a00] hover:text-[#442a22] flex items-center gap-0.5"
                    >
                      <span>기록지 보기</span>
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Pop up detailing card */}
      <AnimatePresence>
        {selectedBread && (
          <BreadDetailsModal
            bread={selectedBread}
            onClose={() => setSelectedBread(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
