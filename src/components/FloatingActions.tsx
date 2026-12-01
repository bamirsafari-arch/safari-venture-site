import { MessageCircle } from "lucide-react";

const WHATSAPP = "+254725957050";

// ✅ CRITICAL: This must be a NAMED export (export function), not a default export
export function FloatingActions() {
  const wa = `https://wa.me/${WHATSAPP.replace(/\D/g, "")}?text=${encodeURIComponent("Hi BAMIR, I'm interested in a safari kindly provide more details!")}`;

  return (
    <>
      {/* WHATSAPP FLOATING BUTTON (Bottom Left) */}
      <div className="fixed bottom-6 left-6 z-40 flex items-center group">
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl shadow-emerald-500/30 hover:scale-110 transition-all duration-300"
        >
          <span className="absolute top-0 right-0 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>
          <MessageCircle className="w-7 h-7" />
        </a>
        
        {/* Tooltip */}
        <div className="absolute left-16 ml-2 px-3 py-1.5 bg-[#142B2B] text-white text-xs font-semibold rounded-lg shadow-lg opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap">
          Chat with us
          <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-[#142B2B] rotate-45" />
        </div>
      </div>
    </>
  );
}