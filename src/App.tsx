/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HistoryBento from "./components/HistoryBento";
import Timeline from "./components/Timeline";
import BreadSection from "./components/BreadSection";
import LocationSection from "./components/LocationSection";
import Footer from "./components/Footer";

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-[#fdf9f0] min-h-screen font-sans text-[#1c1c17] relative antialiased selection:bg-[#944a00]/20 selection:text-[#442a22]">
      {/* Navigation Header */}
      <Header />

      {/* Hero Header Area */}
      <Hero />

      {/* History & Philosophy Bento */}
      <HistoryBento />

      {/* Historical Milestones Interactive Timeline */}
      <Timeline />

      {/* Signature Breads Catalog & Story Popup details */}
      <BreadSection />

      {/* Location Map and Contacts Details section */}
      <LocationSection />

      {/* Footer Closing elements */}
      <Footer />

      {/* Decorative Back to Top Float Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 bg-[#442a22] text-[#fdf9f0] hover:bg-[#944a00] p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 focus:outline-none"
          title="위로 이동"
          id="back-to-top-btn"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

