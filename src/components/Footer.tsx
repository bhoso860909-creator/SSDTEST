/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Github, Heart, Share2, Award } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1c1c17] text-[#fdf9f0] border-t border-[#442a22]/30 py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Foot top block */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-white/10">
          
          {/* Logo brand */}
          <div>
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-[#944a00] flex items-center justify-center border border-white/10">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="w-4.5 h-4.5 text-white"
                  strokeWidth="1.5"
                >
                  <path d="M12 4C9 4 5 5.5 4 8C3 10.5 4.5 12.5 7.5 12.5" strokeLinecap="round" />
                  <path d="M12 4C15 4 19 5.5 20 8C21 10.5 19.5 12.5 16.5 12.5" strokeLinecap="round" />
                  <path d="M17.5 13.5C20.5 13.5 21 16.5 20.5 18C20 19.5 18.5 20 16.5 20C12.5 20 11.5 20 7.5 20" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-serif text-xl font-bold tracking-tight">
                기억하는 성심당
              </span>
            </div>
            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed font-light">
              성심당은 단지 빵을 파는 비즈니스가 아닌, 빵을 매개로 이웃을 품고 대전의 자부심을 노래하는 문화가 되고자 합니다.
            </p>
          </div>

          {/* Quick links inside footer */}
          <div className="flex flex-wrap gap-x-8 gap-y-4 text-xs font-semibold tracking-wide text-neutral-300">
            <a href="#our-story" className="hover:text-white transition-colors">
              Our Story
            </a>
            <a href="#best-bread" className="hover:text-white transition-colors">
              Best Bread
            </a>
            <a href="#visit-us" className="hover:text-white transition-colors">
              Location / Map
            </a>
            <button
              onClick={() => alert("밀가루 두 봉지에서 피어난 60여 년의 은혜, 늘 감사드립니다.")}
              className="hover:text-white transition-colors text-left"
            >
              성심당 신조
            </button>
          </div>

          {/* Social share icons */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => alert("성심당 아카이브 웹 링크가 클립보드에 복사되었습니다.")}
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-white/5"
              aria-label="공유하기"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => alert("오직 대전에서만, 성심당 본부 라이크가 전송되었습니다.")}
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#944a00] flex items-center justify-center transition-colors border border-white/5"
              aria-label="찜하기"
            >
              <Heart className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Foot bottom block (Copyright & credits) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-10 text-[11px] text-neutral-400">
          <div>
            <p>© {currentYear} Sungsimdang. All Rights Reserved. Since 1956, Daejeon, Korea.</p>
            <p className="mt-1 text-neutral-500 font-light scale-95 origin-left">
              본 웹사이트는 1956년부터 시작된 성심당 본점을 기억하고 헌정하는 아카이브 기념 벤치마크용 데모 프로젝트입니다.
            </p>
          </div>
          
          <div className="flex items-center gap-1.5 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10 text-[10px] text-neutral-300">
            <Award className="w-3.5 h-3.5 text-[#fc8f34]" />
            <span>대한민국 대표 백년소상공인 성심당</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
