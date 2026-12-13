import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { useQuoteModal } from "@/components/QuoteModal";
import { Users, Compass, Headphones, DollarSign, Star, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

import { HeroVideo } from "@/components/HeroVideo";
import { DestinationsGrid } from "@/components/DestinationsGrid";
import { InsiderGuide } from "@/components/InsiderGuide"; // ✅ Added Import

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BAMIR Safaris — Explore Africa Beyond Expectations" },
      { name: "description", content: "Kenyan-owned luxury safari company. Maasai Mara, Amboseli, Tsavo & Diani Beach. Custom quotes within 24 hours." },
    ],
  }),
  component: Home,
});

const WHY_CHOOSE = [
  { icon: Users, t: "Personalized Travel Experiences", d: "We design customized itineraries that match your interests, budget, and travel style." },
  { icon: Compass, t: "Local Expertise", d: "In-depth knowledge of Kenya and East Africa for authentic, off-the-beaten-path experiences." },
  { icon: Headphones, t: "Professional & Friendly Service", d: "Exceptional service from inquiry to the end of your journey." },
  { icon: DollarSign, t: "Competitive Pricing", d: "High-quality travel at fair, transparent prices with no hidden costs." },
];

const REVIEWS = [
  { quote: "The most transformative trip of our lives. BAMIR's guides treated us like family.", name: "Sarah & Tom", country: "🇺🇸 USA", stars: 5 },
  { quote: "Incredible attention to detail. We saw a leopard hunt on day one. Unforgettable.", name: "Marcus Klein", country: "🇩🇪 Germany", stars: 5 },
  { quote: "Worth every shilling. The lodges, the food, the wildlife — perfect.", name: "Amélie Laurent", country: "🇫🇷 France", stars: 5 },
];

function Home() {
  const { open } = useQuoteModal();
  
  return (
    <div className="bg-[#F8F5EF] min-h-screen">
      {/* 1. HERO VIDEO */}
      <HeroVideo />

      {/* 2. POPULAR DESTINATIONS GRID */}
      <DestinationsGrid />

      {/* 3. WHY CHOOSE US (Modern Editorial Layout) */}
      <section className="relative py-32 px-6 overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <img 
          src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=2400&q=80" 
          alt="Safari vehicle on the savannah" 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#0a1b1b]/95 via-[#142B2B]/90 to-[#142B2B]/80" />
        
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Editorial Text */}
          <Reveal>
            <div className="text-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-12 bg-[#C6A15B]" />
                <div className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C6A15B]">
                  Why Choose BAMIR
                </div>
              </div>
              <h2 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-8">
                Travel with <br />
                <span className="italic text-[#C6A15B]">absolute confidence.</span>
              </h2>
              <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-lg mb-8">
                We don't just plan trips — we craft transformative journeys. From the moment you inquire to the final sunset, our team is dedicated to creating unforgettable experiences, lasting memories, and lifelong connections to Africa.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-[#142B2B] bg-[#C6A15B]/20 flex items-center justify-center text-xs text-[#C6A15B] font-bold">
                      <Star className="w-4 h-4 fill-[#C6A15B]" />
                    </div>
                  ))}
                </div>
                <div className="text-sm text-white/70">
                  <span className="text-white font-bold">4.9/5</span> from 500+ travelers
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Side: Glassmorphism Cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            {WHY_CHOOSE.map(({ icon: Icon, t, d }, idx) => (
              <Reveal key={t} delay={idx * 100}>
                <div className="group relative rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-7 hover:bg-white/10 hover:border-[#C6A15B]/50 transition-all duration-500 hover:-translate-y-2">
                  {/* Glowing Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-[#C6A15B]/10 text-[#C6A15B] grid place-items-center mb-6 group-hover:bg-[#C6A15B] group-hover:text-[#142B2B] transition-all duration-500 shadow-lg shadow-transparent group-hover:shadow-[#C6A15B]/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-3 text-white group-hover:text-[#C6A15B] transition-colors">
                    {t}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* 4. INSIDER GUIDE (Fly/Road Toggle, Horizontal Scroll, Timeline) */}
      <InsiderGuide />

      {/* 5. TESTIMONIALS */}
      <Testimonials />

      {/* 6. SMALLER FINAL CTA */}
      <section className="relative py-16 px-6 overflow-hidden bg-[#142B2B]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=2400&q=80')] bg-cover bg-center opacity-20" />
        <div className="relative max-w-3xl mx-auto text-center text-white">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.4em] text-[#C6A15B] mb-4">Your story starts here</div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 leading-tight">
              Ready for your next <span className="italic text-[#C6A15B]">adventure?</span>
            </h2>
            <p className="text-white/80 mb-7 text-base max-w-xl mx-auto">
              Let's craft a safari that matches your dreams. No pressure, no spam — just a beautifully tailored plan.
            </p>
            <button onClick={() => open()} className="px-7 py-3 rounded-full bg-[#C6A15B] text-[#142B2B] font-bold text-base hover:scale-105 transition-transform inline-flex items-center justify-center gap-2 shadow-xl shadow-[#C6A15B]/20">
              Plan My Safari <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((p) => (p + 1) % REVIEWS.length), 6000); return () => clearInterval(t); }, []);
  return (
    <section className="py-28 px-6 bg-[#F8F5EF]">
      <div className="max-w-4xl mx-auto text-center">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C6A15B] mb-3">Travelers say</div>
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-14 text-[#142B2B]">
            Real stories. Real <span className="italic text-[#C6A15B]">journeys.</span>
          </h2>
        </Reveal>
        <Reveal>
          <div className="rounded-3xl bg-white p-10 md:p-14 shadow-xl relative min-h-70 flex flex-col justify-center border border-[#142B2B]/5">
            <div className="flex justify-center gap-1 mb-5">
              {Array.from({ length: REVIEWS[i].stars }).map((_, k) => <Star key={k} className="w-5 h-5 fill-[#C6A15B] text-[#C6A15B]" />)}
            </div>
            <p className="text-2xl md:text-3xl font-display italic mb-7 leading-relaxed text-[#142B2B]">"{REVIEWS[i].quote}"</p>
            <div className="font-semibold text-[#142B2B]">{REVIEWS[i].name} <span className="text-[#142B2B]/50 font-normal">— {REVIEWS[i].country}</span></div>
          </div>
          <div className="flex justify-center gap-2 mt-7">
            {REVIEWS.map((_, idx) => (
              <button key={idx} onClick={() => setI(idx)} aria-label={`Review ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${idx === i ? "bg-[#C6A15B] w-10" : "bg-[#142B2B]/20 w-2"}`} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}