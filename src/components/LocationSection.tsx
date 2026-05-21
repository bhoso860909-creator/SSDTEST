/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { MapPin, Clock, Phone, Map, ExternalLink } from "lucide-react";
import { MAP_IMAGE } from "../data";

export default function LocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText("대전광역시 중구 대종로480번길 15");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="visit-us"
      className="py-20 bg-[#fdf9f0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Content Layout Box */}
        <div className="bg-[#f1eee5] border border-[#827470]/25 rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch">
          
          {/* Left Block (Address & Details - Covers 6 grid columns on lg) */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#944a00] uppercase block mb-3 font-sans">
                LOCATION & VISIT
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#442a22] font-black tracking-tight mb-6">
                대전의 문화, 성심당 본점
              </h2>
              <p className="font-sans text-neutral-700 text-sm sm:text-base leading-relaxed mb-10 font-light">
                대전의 원도심, 은행동의 중심을 오랜 시간 묵묵히 지켜온 성심당 본점입니다. 
                언제나 빵 굽는 고소하고 향긋한 웃음 섞인 향기로 가득 찬 이 소중한 자리에서, 
                대전을 찾아주시는 많은 오키드 이웃분들께 대전의 정직하고 따사로운 정을 손수 전해드립니다.
              </p>

              {/* Information Contacts */}
              <div className="space-y-6 mb-10 font-sans">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-[#442a22] text-[#fdf9f0] rounded-xl flex items-center justify-center shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#827470] tracking-widest uppercase mb-1">
                      매장 주소
                    </h4>
                    <p className="text-[#442a22] text-sm sm:text-base font-medium">
                      대전광역시 중구 대종로480번길 15 (은행동 145)
                    </p>
                    <button
                      onClick={handleCopyAddress}
                      className="text-xs text-[#944a00] hover:text-[#442a22] hover:underline mt-1 font-semibold block"
                    >
                      {copied ? "✓ 주소가 복사되었습니다" : "주소 복사하기"}
                    </button>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-[#442a22] text-[#fdf9f0] rounded-xl flex items-center justify-center shadow-sm">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#827470] tracking-widest uppercase mb-1">
                      영업 시간
                    </h4>
                    <p className="text-[#442a22] text-sm sm:text-base font-medium">
                      매일 08:00 - 22:00 (연중무휴)
                    </p>
                    <span className="text-[11px] text-neutral-500 mt-0.5 block">
                      * 주말 및 공휴일의 경우 대기 시간 변동이 있을 수 있습니다.
                    </span>
                  </div>
                </div>

                {/* Tel */}
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-[#442a22] text-[#fdf9f0] rounded-xl flex items-center justify-center shadow-sm">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#827470] tracking-widest uppercase mb-1">
                      고객 센터
                    </h4>
                    <p className="text-[#442a22] text-sm sm:text-base font-medium hover:underline">
                      <a href="tel:1588-8069">1588-8069</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-6 border-t border-[#827470]/15 flex flex-wrap gap-4">
              <button
                onClick={() => {
                  window.open("https://map.naver.com/v5/search/%EC%84%B1%EC%8B%AC%EB%BB%85%20%EB%B3%B8%EC%BB%A8", "_blank");
                }}
                className="flex items-center space-x-2 bg-[#944a00] hover:bg-[#442a22] text-[#fdf9f0] font-semibold text-xs py-3.5 px-6 rounded-xl transition-all duration-300 shadow shadow-[#442a22]/10"
              >
                <Map className="w-4 h-4" />
                <span>네이버 지도로 길 찾기</span>
                <ExternalLink className="w-3 h-3 text-white/70" />
              </button>
              <button
                onClick={() => {
                  window.open("https://map.kakao.com/?q=%EC%84%B1%EC%8B%AC%EB%BB%85+%EB%B3%B8%EC%BB%A8", "_blank");
                }}
                className="flex items-center space-x-2 border border-[#827470]/40 hover:bg-white/10 text-[#442a22] text-xs font-semibold py-3.5 px-6 rounded-xl transition-colors"
              >
                <span>카카오맵으로 보기</span>
              </button>
            </div>
          </div>

          {/* Right Block (Visual Map Illustration - Covers 6 grid columns on lg) */}
          <div className="lg:col-span-6 relative bg-white min-h-[350px] lg:min-h-full flex items-center justify-center p-8 border-t lg:border-t-0 lg:border-l border-[#827470]/15">
            {/* Map wrapper frame */}
            <div className="relative w-full h-full max-w-lg aspect-square border border-[#827470]/10 rounded-2xl overflow-hidden shadow-inner group">
              <img
                src={MAP_IMAGE}
                alt="대전을 품은 성심당 일러스트 지도"
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-stone-900/5 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />

              {/* Floating Map Pin Badge mimicking the mockup map label */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 border border-[#fc8f34]/30 py-3.5 px-6 rounded-xl shadow-lg blur-xs backdrop-blur-md group-hover:blur-none group-hover:scale-105 transition-all duration-500 text-center pointer-events-none">
                <MapPin className="w-6 h-6 text-[#944a00] mx-auto mb-1.5 animate-bounce" />
                <h5 className="font-serif text-sm font-bold text-[#442a22]">
                  Daejeon Main Store
                </h5>
                <span className="text-[10px] font-sans text-[#827470] tracking-wider block mt-0.5">
                  성심당 본점 (은행동)
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
