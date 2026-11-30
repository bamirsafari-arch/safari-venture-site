import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import { ArrowRight } from "lucide-react";

// Import the images from your assets folder
import maasaiMara from "@/assets/maasai mara .jpeg";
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
  { name: "Maasai Mara", img: maasaiMara, id: "maasai-mara-classic", span: "lg:col-span-2 lg:row-span-2" },
  { name: "Amboseli", img: amboseli, id: "amboseli-tsavo-west", span: "lg:col-span-1 lg:row-span-1" },
  { name: "Diani Beach", img: diani, id: "diani-beach-escape", span: "lg:col-span-1 lg:row-span-1" },
  { name: "Lake Nakuru", img: lakeNakuru, id: "lake-nakuru-flamingo", span: "lg:col-span-1 lg:row-span-1" },
  { name: "Tsavo East/West", img: tsavoEast, id: "tsavo-east-west", span: "lg:col-span-1 lg:row-span-1" },
  { name: "Watamu", img: watamu, id: "watamu-tree-house", span: "lg:col-span-1 lg:row-span-1" },
  { name: "Lewa", img: lewa, id: "lewa-samburu", span: "lg:col-span-1 lg:row-span-1" },
  { name: "Ol Pejeta", img: olpejeta, id: "olpejeta-rhinos", span: "lg:col-span-1 lg:row-span-1" },
  { name: "Samburu", img: samburu, id: "samburu", span: "lg:col-span-1 lg:row-span-1" },
  { name: "Borana", img: borana, id: "borana-walk-rhinos", span: "lg:col-span-1 lg:row-span-1" },
  { name: "Meru National Park", img: meru, id: "meru-samburu-lewa", span: "lg:col-span-1 lg:row-span-1" },
  { name: "Kalepo", img: kalepo, id: "kalepo-samburuland", span: "lg:col-span-1 lg:row-span-1" },
  { name: "Napa Mara", img: napaMara, id: "napa-mara", span: "lg:col-span-1 lg:row-span-1" },
];

export function DestinationsGrid() {
  return (
    <section className="py-24 px-6 bg-[#142B2B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <div className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C6A15B] mb-3">Top Destinations</div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white">
              Where Will Your <span className="italic text-[#C6A15B]">Story Begin?</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[250px]">
          {DESTINATIONS.map((dest, idx) => (
            <Link 
              key={dest.name}
              to="/tours/$tourId" // FIXED: Removed the underscore to match the route definition
              params={{ tourId: dest.id }}
              className={`group relative rounded-2xl overflow-hidden ${dest.span || "lg:col-span-1 lg:row-span-1"}`}
            >
              <img 
                src={dest.img} 
                alt={dest.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                loading="lazy" 
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between">
                <h3 className="text-2xl md:text-3xl font-display font-bold text-white">{dest.name}</h3>
                <div className="w-10 h-10 rounded-full bg-[#C6A15B] text-[#142B2B] grid place-items-center opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <Reveal>
          <div className="text-center mt-12">
            <Link to="/tours" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white font-bold hover:bg-[#C6A15B] hover:text-[#142B2B] transition-all">
              View All Destinations <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}