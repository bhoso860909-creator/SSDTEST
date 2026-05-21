/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { X, Award, Coffee, BookOpen, Leaf } from "lucide-react";
import { motion } from "motion/react";
import { BreadItem } from "../types";

interface BreadDetailsModalProps {
  bread: BreadItem;
  onClose: () => void;
}

export default function BreadDetailsModal({ bread, onClose }: BreadDetailsModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop with click fallback */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-[#1c1c17]/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal content body */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: "spring", damping: 25, stiffness: 350 }}
        className="relative bg-[#fdf9f0] border border-[#827470]/30 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto z-10 font-sans"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-[#442a22] hover:text-[#944a00] hover:bg-[#f1eee5] rounded-full transition-colors"
          aria-label="닫기"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Modal Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0 overflow-hidden rounded-2xl">
          
          {/* Image panel (Left hand side) */}
          <div className="md:col-span-5 relative bg-neutral-950 h-64 md:h-full md:min-h-[420px]">
            <img
              src={bread.image}
              alt={bread.name}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 md:bg-gradient-to-r md:from-transparent md:to-black/30" />
            
            {/* Custom tags & floating metadata */}
            <div className="absolute bottom-4 left-4 text-white z-10">
              {bread.badge && (
                <span className="inline-block bg-[#944a00] text-white text-[10px] font-bold px-2 py-1 rounded tracking-wider uppercase mb-2 shadow">
                  {bread.badge}
                </span>
              )}
              <h3 className="font-serif text-2xl font-bold leading-tight">{bread.name}</h3>
              <p className="text-white/80 text-xs tracking-wide">{bread.englishName}</p>
            </div>
          </div>

          {/* Details panel (Right hand side) */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Header Details */}
              <div className="flex items-center justify-between border-b border-[#ece8df] pb-4 mb-5">
                <span className="font-serif text-sm font-bold text-[#944a00]">
                  출시연도: {bread.launchYear}년
                </span>
                <span className="font-sans text-xl font-black text-[#442a22]">
                  ₩{bread.price.toLocaleString()}
                </span>
              </div>

              {/* Tag Badges */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {bread.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#f1eee5] border border-[#827470]/20 text-[#504441] text-xs font-medium px-2.5 py-1 rounded"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* History Narrative */}
              <div className="mb-6">
                <div className="flex items-center space-x-2 text-[#442a22] font-serif font-bold text-sm mb-2">
                  <BookOpen className="w-4 h-4 text-[#944a00]" />
                  <span>아카이브 기원 및 역사</span>
                </div>
                <p className="text-neutral-700 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                  {bread.history}
                </p>
              </div>

              {/* Ingredients List */}
              <div className="mb-6">
                <div className="flex items-center space-x-2 text-[#442a22] font-serif font-bold text-sm mb-2.5">
                  <Leaf className="w-4 h-4 text-[#944a00]" />
                  <span>핵심 원재료</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {bread.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="bg-[#fdf9f0] border border-[#827470]/30 text-[#442a22] text-[11px] font-semibold px-2 py-0.5 rounded-full"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pairing Tips */}
              <div className="mb-2">
                <div className="flex items-center space-x-2 text-[#442a22] font-serif font-bold text-sm mb-2">
                  <Coffee className="w-4 h-4 text-[#944a00]" />
                  <span>가장 맛있는 추천 궁합</span>
                </div>
                <p className="text-neutral-700 text-xs sm:text-sm leading-relaxed italic bg-[#f1eee5]/40 p-3 rounded-lg border border-[#827470]/10">
                  {bread.pairing}
                </p>
              </div>
            </div>

            {/* Bottom buttons */}
            <div className="mt-8 pt-4 border-t border-[#ece8df] flex justify-end gap-3">
              <button
                onClick={onClose}
                className="bg-[#442a22] hover:bg-[#1c1c17] text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition-colors duration-200"
              >
                기록 확인 완료
              </button>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
