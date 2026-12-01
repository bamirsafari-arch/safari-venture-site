import { useState, useEffect } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { useQuoteModal } from "./QuoteModal";

export function FloatingQuoteButton() {
  const { open } = useQuoteModal();
  const [showIntro, setShowIntro] = useState(false);
  const [hasShownIntro, setHasShownIntro] = useState(false);

  useEffect(() => {
    if (!hasShownIntro) {
      const timer = setTimeout(() => setShowIntro(true), 1000);
      const hideTimer = setTimeout(() => {
        setShowIntro(false);
        setHasShownIntro(true);
      }, 7000);
      return () => {
        clearTimeout(timer);
        clearTimeout(hideTimer);
      };
    }
  }, [hasShownIntro]);

  return (
    <>
      <div
        className={`fixed bottom-28 right-6 z-50 transition-all duration-500 ${
          showIntro ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <div className="bg-white text-[#142B2B] text-sm font-semibold px-4 py-3 rounded-2xl shadow-xl border border-[#C6A15B]/30 relative">
          Planning an African adventure? ✨
          <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-b border-r border-[#C6A15B]/30 rotate-45" />
        </div>
      </div>

      <button
        onClick={() => open()}
        className="fixed bottom-6 right-6 z-50 group flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#C6A15B] text-[#18352D] font-bold shadow-2xl shadow-[#C6A15B]/40 hover:scale-105 transition-transform duration-300"
        style={{ animation: "float 3s ease-in-out infinite, breath 2.5s ease-in-out infinite" }}
      >
        <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
          <div
            className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"
            style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)" }}
          />
        </div>

        <div className="relative z-10 flex items-center justify-center w-6 h-6">
          <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
          <div className="absolute -top-2 -right-2 w-3 h-3 rounded-full bg-[#18352D] flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B] animate-pulse" />
          </div>
        </div>

        <span className="relative z-10 tracking-wide uppercase text-sm">Get a Quote</span>
        <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
      </button>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes breath {
          0%, 100% { box-shadow: 0 0 15px 0px rgba(198, 161, 91, 0.4); }
          50% { box-shadow: 0 0 25px 8px rgba(198, 161, 91, 0.6); }
        }
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </>
  );
}