import { createContext, useContext, useState, ReactNode } from "react";
import { X, ArrowRight, MessageCircle } from "lucide-react";

// ─────────────────────────────────────────────────────────────────────
// 1. CONTEXT
// ─────────────────────────────────────────────────────────────────────
type QuoteContextType = {
  open: (tourName?: string) => void;
  close: () => void;
};

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

export function useQuoteModal() {
  const context = useContext(QuoteContext);
  if (!context) throw new Error("useQuoteModal must be used within QuoteProvider");
  return context;
}

// ─────────────────────────────────────────────────────────────────────
// 2. PROVIDER & PANEL
// ─────────────────────────────────────────────────────────────────────
export function QuoteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefilledTour, setPrefilledTour] = useState("");

  const open = (tourName?: string) => {
    setPrefilledTour(tourName || "");
    setIsOpen(true);
  };
  
  const close = () => setIsOpen(false);

  return (
    <QuoteContext.Provider value={{ open, close }}>
      {children}
      
      {/* SLIDE-OUT PANEL */}
      <div 
        className={`fixed inset-0 z-[100] transition-opacity duration-400 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={close}
        />

        {/* Panel */}
        <div 
          className={`absolute top-0 right-0 h-full w-full max-w-md bg-[#F8F5EF] shadow-2xl transition-transform duration-400 ease-out flex flex-col ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[#142B2B]/10 bg-white">
            <div>
              <div className="text-xs uppercase tracking-wider text-[#C6A15B] font-bold mb-1">Plan Your Journey</div>
              <h2 className="font-display font-bold text-2xl text-[#142B2B]">Let's Plan Your Adventure</h2>
            </div>
            <button 
              onClick={close}
              className="w-10 h-10 rounded-full bg-[#F8F5EF] flex items-center justify-center text-[#142B2B] hover:bg-[#C6A15B] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Form Area */}
          <div className="flex-1 overflow-y-auto p-6">
            <p className="text-sm text-[#142B2B]/60 mb-6">
              Tell us a little about your dream African adventure. We'll help make it happen.
            </p>

            {/* FORM */}
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); close(); }}>
              <div>
                <label className="block text-xs font-bold text-[#142B2B] mb-1">Full Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl bg-white border border-[#142B2B]/10 focus:outline-none focus:border-[#C6A15B]" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#142B2B] mb-1">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl bg-white border border-[#142B2B]/10 focus:outline-none focus:border-[#C6A15B]" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#142B2B] mb-1">Destination (Optional)</label>
                <select defaultValue={prefilledTour} className="w-full px-4 py-3 rounded-xl bg-white border border-[#142B2B]/10 focus:outline-none focus:border-[#C6A15B]">
                  <option value="">I'm not sure yet</option>
                  <option value="Maasai Mara">Maasai Mara</option>
                  <option value="Amboseli">Amboseli</option>
                  <option value="Diani Beach">Diani Beach</option>
                  <option value="Lewa">Lewa</option>
                  <option value="Samburu">Samburu</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#142B2B] mb-1">Travel Date</label>
                  <input type="date" className="w-full px-4 py-3 rounded-xl bg-white border border-[#142B2B]/10 focus:outline-none focus:border-[#C6A15B]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#142B2B] mb-1">Travellers</label>
                  <input type="number" min="1" defaultValue="2" className="w-full px-4 py-3 rounded-xl bg-white border border-[#142B2B]/10 focus:outline-none focus:border-[#C6A15B]" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#142B2B] mb-1">Type of Experience</label>
                <select className="w-full px-4 py-3 rounded-xl bg-white border border-[#142B2B]/10 focus:outline-none focus:border-[#C6A15B]">
                  <option>Luxury Safari</option>
                  <option>Mid-Range Safari</option>
                  <option>Budget Safari</option>
                  <option>Honeymoon</option>
                  <option>Family Holiday</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#142B2B] mb-1">Additional Information</label>
                <textarea rows={3} className="w-full px-4 py-3 rounded-xl bg-white border border-[#142B2B]/10 focus:outline-none focus:border-[#C6A15B]" placeholder="Special requests, interests, etc."></textarea>
              </div>
              
              <button type="submit" className="w-full py-4 rounded-xl bg-[#C6A15B] text-[#142B2B] font-bold hover:bg-[#142B2B] hover:text-white transition-colors flex items-center justify-center gap-2 mt-4">
                Send My Request <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-[#142B2B]/10 text-center">
              <p className="text-sm text-[#142B2B]/60 mb-3">Prefer chatting?</p>
              <a href="https://wa.me/254725957050" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-[#25D366] hover:underline">
                <MessageCircle className="w-4 h-4" /> Contact us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </QuoteContext.Provider>
  );
}