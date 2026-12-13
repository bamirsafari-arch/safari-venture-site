import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

// Import the images from your assets folder
import maasaiMara from "@/assets/b25.jpeg";
import amboseli from "@/assets/amboseli .jpeg";
import diani from "@/assets/diani 2.jpeg";
import lakeNakuru from "@/assets/lake nakuru lodge .jpeg";
import tsavoEast from "@/assets/tsavo east.jpeg";
import watamu from "@/assets/watamu.jpeg";
import lewa from "@/assets/lewa .jpeg";
import olpejeta from "@/assets/olpejeta .jpeg";
import samburu from "@/assets/soroi larsen .jpeg";
import borana from "@/assets/borana .jpeg";
import meru from "@/assets/meru .jpeg";
import kalepo from "@/assets/kalepo camp 1.jpeg";
import napaMara from "@/assets/napa mara .jpeg";

const DESTINATIONS = [
  { name: "Maasai Mara", img: maasaiMara, id: "maasai-mara-classic", desc: "The greatest wildlife show on earth." },
  { name: "Amboseli", img: amboseli, id: "amboseli-tsavo-west", desc: "Elephants beneath the snows of Kilimanjaro." },
  { name: "Diani Beach", img: diani, id: "diani-beach-escape", desc: "White sand, turquoise water, pure paradise." },
  { name: "Lake Nakuru", img: lakeNakuru, id: "lake-nakuru-flamingo", desc: "A pink lake rimmed with rhinos and flamingos." },
  { name: "Tsavo East/West", img: tsavoEast, id: "tsavo-east-west", desc: "Red elephants and the legendary Man-Eaters." },
  { name: "Watamu", img: watamu, id: "watamu-tree-house", desc: "Marine parks, coral reefs, and barefoot luxury." },
  { name: "Lewa", img: lewa, id: "lewa-samburu", desc: "A UNESCO World Heritage rhino sanctuary." },
  { name: "Ol Pejeta", img: olpejeta, id: "olpejeta-rhinos", desc: "The last northern white rhinos on earth." },
  { name: "Samburu", img: samburu, id: "samburu", desc: "Where the Special Five roam wild and free." },
  { name: "Borana", img: borana, id: "borana-walk-rhinos", desc: "Walk with rhinos in a private wilderness." },
  { name: "Meru National Park", img: meru, id: "meru-samburu-lewa", desc: "The birthplace of Elsa the lioness." },
  { name: "Kalepo", img: kalepo, id: "kalepo-samburuland", desc: "450,000 acres of untouched Samburu land." },
  { name: "Napa Mara", img: napaMara, id: "napa-mara", desc: "Maasai-owned luxury on the Talek River." },
];

export function DestinationsGrid() {
  // Initialize Embla Carousel with Auto-play
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center", skipSnaps: false },
    [Autoplay({ delay: 5000, stopOnMouseEnter: true, stopOnInteraction: false })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  return (
    <section className="py-24 bg-[#142B2B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <Reveal>
          <div className="text-center">
            <div className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C6A15B] mb-3">Top Destinations</div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white">
              Where Will Your <span className="italic text-[#C6A15B]">Story Begin?</span>
            </h2>
          </div>
        </Reveal>
      </div>

      {/* CAROUSEL CONTAINER */}
      <div className="relative max-w-[100vw] mx-auto group">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y -ml-4">
            {DESTINATIONS.map((dest, idx) => (
              <div 
                key={dest.name} 
                // The flex basis creates the "peek" effect on desktop
                className="flex-[0_0_100%] md:flex-[0_0_75%] lg:flex-[0_0_65%] min-w-0 pl-4"
              >
                <Link
                  to="/tours/$tourId"
                  params={{ tourId: dest.id }}
                  className={`group/card relative block rounded-3xl overflow-hidden h-[500px] md:h-[600px] transition-all duration-500 ${
                    idx === selectedIndex ? "opacity-100 scale-100" : "opacity-40 scale-95"
                  }`}
                >
                  <img
                    src={dest.img}
                    alt={dest.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover/card:scale-110"
                    loading="lazy"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1b1b] via-[#0a1b1b]/40 to-transparent opacity-80 group-hover/card:opacity-90 transition-opacity" />

                  {/* Content */}
                  <div className="absolute inset-x-0 bottom-0 p-8 md:p-12">
                    <div className="translate-y-4 group-hover/card:translate-y-0 transition-transform duration-500">
                      <div className="w-12 h-1 bg-[#C6A15B] mb-6" />
                      <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-3">
                        {dest.name}
                      </h3>
                      <p className="text-white/70 text-lg mb-8 max-w-md line-clamp-2">
                        {dest.desc}
                      </p>
                      <div className="inline-flex items-center gap-3 text-[#C6A15B] font-bold tracking-wide group-hover/card:text-white transition-colors">
                        Explore Destination 
                        <div className="w-10 h-10 rounded-full bg-[#C6A15B] text-[#142B2B] grid place-items-center">
                          <ArrowRight className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* NAVIGATION ARROWS (Hidden on Mobile) */}
        <button
          onClick={scrollPrev}
          className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-[#C6A15B] hover:text-[#142B2B] hover:scale-110 transition-all z-10 hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100"
          aria-label="Previous destination"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={scrollNext}
          className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-[#C6A15B] hover:text-[#142B2B] hover:scale-110 transition-all z-10 hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100"
          aria-label="Next destination"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* PAGINATION DOTS */}
      <div className="flex justify-center gap-2 mt-10">
        {DESTINATIONS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => scrollTo(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              idx === selectedIndex 
                ? "bg-[#C6A15B] w-10" 
                : "bg-white/20 w-2.5 hover:bg-white/40"
            }`}
          />
        ))}
      </div>

      {/* BOTTOM CTA */}
      <div className="max-w-7xl mx-auto px-6 mt-16 text-center">
        <Reveal>
          <Link 
            to="/tours" 
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold hover:bg-[#C6A15B] hover:text-[#142B2B] transition-all"
          >
            View All Destinations <ArrowRight className="w-5 h-5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}