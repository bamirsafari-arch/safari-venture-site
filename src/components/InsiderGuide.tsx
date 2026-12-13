import { useState } from "react";
import { Plane, Car, Check, ArrowRight, Star, MapPin } from "lucide-react";
import { Reveal } from "./Reveal";
import { Link } from "@tanstack/react-router";

// The new images you requested
import bamir26 from "@/assets/bamir26.jpeg"; // Assuming road
import bamir27 from "@/assets/bamir27.jpeg"; // Assuming flight

// Fallback images for the guide
import maasaiMara from "@/assets/b25.jpeg";
import amboseli from "@/assets/amboseli .jpeg";
import lewa from "@/assets/lewa .jpeg";
import samburu from "@/assets/soroi larsen .jpeg";
import meru from "@/assets/meru .jpeg";

const INSIDER_DESTINATIONS = [
  {
    name: "Maasai Mara",
    tag: "The Great Migration",
    img: maasaiMara,
    desc: "Expressive grasslands where herds gather and predators prowl. Witness the dramatic Mara River crossings past crocodiles.",
    highlight: "July - Sept: Migration",
    id: "maasai-mara-classic"
  },
  {
    name: "Amboseli",
    tag: "Elephants & Kilimanjaro",
    img: amboseli,
    desc: "Elephants walking beneath the snow-capped cone of Kilimanjaro — a timeless image. Incredible views and close elephant encounters.",
    highlight: "2 Nights Recommended",
    id: "amboseli-tsavo-west"
  },
  {
    name: "Laikipia & Mt Kenya",
    tag: "Private Conservancies",
    img: lewa,
    desc: "Lewa, Ol Pejeta, Borana, Loisaba. See Grevy's zebra, track rhinos on foot, ride camels, and sleep in Loisaba's famous Star Beds.",
    highlight: "Rhino Tracking",
    id: "lewa-samburu-meru"
  },
  {
    name: "Samburu & Kalepo",
    tag: "Warrior Culture",
    img: samburu,
    desc: "Safari from a bygone era — remote, serene, and exclusive. Walk with Samburu warriors and connect with the land and its people.",
    highlight: "Exclusive & Remote",
    id: "kalepo-samburuland"
  },
  {
    name: "Aberdare",
    tag: "Forest & Waterfalls",
    img: meru,
    desc: "Lush highlands, waterfalls, and forest wildlife — a magical contrast to the savannah. Watch elephants from the famous Ark lodge.",
    highlight: "Tree Hotels",
    id: "aberdare-olpejeta-samburu"
  },
];

const MONTHS = [
  { m: "Jan/Feb", t: "Premium Dry", d: "Best game viewing" },
  { m: "Mar", t: "Quiet Season", d: "No crowds" },
  { m: "Apr/May", t: "Green Season", d: "Wilderness to yourself" },
  { m: "Jun", t: "Lush", d: "Alive, no rain" },
  { m: "Jul/Aug", t: "Peak", d: "Migration crossings" },
  { m: "Sep/Oct", t: "Superb", d: "Excellent conditions" },
  { m: "Nov/Dec", t: "Short Rains", d: "Mostly good" },
];

