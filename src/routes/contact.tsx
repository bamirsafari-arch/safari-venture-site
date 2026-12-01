import { createFileRoute } from "@tanstack/react-router";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/Reveal";
import { Mail, Phone, MapPin, Clock, ShieldCheck, ChevronDown, MessageCircle, Star, Globe, Handshake, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Plan Your Safari — Contact & Quote | BAMIR Safaris" },
      { name: "description", content: "Tell us your travel details and we'll craft a personalized Kenyan safari itinerary within 24 hours." },
      { property: "og:title", content: "Plan Your Dream Safari" },
      { property: "og:description", content: "Personalized safari quotes within 24 hours." },
      { property: "og:image", content: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80" },
    ],
  }),
  component: Contact,
});

const FAQS = [
  { q: "How much does a safari cost?", a: "Safaris range from $200/night for mid-range to $1,500+/night for ultra-luxury. We tailor everything to your budget." },
  { q: "Can I customize the itinerary?", a: "Absolutely. Every quote we send is 100% customizable. We can add, remove, or swap any destination." },
  { q: "When should I book?", a: "For peak season (July-October), we recommend booking 6+ months in advance. For off-peak, 2-3 months is fine." },
];

function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. HERO – Flat bottom */}
      <section className="relative h-[60vh] min-h-[440px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2400&q=80" alt="" className="absolute inset-0 w-full h-full object-cover animate-kenburns" />
        <div className="absolute inset-0 bg-linear-to-t from-[#142B2B]/90 via-[#142B2B]/50 to-black/40" />
        <div className="relative h-full flex items-center justify-center text-center px-6">
          <div className="max-w-4xl">
            <div className="text-xs uppercase tracking-[0.4em] text-[#C6A15B] mb-5">Get a Quote · 24h response</div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white leading-[0.95]">
              Plan Your <span className="italic text-[#C6A15B]">Dream Safari.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/85 max-w-2xl mx-auto">Tell us your travel details — we'll create a personalized itinerary within 24 hours.</p>
          </div>
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <div className="bg-white border-b border-[#142B2B]/10 py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-center gap-6 md:gap-12 text-[#142B2B]/70 text-sm font-semibold">
          <span className="flex items-center gap-2"><Star className="w-4 h-4 text-[#C6A15B] fill-[#C6A15B]" /> TripAdvisor 5.0</span>
          <span className="flex items-center gap-2"><Globe className="w-4 h-4 text-[#C6A15B]" /> Kenya Tourism Board</span>
          <span className="flex items-center gap-2"><Handshake className="w-4 h-4 text-[#C6A15B]" /> SafariBookings Verified</span>
          <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#C6A15B]" /> 100% Secure</span>
        </div>
      </div>

      {/* 3. MAIN CONTENT (Form + Sidebar) */}
      <section className="py-24 px-6 bg-[#F8F5EF] relative overflow-hidden">
        <div className="absolute top-20 -right-20 w-80 h-80 rounded-full bg-[#C6A15B]/10 blur-3xl animate-float-slow" aria-hidden />
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_380px] gap-10 relative">
          
          {/* LEFT COLUMN: FORM */}
          <Reveal>
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-[#142B2B]/5">
              <QuoteForm />
            </div>

            {/* 4. WHAT HAPPENS NEXT TIMELINE */}
            <div className="mt-12 bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-[#142B2B]/5">
              <h3 className="font-display font-bold text-2xl text-[#142B2B] mb-8 text-center">What Happens Next?</h3>
              <div className="grid md:grid-cols-3 gap-6 relative">
                {/* Timeline Line (Desktop only) */}
                <div className="hidden md:block absolute top-8 left-[16%] right-[16%] h-0.5 bg-[#C6A15B]/30" />
                
                {[
                  { step: "01", title: "You Submit", desc: "Fill in the form with your travel details." },
                  { step: "02", title: "We Craft", desc: "Our local expert designs your itinerary within 24h." },
                  { step: "03", title: "You Explore", desc: "Review, tweak, and confirm your dream trip." }
                ].map((item, idx) => (
                  <div key={idx} className="relative text-center">
                    <div className="w-16 h-16 rounded-full bg-[#142B2B] text-[#C6A15B] font-display text-xl font-bold flex items-center justify-center mx-auto mb-4 relative z-10 shadow-lg">
                      {item.step}
                    </div>
                    <h4 className="font-bold text-[#142B2B] mb-2">{item.title}</h4>
                    <p className="text-sm text-[#142B2B]/60">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* RIGHT COLUMN: SIDEBAR */}
          <Reveal delay={150}>
            <aside className="space-y-6">
              
              {/* Talk to a human */}
              <div className="rounded-3xl bg-[#142B2B] text-white p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute -top-16 -right-10 w-44 h-44 rounded-full bg-[#C6A15B]/20 blur-3xl" aria-hidden />
                <div className="relative">
                  <h3 className="font-display font-bold text-2xl mb-5 text-[#C6A15B]">Talk to a human</h3>
                  <ul className="space-y-4 text-sm">
                    <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-[#C6A15B] shrink-0" /> info@bamirsafari.com</li>
                    <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-[#C6A15B] shrink-0" /> +254 725 957 050</li>
                    <li className="flex items-center gap-3"><MapPin className="w-4 h-4 text-[#C6A15B] shrink-0" /> Nairobi, Kenya</li>
                    <li className="flex items-center gap-3"><Clock className="w-4 h-4 text-[#C6A15B] shrink-0" /> Mon–Sat · 8am – 8pm EAT</li>
                  </ul>
                </div>
              </div>

              {/* 5. URGENT DIRECT CALL BOX */}
              <div className="rounded-3xl bg-white border border-[#C6A15B]/30 p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <h4 className="font-bold text-[#142B2B]">Planning on short notice?</h4>
                </div>
                <p className="text-sm text-[#142B2B]/60 mb-4">Call us directly and speak to a safari expert right now.</p>
                <a href="tel:+254725957050" className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#142B2B] text-white text-sm font-bold hover:bg-[#C6A15B] hover:text-[#142B2B] transition-colors">
                  <Phone className="w-4 h-4" /> Call +254 725 957 050
                </a>
              </div>

              {/* 6. MINI FAQ ACCORDION */}
              <div className="rounded-3xl bg-white border border-[#142B2B]/5 p-6 shadow-sm">
                <h4 className="font-display font-bold text-lg text-[#142B2B] mb-4">Quick Questions</h4>
                <div className="space-y-3">
                  {FAQS.map((faq, i) => (
                    <div key={i} className="border-b border-[#142B2B]/5 last:border-0 pb-3 last:pb-0">
                      <button 
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        className="w-full flex items-center justify-between text-left text-sm font-semibold text-[#142B2B] py-1"
                      >
                        {faq.q}
                        <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                      </button>
                      <div className={`text-xs text-[#142B2B]/60 mt-2 ${openFaq === i ? "block" : "hidden"}`}>
                        {faq.a}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why request a quote */}
              <div className="rounded-3xl bg-gradient-to-br from-[#C6A15B] to-amber-500 text-[#142B2B] p-8 shadow-2xl">
                <ShieldCheck className="w-10 h-10 mb-3" />
                <h3 className="font-display font-bold text-2xl mb-3">Why request a quote?</h3>
                <ul className="text-sm space-y-2">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> Free, personalized itinerary</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> Reply within 24 hours</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> No obligation, no spam</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> Local guides who know the terrain</li>
                </ul>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* 7. FLOATING WHATSAPP BUTTON */}
      <a 
        href="https://wa.me/254725957050" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-green-500 text-white font-bold shadow-2xl hover:scale-105 transition-transform"
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-white animate-ping" />
        </div>
        Prefer to chat? Click here
      </a>
    </>
  );
}