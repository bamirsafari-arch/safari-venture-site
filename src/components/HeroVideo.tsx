import { useQuoteModal } from "./QuoteModal";
import { Link } from "@tanstack/react-router";

// Import the video directly so Vite bundles it correctly
import video1 from "@/assets/video1.mp4";

export function HeroVideo() {
  const { open } = useQuoteModal();

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover"
        // Add a fallback poster image just in case the video takes a second to load
        poster="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2400&q=80"
      >
        {/* Use the imported variable here */}
        <source src={video1} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-linear-to-t from-[#142B2B]/95 via-[#142B2B]/40 to-black/30" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 max-w-5xl mx-auto">
        <div className="text-xs uppercase tracking-[0.4em] text-[#C6A15B] mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          Kenyan-owned · Est. Nairobi
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-9xl font-display font-bold text-white leading-[1.1] mb-6 animate-in fade-in slide-in-from-bottom-6 duration-1000">
          BAMIR <span className="italic text-[#C6A15B]">Safaris</span>
        </h1>
        <p className="font-display text-[#C6A15B] text-2xl md:text-4xl italic mb-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
          Explore. Experience. Remember.
        </p>
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          Explore Africa Beyond Expectations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
          <Link to="/tours" className="px-8 py-4 rounded-full bg-[#C6A15B] text-[#142B2B] font-bold hover:scale-105 transition-transform shadow-xl shadow-[#C6A15B]/20">
            Explore Our Safaris
          </Link>
          <button onClick={() => open()} className="px-8 py-4 rounded-full border border-white/30 text-white font-bold hover:bg-white hover:text-[#142B2B] transition-all backdrop-blur-sm">
            Get a Quote
          </button>
        </div>
      </div>

      <a href="#story" className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors animate-bounce">
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll to Explore</span>
        <div className="w-px h-8 bg-white/30" />
      </a>
    </section>
  );
}