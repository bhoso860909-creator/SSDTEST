/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { HERO_IMAGE } from "../data";

export default function Hero() {
  return (
    <section
      id="hero-section"
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#442a22] to-[#1c1c17] text-[#fdf9f0] pt-20"
    >
      {/* Background Image with elegant overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="성심당 튀김소보로 배경"
          className="w-full h-full object-cover object-center opacity-45 scale-105 filter blur-[1px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c17] via-transparent to-[#442a22]/80 z-10" />
        <div className="absolute inset-0 bg-black/30 z-10" />
      </div>

      {/* Content Container */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* 'SINCE 1956' Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-[#944a00] text-[#fdf9f0] px-4 py-1 rounded text-xs font-semibold tracking-widest uppercase mb-6 shadow-md border border-[#fc8f34]/30"
        >
          <span>SINCE 1956</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-6 leading-tight max-w-4xl"
        >
          기억하는 성심당
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-sans text-base sm:text-lg md:text-xl text-[#ece8df] max-w-2xl mb-10 leading-relaxed font-light drop-shadow"
        >
          1956년부터 시작된 대전의 마음을 굽습니다. <br className="hidden sm:inline" />
          대전의 문화가 된 한결같은 빵의 진심을 만나보세요.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#our-story"
            className="group w-full sm:w-auto flex items-center justify-center space-x-2 bg-[#fdf9f0] hover:bg-[#ece8df] text-[#442a22] font-semibold text-sm px-7 py-3.5 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <span>성심당 이야기 보기</span>
            <ArrowRight className="w-4 h-4 text-[#944a00] transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#best-bread"
            className="w-full sm:w-auto flex items-center justify-center border border-white/50 hover:border-white text-white hover:bg-white/10 text-sm font-semibold px-7 py-3.5 rounded-lg transition-colors duration-300"
          >
            시그니처 대표 빵
          </a>
        </motion.div>
      </div>

      {/* Downward Arrow Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center text-[#ece8df]/70 cursor-pointer hover:text-white transition-colors"
        onClick={() => {
          document.getElementById("our-story")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-[10px] font-sans tracking-widest font-semibold uppercase mb-1">
          Scroll Down
        </span>
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
}
