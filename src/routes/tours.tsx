import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { MapPin, Clock, ArrowRight, Compass, Building2, Search, Star, BedDouble, Map } from "lucide-react";
import { useState, useMemo } from "react";
import { DESTINATIONS_DATA, ACCOMMODATIONS_DATA } from "@/data/tours";

export const Route = createFileRoute("/tours")({
  head: () => ({
    meta: [
      { title: "Tours & Packages — BAMIR Safaris" },
      { name: "description", content: "Discover the magic of Africa with our curated safaris, beach escapes, and mountain adventures." },
    ],
  }),
  component: Tours,
});

const DESTINATION_CATEGORIES = [
  { id: "All", label: "All Destinations", icon: Map },
  { id: "Safari", label: "Wildlife Safaris", icon: Compass },
];

const ACCOMMODATION_CATEGORIES = [
  { id: "All", label: "All Stays", icon: BedDouble },
  { id: "Luxury", label: "Luxury Lodges", icon: Star },
  { id: "Mid-Range", label: "Mid-Range Camps", icon: Building2 },
];

function Tours() {
  const [mainTab, setMainTab] = useState<"destinations" | "accommodations">("destinations");
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const currentData = mainTab === "destinations" ? DESTINATIONS_DATA : ACCOMMODATIONS_DATA;
  const currentCategories = mainTab === "destinations" ? DESTINATION_CATEGORIES : ACCOMMODATION_CATEGORIES;

  const handleTabSwitch = (tab: "destinations" | "accommodations") => {
    setMainTab(tab);
    setFilter("All");
    setSearchQuery("");
  };

  const filteredItems = useMemo(() => {
    if (!currentData) return [];
    
    return currentData.filter((t) => {
      const matchesCategory = filter === "All" || t.category === filter;
      const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            t.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [currentData, filter, searchQuery]);

  // Extract the Maasai Mara for the Signature section
  const signatureTour = DESTINATIONS_DATA.find(t => t.id === "maasai-mara-classic");
  // The rest of the tours to display in the grid
  const gridItems = filteredItems.filter(t => t.id !== "maasai-mara-classic");

  return (
    <div className="bg-[#F8F5EF] min-h-screen">
      
      {/* 1. CINEMATIC HERO */}
      <section className="relative h-[60vh] min-h-100 flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2400&q=80" 
          alt="Safari" 
          className="absolute inset-0 w-full h-full object-cover animate-kenburns" 
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#142B2B]/90 via-[#142B2B]/40 to-black/30" />
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-[1.1] mb-6">
            Explore Our <span className="italic text-[#C6A15B]">World.</span>
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
            Choose your next adventure or find your perfect home in the wild.
          </p>
        </div>
      </section>

      {/* 2. MAIN TOGGLE */}
      <section className="sticky top-18 z-40 bg-[#F8F5EF]/95 backdrop-blur-xl border-b border-[#142B2B]/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-1 p-1 bg-white rounded-full shadow-sm border border-[#142B2B]/10 w-full lg:w-auto">
            <button
              onClick={() => handleTabSwitch("destinations")}
              className={`flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                mainTab === "destinations" ? "bg-[#142B2B] text-white shadow-md" : "text-[#142B2B]/60 hover:text-[#142B2B]"
              }`}
            >
              <Map className="w-4 h-4" /> Destinations
            </button>
            <button
              onClick={() => handleTabSwitch("accommodations")}
              className={`flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                mainTab === "accommodations" ? "bg-[#142B2B] text-white shadow-md" : "text-[#142B2B]/60 hover:text-[#142B2B]"
              }`}
            >
              <BedDouble className="w-4 h-4" /> Accommodations
            </button>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#142B2B]/50" />
            <input 
              type="text" 
              placeholder={`Search ${mainTab}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-full bg-white border border-[#142B2B]/10 focus:outline-none focus:border-[#C6A15B] text-sm shadow-sm"
            />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pb-4 flex items-center gap-2 overflow-x-auto scrollbar-hide">
          {currentCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                filter === cat.id 
                  ? "bg-[#C6A15B] text-[#142B2B]" 
                  : "bg-white text-[#142B2B]/70 hover:bg-[#C6A15B]/20"
              }`}
            >
              <cat.icon className="w-3.5 h-3.5" />
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* 3. CONTENT */}
      <section id="grid" className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* SIGNATURE DESTINATION BANNER (Only shows on Destinations tab) */}
          {mainTab === "destinations" && signatureTour && filter === "All" && searchQuery === "" && (
            <Reveal>
              <div className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px w-8 bg-[#C6A15B]" />
                  <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#C6A15B]">Signature Destination</span>
                </div>
                
                <a 
                  href={`/tours/${signatureTour.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl"
                >
                  <img 
                    src={signatureTour.image} 
                    alt={signatureTour.title} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#142B2B] via-[#142B2B]/40 to-transparent" />
                  
                  <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 flex flex-col md:flex-row items-end justify-between gap-6">
                    <div className="max-w-2xl text-white">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] mb-3 text-[#C6A15B]">
                        <MapPin className="w-4 h-4" /> {signatureTour.location}
                      </div>
                      <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-4">
                        {signatureTour.title}
                      </h2>
                      <p className="text-white/80 text-lg line-clamp-2">
                        {signatureTour.overview}
                      </p>
                    </div>
                    <div className="shrink-0">
                      <div className="px-8 py-4 rounded-full bg-[#C6A15B] text-[#142B2B] font-bold hover:bg-white transition-colors flex items-center gap-2 shadow-xl">
                        Explore This Destination <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </Reveal>
          )}

          {/* GRID */}
          {gridItems.length === 0 && (mainTab === "accommodations" || filter !== "All" || searchQuery !== "") ? (
            <div className="text-center py-20">
              <h3 className="text-2xl font-display font-bold text-[#142B2B] mb-2">No results found</h3>
              <p className="text-[#142B2B]/60">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {gridItems.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 50}>
                  <article className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full border border-[#142B2B]/5">
                    
                    <div className="relative aspect-4/3 overflow-hidden">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                      
                      <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {item.isBestseller && <span className="px-3 py-1 bg-[#C6A15B] text-[#142B2B] text-[10px] font-bold uppercase tracking-wider rounded-full shadow-lg">⭐ Bestseller</span>}
                      </div>

                      <div className="absolute inset-x-6 bottom-6 text-white">
                        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] mb-2 text-[#C6A15B]">
                          <MapPin className="w-3.5 h-3.5" /> {item.location}
                        </div>
                        <h3 className="font-display font-bold text-2xl leading-tight">{item.title}</h3>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-4 text-xs font-semibold text-[#142B2B]/60 mb-4 pb-4 border-b border-[#142B2B]/10">
                        <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#C6A15B]" /> {item.duration}</span>
                        <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-[#C6A15B]" /> {item.category}</span>
                      </div>
                      <p className="text-sm text-[#142B2B]/70 leading-relaxed mb-6 flex-1 line-clamp-3">
                        {item.overview}
                      </p>
                      
                      <a 
                        href={`/tours/${item.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 rounded-xl bg-[#F8F5EF] text-[#142B2B] font-bold text-sm hover:bg-[#C6A15B] transition-colors flex items-center justify-center gap-2 group/btn"
                      >
                        View Details <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

    </div>
  );
}