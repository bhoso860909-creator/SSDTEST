/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, Heart, Award, Sparkles, TrendingUp } from "lucide-react";
import { STORIES } from "../data";

export default function Timeline() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  // Icon selector based on timeline year index
  const getTimelineIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Heart className="w-5 h-5 text-white" />;
      case 1:
        return <Award className="w-5 h-5 text-white" />;
      case 2:
        return <Sparkles className="w-5 h-5 text-white" />;
      case 3:
        return <Clock className="w-5 h-5 text-white" />;
      default:
        return <TrendingUp className="w-5 h-5 text-white" />;
    }
  };

  return (
    <section id="timeline-section" className="py-20 bg-[#f1eee5]/70 border-b border-[#ece8df]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-[#944a00] uppercase block mb-2 font-sans">
            HISTORICAL TIMELINE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#442a22] font-extrabold tracking-tight">
            성심당 대전역 앞 찐빵집에서 백년가게까지
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-neutral-600 font-sans max-w-xl mx-auto">
            밀가루 두 봉지에서 피어난 대전의 영광과 따뜻한 나눔의 기록들을 확인해보세요.
            년도를 클릭하시면 아카이브 상의 상세 설명을 볼 수 있습니다.
          </p>
          <div className="w-12 h-[2px] bg-[#944a00] mx-auto mt-4" />
        </div>

        {/* Milestone selectors (Horizontal bar for quick selection & focus) */}
        <div className="flex justify-center items-center gap-1.5 sm:gap-4 overflow-x-auto pb-6 mb-8 scrollbar-thin">
          {STORIES.map((milestone, idx) => (
            <button
              key={milestone.year}
              onClick={() => setActiveIdx(idx)}
              className={`flex-none font-serif text-base sm:text-lg font-bold px-4 py-2.5 rounded-full transition-all duration-300 relative ${
                activeIdx === idx
                  ? "bg-[#442a22] text-[#fdf9f0] shadow-md"
                  : "bg-white text-[#504441] border border-[#ece8df] hover:bg-[#ece8df]/40"
              }`}
            >
              <span className="relative z-10">{milestone.year}</span>
            </button>
          ))}
        </div>

        {/* Selected Milestone Detail Display */}
        <div className="max-w-4xl mx-auto mb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white border border-[#827470]/15 rounded-2xl p-8 sm:p-10 shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#944a00]/5 rounded-bl-full pointer-events-none" />
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-[#944a00] flex items-center justify-center shadow-md">
                    {getTimelineIcon(activeIdx)}
                  </div>
                  <div>
                    <span className="font-serif text-3xl sm:text-4xl font-extrabold text-[#944a00] tracking-tight">
                      {STORIES[activeIdx].year}
                    </span>
                    <span className="text-[10px] font-semibold text-[#827470] tracking-widest uppercase block mt-0.5">
                      Sungsimdang Milestone
                    </span>
                  </div>
                </div>
              </div>

              <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#442a22] mb-4">
                {STORIES[activeIdx].title}
              </h4>
              <p className="font-sans text-neutral-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {STORIES[activeIdx].description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Vertical Timeline Tree View */}
        <div className="relative border-l-2 border-[#827470]/20 max-w-3xl mx-auto pl-6 sm:pl-10 py-4 space-y-12">
          {STORIES.map((milestone, idx) => (
            <div
              key={`tree-${milestone.year}`}
              className="relative cursor-pointer group"
              onClick={() => setActiveIdx(idx)}
            >
              {/* Node pin */}
              <div
                className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                  activeIdx === idx
                    ? "bg-[#944a00] border-[#fdf9f0] scale-125 ring-4 ring-[#944a00]/10"
                    : "bg-[#fdf9f0] border-[#827470] group-hover:bg-[#827470]/30"
                }`}
              />
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                <span className="font-serif text-xl sm:text-2xl font-black text-[#944a00]">
                  {milestone.year}
                </span>
                <h5 className="font-serif text-base sm:text-lg font-bold text-[#442a22] group-hover:text-[#944a00] transition-colors duration-200">
                  {milestone.title}
                </h5>
              </div>
              <p className="mt-2 font-sans text-neutral-600 text-xs sm:text-sm leading-relaxed max-w-2xl line-clamp-2">
                {milestone.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