export function InsiderGuide() {
  const [travelMode, setTravelMode] = useState<"flight" | "road">("flight");
  const [activeGuide, setActiveGuide] = useState(0);

  return (
    <div className="bg-[#F8F5EF]">
      {/* ─────────────────────────────────────────────────────────────
          BLOCK 1: FLY VS ROAD TOGGLE
      ───────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center mb-12">
            <div className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C6A15B] mb-3">
              100% Private Safaris
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-[#142B2B]">
              Your Safari. Your Pace. <span className="italic text-[#C6A15B]">Your Way.</span>
            </h2>
            <p className="text-[#142B2B]/60 mt-4 max-w-2xl mx-auto text-lg">
              No sharing with strangers. No fixed group schedules. Travel at your own pace with your own expert guide.
            </p>
          </div>
        </Reveal>

        {/* Toggle Switch */}
        <div className="flex justify-center mb-10">
          <div className="bg-white p-1.5 rounded-full shadow-sm border border-[#142B2B]/10 inline-flex relative">
            <button
              onClick={() => setTravelMode("road")}
              className={`relative z-10 flex items-center gap-2 px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                travelMode === "road" ? "text-white" : "text-[#142B2B]/60 hover:text-[#142B2B]"
              }`}
            >
              <Car className="w-4 h-4" /> By Road
            </button>
            <button
              onClick={() => setTravelMode("flight")}
              className={`relative z-10 flex items-center gap-2 px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                travelMode === "flight" ? "text-white" : "text-[#142B2B]/60 hover:text-[#142B2B]"
              }`}
            >
              <Plane className="w-4 h-4" /> By Flight
            </button>
            {/* Sliding Background */}
            <div
              className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-[#142B2B] rounded-full transition-transform duration-300 ease-in-out ${
                travelMode === "flight" ? "translate-x-[calc(100%+6px)]" : "translate-x-0"
              }`}
            />
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-[2rem] shadow-xl border border-[#142B2B]/5 overflow-hidden grid lg:grid-cols-2">
          <div className="relative h-[300px] lg:h-auto overflow-hidden">
            <img
              src={travelMode === "road" ? bamir26 : bamir27}
              alt={travelMode === "road" ? "Private 4x4 Land Cruiser" : "Private Safari Flight"}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-[#142B2B] uppercase tracking-wider">
              {travelMode === "road" ? "Private 4x4 Land Cruiser" : "45-Minute Flight"}
            </div>
          </div>

          <div className="p-10 md:p-14 flex flex-col justify-center">
            {travelMode === "flight" ? (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-3xl font-display font-bold text-[#142B2B] mb-4">Private Safaris by Flight</h3>
                <p className="text-[#142B2B]/70 leading-relaxed mb-6">
                  Fly from Nairobi to the wilderness in just 45 to 60 minutes. Save time, avoid long drives, and land directly at your camp. Perfect for luxury travelers, honeymooners, and short holidays. You can easily combine destinations by air.
                </p>
                <div className="mb-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#142B2B]/50 mb-2">Popular by Flight</div>
                  <div className="flex flex-wrap gap-2">
                    {["Maasai Mara", "Lewa", "Borana", "Loisaba", "Kalepo", "Samburu", "Amboseli"].map((loc) => (
                      <span key={loc} className="bg-[#C6A15B]/10 text-[#142B2B] px-3 py-1 rounded-md text-sm font-medium">{loc}</span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-3xl font-display font-bold text-[#142B2B] mb-4">Private Safaris by Road</h3>
                <p className="text-[#142B2B]/70 leading-relaxed mb-6">
                  Travel in a comfortable private 4x4 Land Cruiser with a pop-up roof for excellent game viewing. Stop for photos when you want, stay longer at a lion sighting, and enjoy unlimited game drives. Best for families, couples, and photographers.
                </p>
                <div className="mb-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#142B2B]/50 mb-2">Popular by Road</div>
                  <div className="flex flex-wrap gap-2">
                    {["Maasai Mara", "Amboseli", "Lake Nakuru", "Tsavo East/West", "Nairobi NP", "Lake Naivasha"].map((loc) => (
                      <span key={loc} className="bg-[#C6A15B]/10 text-[#142B2B] px-3 py-1 rounded-md text-sm font-medium">{loc}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Shared Checklist */}
            <div className="pt-6 border-t border-[#142B2B]/10">
              <div className="text-xs font-bold uppercase tracking-wider text-[#142B2B]/50 mb-3">Why Choose BAMIR</div>
              <ul className="grid grid-cols-2 gap-y-2 text-sm text-[#142B2B]/80 font-medium">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#C6A15B]" /> 100% Private</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#C6A15B]" /> Expert Guides</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#C6A15B]" /> Tailor-Made</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#C6A15B]" /> Complete Service</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          BLOCK 2: INSIDER'S GUIDE (Split Screen)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#142B2B] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          
          <Reveal>
            <div className="mb-16">
              <div className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C6A15B] mb-3">The Insider's Guide</div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
                Why Kenya is <span className="italic text-[#C6A15B]">Different.</span>
              </h2>
              <p className="text-white/60 mt-4 max-w-xl text-lg">
                Kenya is East Africa's safari pioneer. Visit our five favourites and it feels like five safaris in one.
              </p>
            </div>
          </Reveal>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left Side: Interactive List */}
            <div className="space-y-2">
              {INSIDER_DESTINATIONS.map((dest, idx) => (
                <div 
                  key={dest.name}
                  onClick={() => setActiveGuide(idx)}
                  onMouseEnter={() => setActiveGuide(idx)}
                  className={`group cursor-pointer p-6 rounded-2xl transition-all duration-300 border ${
                    activeGuide === idx 
                      ? "bg-white/10 border-[#C6A15B]/30" 
                      : "bg-transparent border-white/5 hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-start gap-6">
                    <div className={`text-xl font-display font-bold transition-colors ${activeGuide === idx ? "text-[#C6A15B]" : "text-white/30"}`}>
                      0{idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-bold text-[#C6A15B] uppercase tracking-wider mb-1">
                        {dest.tag}
                      </div>
                      <h3 className={`text-2xl font-display font-bold mb-2 transition-colors ${activeGuide === idx ? "text-white" : "text-white/70"}`}>
                        {dest.name}
                      </h3>
                      
                      {/* Expandable Description (Only shows on active) */}
                      <div className={`grid transition-all duration-500 ease-in-out ${activeGuide === idx ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                        <div className="overflow-hidden">
                          <p className="text-white/60 text-sm leading-relaxed pt-2 pb-4">
                            {dest.desc}
                          </p>
                          <Link 
                            to="/tours/$tourId"
                            params={{ tourId: dest.id }}
                            className="inline-flex items-center gap-2 text-[#C6A15B] text-sm font-bold hover:text-white transition-colors"
                          >
                            Explore {dest.name} <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side: Sticky Image Display */}
            <div className="relative h-[400px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl hidden lg:block">
              {INSIDER_DESTINATIONS.map((dest, idx) => (
                <img
                  key={dest.name}
                  src={dest.img}
                  alt={dest.name}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                    activeGuide === idx ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
                />
              ))}
              
              {/* Image Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center z-20">
                <div className="bg-[#142B2B]/80 backdrop-blur-md border border-white/10 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C6A15B]" />
                  {INSIDER_DESTINATIONS[activeGuide].highlight}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          BLOCK 3: BEST TIME TO VISIT (TIMELINE)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-[#142B2B] mb-4">
              Best Time to Visit Kenya
            </h2>
            <p className="text-[#142B2B]/60 max-w-2xl mx-auto text-lg">
              Every month offers a different magic. From premium dry season game viewing to the lush green season.
            </p>
          </div>
        </Reveal>

        {/* Horizontal Timeline */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-16">
          {MONTHS.map((item, idx) => (
            <Reveal key={idx} delay={idx * 50}>
              <div className="bg-white border border-[#142B2B]/10 rounded-2xl p-4 text-center hover:border-[#C6A15B] hover:shadow-lg transition-all group cursor-default">
                <div className="text-lg font-display font-bold text-[#142B2B] group-hover:text-[#C6A15B] transition-colors">
                  {item.m}
                </div>
                <div className="text-xs font-bold text-[#C6A15B] uppercase tracking-wider mt-1 mb-2">
                  {item.t}
                </div>
                <div className="text-[11px] text-[#142B2B]/60 leading-tight">
                  {item.d}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* The Bold Quote */}
        <Reveal>
          <div className="relative bg-[#142B2B] rounded-[2rem] p-10 md:p-16 text-center overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#C6A15B] rounded-full blur-[100px] opacity-20" />
            <div className="relative z-10">
              <Star className="w-8 h-8 text-[#C6A15B] mx-auto mb-6 fill-[#C6A15B]" />
              <h3 className="text-2xl md:text-4xl font-display italic text-white leading-relaxed max-w-4xl mx-auto">
                "We don't subscribe to best months to visit. The best time to visit Kenya is <span className="text-[#C6A15B]">now.</span> You will be traveling during one of those sweet times that happen very rarely around the world."
              </h3>
              <div className="mt-8 text-[#C6A15B] font-bold tracking-widest uppercase text-sm">
                — BAMIR Safaris
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}