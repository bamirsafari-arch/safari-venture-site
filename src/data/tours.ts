// src/data/tours.ts

// ─────────────────────────────────────────────────────────────────────
// 1. IMPORTS
// ─────────────────────────────────────────────────────────────────────
import maasaiMara from "@/assets/b25.jpeg";
import amboseli from "@/assets/amboseli .jpeg";
import diani from "@/assets/diani 2.jpeg";
import treeTops from "@/assets/treetop lodge .jpeg";
import olpejeta from "@/assets/olpejeta .jpeg";
import tsavoEast from "@/assets/tsavo east.jpeg";
import tsavoWest from "@/assets/tsavo west.jpeg";
import lakeNakuru from "@/assets/lake nakuru lodge .jpeg";
import maraSerena from "@/assets/mara serena .jpeg";
import maraParan from "@/assets/mara paran camp.jpeg";
import sarovaWhite from "@/assets/sarova white sand beach .jpeg";
import enashipai from "@/assets/enashipai resort .jpeg";
import hemingways from "@/assets/hemingways hotel .jpeg";
import maraSweet from "@/assets/mara sweet acacia .jpeg";
import olkupelia from "@/assets/olkuperia mara .jpeg";
import maraNtulele from "@/assets/mara ntulete .jpeg";
import oldarpoi from "@/assets/oldarpoi mara .jpeg";
import surana from "@/assets/surana buffalo .jpeg";
import soroi from "@/assets/soroi larsen .jpeg";
import elewana from "@/assets/elewa sand .jpeg";
import lengishu from "@/assets/lengishu borana .jpeg";
import meru from "@/assets/meru .jpeg";
import borana from "@/assets/borana .jpeg";
import lewa from "@/assets/lewa .jpeg";
import elewanaLoisaba from "@/assets/elewana loisaba 1.jpeg";
import kalepo from "@/assets/kalepo camp 1.jpeg";
import napaMara from "@/assets/napa mara .jpeg";
import poriniRhino from "@/assets/poroni rhino camp .jpeg";
import muhari from "@/assets/mahari mzuri .jpeg";
import watamu from "@/assets/watamu.jpeg";
import watamuTree from "@/assets/watamu tree house .jpeg";
import saltslick from "@/assets/saltslick safari .jpeg";
import fairmont from "@/assets/fairmont mara .jpeg";
import maasaiMaraLodge from "@/assets/maasai mara lodge .jpeg";
import arkLodge from "@/assets/ark lodge .jpeg";
import enkorok from "@/assets/enkorok safari.jpeg";
import agamara from "@/assets/agama mara .jpeg";
import governors from "@/assets/governors camp .jpeg";
import elewanaTortillas from "@/assets/elewana tortillas .jpeg";
import voi from "@/assets/voi safari .jpeg";
import kilaguni from "@/assets/kilaguni serena .jpeg";
import sarovaLion from "@/assets/sarova lion hill game .jpeg";
import manorAmboseli from "@/assets/manor amboseli .jpeg";
import nyati from "@/assets/nyati safari camp.jpeg";
import olTukai from "@/assets/ol tukai lodge .jpeg";
import sungura from "@/assets/sungura safari.jpeg";
import ashnil from "@/assets/ashnil mara .jpeg";
import majilis from "@/assets/majilis resort.jpeg";
import tamarind from "@/assets/tamarind tree hotel.jpeg";
import alama from "@/assets/alama camp.jpeg";
import villaRosa from "@/assets/villa rosa.jpeg";
import chaleIsland from "@/assets/chale island.jpeg";
import chaleIsland2 from "@/assets/chale island2.jpeg";
import lakeNaivasha from "@/assets/lake naivasha .jpeg";
import lakeNaivasha2 from "@/assets/lake naivasha 2.jpeg";
import lakeNaivasha3 from "@/assets/lake naivasha 3.jpeg";

export type Tour = {
  id: string;
  title: string;
  type: "Destination" | "Accommodation";
  category: string;
  location: string;
  duration: string;
  price: string;
  image: string;
  isBestseller?: boolean;
  isLuxury?: boolean;
  isFamily?: boolean;
  overview: string;
  itinerary?: { day: string; title: string; desc: string }[];
  included: string[];
  excluded: string[];
  faqs: { q: string; a: string }[];
};

// ─────────────────────────────────────────────────────────────────────
// 2. DESTINATIONS
// ─────────────────────────────────────────────────────────────────────
export const DESTINATIONS_DATA: Tour[] = [
  {
    id: "maasai-mara-classic",
    title: "Maasai Mara — Where The Earth Moves",
    type: "Destination",
    category: "Safari",
    location: "Maasai Mara, Kenya",
    duration: "3 Days / 2 Nights",
    price: "$1,850",
    image: maasaiMara,
    isBestseller: true,
    overview: "Close your eyes. Golden grass as far as your eyes can go. The air smells of dust and rain. Far away, thousands of wildebeest move like a black river. A lion yawns under an acacia tree. This is not a movie. This is Maasai Mara.",
    itinerary: [
      { day: "Day 1", title: "Nairobi to Maasai Mara", desc: "Your driver picks you at JKIA. You enter Maasai Mara. Lunch at Mara Serena. 16:00 — Your first game drive." },
      { day: "Day 2", title: "Full Day Maasai Mara", desc: "06:30 — Morning drive. 15:00 — Maasai Village. 16:30 — Golden hour drive." },
      { day: "Day 3", title: "Maasai Mara to Nairobi", desc: "06:30 — One last morning drive. Drive back to Nairobi." }
    ],
    included: ["2 nights full board", "Park fees", "Professional Guide", "Bottled Water", "Game drives in 4x4 Land Cruiser"],
    excluded: ["eTA $30-35", "International flights", "Travel Insurance", "Tips", "Premium drinks", "Maasai Village $25 pp"],
    faqs: [{ q: "When is the best time to visit?", a: "July to October for the Great Migration." }]
  },
  {
    id: "amboseli-tsavo-west",
    title: "Amboseli & Tsavo West — Elephants Under Kilimanjaro",
    type: "Destination",
    category: "Safari",
    location: "Amboseli & Tsavo West",
    duration: "4 Days / 3 Nights",
    price: "$1,980",
    image: amboseli,
    isFamily: true,
    overview: "Imagine this. Dawn. The sky is pink. And there — standing in front of you — is the biggest mountain in Africa, Kilimanjaro, covered in snow. And walking slowly across the plain is a line of giant elephants.",
    itinerary: [
      { day: "Day 1", title: "Nairobi to Amboseli", desc: "Drive to Amboseli. See Kilimanjaro. Afternoon game drive." },
      { day: "Day 2", title: "Full Day Amboseli", desc: "05:45 — Wake up early. Sun rises. Kilimanjaro is clear." },
      { day: "Day 3", title: "Amboseli to Tsavo West", desc: "Drive to Tsavo West. Visit Mzima Springs and Shetani Lava Flows." },
      { day: "Day 4", title: "Tsavo West to Nairobi", desc: "One last morning drive. Drive back to Nairobi." }
    ],
    included: ["3 nights full board", "Park fees", "Guide", "Water", "Game drives"],
    excluded: ["eTA $30-35", "Intl flights", "Insurance", "Tips", "Premium drinks"],
    faqs: [{ q: "Is Kilimanjaro always visible?", a: "It is clearest in the early morning." }]
  },
  {
    id: "olpejeta-nakuru-mara",
    title: "Ol Pejeta / Lake Nakuru / Maasai Mara — From Chimpanzees To Big Cats",
    type: "Destination",
    category: "Safari",
    location: "Ol Pejeta, Nakuru & Mara",
    duration: "6 Days / 5 Nights",
    price: "$3,520",
    image: olpejeta,
    isBestseller: true,
    overview: "In 6 days you will meet chimpanzees that laugh like humans, rhinos that walk like ancient kings, a lake that turns pink with a million flamingos, and a Mara where lions roar.",
    itinerary: [
      { day: "Day 1", title: "Nairobi to Ol Pejeta", desc: "Drive to Ol Pejeta. Elephants come to drink at the waterhole." },
      { day: "Day 2", title: "Full Day Ol Pejeta", desc: "Chimpanzee Sanctuary. Night Game Drive INCLUDED." },
      { day: "Day 3", title: "Ol Pejeta to Lake Nakuru", desc: "Drive to Lake Nakuru. See the PINK lake." },
      { day: "Day 4", title: "Lake Nakuru to Maasai Mara", desc: "Drive to Maasai Mara via Narok." },
      { day: "Day 5", title: "Full Day Maasai Mara", desc: "Morning drive. Maasai Village." },
      { day: "Day 6", title: "Maasai Mara to Nairobi", desc: "One last morning drive." }
    ],
    included: ["5 nights full board", "Park fees", "Guide", "Chimpanzee Sanctuary", "Night Game Drive"],
    excluded: ["eTA $30-35", "Intl flights", "Insurance", "Tips", "Premium drinks", "Lunch Day 6"],
    faqs: [{ q: "Can I see the last northern white rhinos?", a: "Yes, at Ol Pejeta's Endangered Species Boma." }]
  },
  {
    id: "lewa-samburu-meru",
    title: "Lewa / Samburu / Meru — The Northern Frontier",
    type: "Destination",
    category: "Luxury",
    location: "Lewa, Samburu & Meru",
    duration: "6 Days / 5 Nights",
    price: "$4,500",
    image: lewa,
    isLuxury: true,
    overview: "Forget the normal safari everyone does. This is the NORTH — wild, raw, untouched. In Lewa you will see rhinos like nowhere else. In Samburu you will see animals that exist NOWHERE else.",
    itinerary: [
      { day: "Day 1", title: "Nairobi to Lewa", desc: "Drive to Lewa. Rhinos everywhere." },
      { day: "Day 2", title: "Full Day Lewa", desc: "Track rhinos with rangers. Night Game Drive INCLUDED." },
      { day: "Day 3", title: "Lewa to Samburu", desc: "Drive to Samburu. Reticulated giraffe, Grevy's zebra." },
      { day: "Day 4", title: "Full Day Samburu", desc: "Lions drinking, leopards in doum palms." },
      { day: "Day 5", title: "Samburu to Meru", desc: "Drive to Meru. Elsa's Kopje." },
      { day: "Day 6", title: "Meru to Nairobi", desc: "Morning drive." }
    ],
    included: ["5 nights full board", "Park fees", "Guide", "Night Drive in Lewa"],
    excluded: ["eTA $30-35", "Intl flights", "Insurance", "Tips", "Premium drinks", "Lunch Day 6"],
    faqs: [{ q: "What is the Special Five?", a: "Grevy's zebra, reticulated giraffe, gerenuk, Somali ostrich, and Beisa oryx." }]
  },
  {
    id: "kalepo-samburuland",
    title: "Kalepo Samburuland — Live With Warriors",
    type: "Destination",
    category: "Luxury",
    location: "Samburuland",
    duration: "4 Days / 3 Nights",
    price: "$3,200",
    image: kalepo,
    isLuxury: true,
    overview: "Forget big hotels. Kalepo is 6 tents, owned by the Samburu people themselves. You sleep in a tent on the Ewaso Nyiro River, elephants walk past your tent at night.",
    itinerary: [
      { day: "Day 1", title: "Nairobi to Kalepo", desc: "Drive to Samburuland. Special 5." },
      { day: "Day 2", title: "Full Day Kalepo", desc: "Walking Safari with Samburu Warrior. Night Game Drive." },
      { day: "Day 3", title: "Samburu National Reserve", desc: "Full day game drive." },
      { day: "Day 4", title: "Kalepo to Nairobi", desc: "Morning walk. Drive back to Nairobi." }
    ],
    included: ["3 nights full board", "Park fees", "Samburu Guide", "Night Drive", "Walking Safari"],
    excluded: ["eTA $30-35", "Intl flights", "Insurance", "Tips", "Premium drinks", "Lunch Day 4"],
    faqs: [{ q: "Is Kalepo community-owned?", a: "Yes, all proceeds go directly to the Samburu community." }]
  },
  {
    id: "tsavo-east-west",
    title: "Tsavo East / Tsavo West — Red Elephants & Man-Eaters",
    type: "Destination",
    category: "Safari",
    location: "Tsavo",
    duration: "5 Days / 4 Nights",
    price: "$4,500",
    image: tsavoEast,
    overview: "Tsavo is BIG. Elephants here are RED — they roll in red dust and become red giants. Lions here are the famous Man-Eaters of Tsavo. This is wild, raw, real Africa.",
    itinerary: [
      { day: "Day 1", title: "Nairobi to Tsavo East", desc: "Drive to Tsavo East. Red elephants!" },
      { day: "Day 2", title: "Full Day Tsavo East", desc: "Galana River. Lugard Falls." },
      { day: "Day 3", title: "Tsavo East to Tsavo West", desc: "Drive to Tsavo West. Soroi Lion's Bluff." },
      { day: "Day 4", title: "Full Day Tsavo West", desc: "Mzima Springs. Shetani Lava Flows." },
      { day: "Day 5", title: "Tsavo West to Nairobi", desc: "Morning drive." }
    ],
    included: ["4 nights full board", "Park fees", "Guide", "Game drives", "Mzima Springs Visit"],
    excluded: ["eTA $30-35", "Intl flights", "Insurance", "Tips", "Premium drinks", "Lunch Day 5"],
    faqs: [{ q: "Are the elephants really red?", a: "Yes, they dust themselves with the red soil of Tsavo." }]
  },
  {
    id: "mara-greatest-show",
    title: "Maasai Mara — The Greatest Show On Earth In 3 Days",
    type: "Destination",
    category: "Safari",
    location: "Maasai Mara",
    duration: "3 Days / 2 Nights",
    price: "$2,600",
    image: maraSerena,
    isBestseller: true,
    overview: "You have seen it on TV. Now you are going to see it with YOUR eyes. In 3 days you will see more animals than most people see in a lifetime.",
    itinerary: [
      { day: "Day 1", title: "Nairobi to Maasai Mara", desc: "Drive to Mara. 16:00 Afternoon game drive." },
      { day: "Day 2", title: "Full Day Maasai Mara", desc: "05:45 Wake up. Morning drive. Mara River." },
      { day: "Day 3", title: "Maasai Mara to Nairobi", desc: "Morning drive." }
    ],
    included: ["2 nights full board", "Park fees", "Guide", "Game drives"],
    excluded: ["eTA $30-35", "Intl flights", "Insurance", "Tips", "Premium drinks", "Lunch Day 3", "Balloon $450 pp"],
    faqs: [{ q: "Can I do a balloon safari?", a: "Yes, it can be arranged for $450 pp." }]
  }
];

// ─────────────────────────────────────────────────────────────────────
// 3. ACCOMMODATIONS
// ─────────────────────────────────────────────────────────────────────
export const ACCOMMODATIONS_DATA: Tour[] = [
  {
    id: "lengishu-house",
    title: "Lengishu House — Private Luxury Home",
    type: "Accommodation",
    category: "Ultra-Luxury",
    location: "Borana Conservancy, Laikipia",
    duration: "3+ Nights",
    price: "Exclusive Use",
    image: lengishu,
    overview: "Tucked in the heart of 32,000 acres of private wilderness, Lengishu is yours alone — no other guests, no crowds, just you and Kenya's Big Five. Features 6 stylish bedrooms, infinity pool, private gym, and your own private chef.",
    included: ["Private chef", "Private guide", "Private vehicle", "Conservancy fees", "Horse riding"],
    excluded: ["Flights", "Insurance", "Tips", "Premium drinks"],
    faqs: [{ q: "How many people can stay?", a: "Up to 12 guests in 6 bedrooms." }]
  },
  {
    id: "surana-buffalo-springs",
    title: "Surana Buffalo Springs — Luxury Above The River",
    type: "Accommodation",
    category: "Luxury",
    location: "Samburu, Kenya",
    duration: "2+ Nights",
    price: "From $800 / night",
    image: surana,
    overview: "Perched high over the river valley where the Ewaso Nyiro meets the Isiolo, Surana is pure northern Kenya magic. Features 17 luxury tented suites, each with a private plunge pool.",
    included: ["Full board", "Private plunge pool", "Game drives", "Walking safaris"],
    excluded: ["Flights", "Insurance", "Tips", "Premium drinks"],
    faqs: [{ q: "Do all rooms have private pools?", a: "Yes, every suite has its own plunge pool." }]
  },
  {
    id: "soroi-larsens",
    title: "Soroi Larsens Camp — Intimate Luxury on the River",
    type: "Accommodation",
    category: "Luxury",
    location: "Samburu National Reserve",
    duration: "2+ Nights",
    price: "From $600 / night",
    image: soroi,
    overview: "Hidden on the riverbanks of Samburu, this is a small, soulful camp where the wild comes to you. Features 12 river-facing luxury tents, a swimming pool, spa, and a photography hide.",
    included: ["Full board", "Game drives", "Samburu cultural visits", "Star bed experience"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Do they have star beds?", a: "Yes, the deluxe suites feature star beds." }]
  },
  {
    id: "elewana-loisaba",
    title: "Elewana Loisaba — Luxury & Adventure",
    type: "Accommodation",
    category: "Luxury",
    location: "Loisaba Conservancy, Laikipia",
    duration: "2+ Nights",
    price: "From $700 / night",
    image: elewanaLoisaba,
    overview: "Perched on an escarpment over the Laikipia plains, this is northern Kenya at its most spectacular. Features 12 spacious en-suite tents, an infinity pool, and a famous Star Bed experience.",
    included: ["Full board", "Game drives", "Walking safaris", "Star Beds Experience"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Are Star Beds safe?", a: "Yes, they are on elevated platforms with a guide nearby." }]
  },
  {
    id: "kalepo-camp",
    title: "Kalepo Camp — 450,000 Acres, Entirely Yours",
    type: "Accommodation",
    category: "Ultra-Luxury",
    location: "Samburuland, Northern Kenya",
    duration: "3+ Nights",
    price: "Exclusive Use",
    image: kalepo,
    overview: "A private, owner-run luxury camp at the foot of the Mathews Mountains. Features 6 spacious solar-powered tents along a dry riverbed, a plunge pool, and farm-to-table dining.",
    included: ["Full board", "Samburu guides", "Walking safaris", "Night drives"],
    excluded: ["Flights", "Insurance", "Tips", "Premium drinks"],
    faqs: [{ q: "Is the camp exclusive?", a: "Yes, it is booked on an exclusive-use basis." }]
  },
  {
    id: "elewana-sand-river",
    title: "Elewana Sand River — 1920s Luxury",
    type: "Accommodation",
    category: "Luxury",
    location: "Maasai Mara",
    duration: "2+ Nights",
    price: "From $900 / night",
    image: elewana,
    overview: "On the banks of the Sand River, this is the golden age of safari — romantic, elegant, and right where the Migration first enters Kenya. Features 16 luxury tented suites.",
    included: ["Full board", "Game drives", "Bush breakfasts"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Is the camp on a migration route?", a: "Yes, the first herds arrive here July-October." }]
  },
  {
    id: "oldarpoi-mara",
    title: "Oldarpoi Mara Camp — Authentic Maasai Safari",
    type: "Accommodation",
    category: "Mid-Range",
    location: "Sekenani, Maasai Mara",
    duration: "2+ Nights",
    price: "From $300 / night",
    image: oldarpoi,
    overview: "Community-owned and run by the local Maasai. Your stay directly funds education, health, and conservation. Features a mix of mid-range luxury tents and stone cottages.",
    included: ["Full board", "Game drives", "Maasai village visits"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Is Oldarpoi community-owned?", a: "Yes, revenue supports local education and conservation." }]
  },
  {
    id: "napa-mara",
    title: "Mara Napa — Kenya's First Maasai-Owned Luxury Camp",
    type: "Accommodation",
    category: "Luxury",
    location: "Talek, Maasai Mara",
    duration: "2+ Nights",
    price: "From $650 / night",
    image: napaMara,
    overview: "Kenya's first Maasai-owned luxury tented camp, on 15 acres along the Talek River. Features 7 luxury tents in private compounds, a cultural museum, and a community café.",
    included: ["Full board", "Game drives", "Cultural visits"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Is there a cultural experience?", a: "Yes, the camp has a cultural museum and offers many cultural activities." }]
  },
  {
    id: "hemingways-nairobi",
    title: "Hemingways Nairobi — 5-Star Boutique",
    type: "Accommodation",
    category: "Luxury",
    location: "Karen, Nairobi",
    duration: "1+ Nights",
    price: "From $550 / night",
    image: hemingways,
    overview: "5-star all-suite boutique hotel in leafy Karen with views of the Ngong Hills. Features 45 spacious suites with private balconies and 24-hour butler service.",
    included: ["Bed & breakfast", "Butler service", "Heated pool", "Spa access"],
    excluded: ["Flights", "Insurance", "Tips", "Lunch & Dinner"],
    faqs: [{ q: "How far is the hotel from the airport?", a: "Approximately 35-40 minutes from JKIA." }]
  },
  {
    id: "enashipai-resort",
    title: "Enashipai Resort & Spa — Lakeside Luxury",
    type: "Accommodation",
    category: "Luxury",
    location: "Lake Naivasha",
    duration: "2+ Nights",
    price: "From $250 / night",
    image: enashipai,
    overview: "Award-winning lakeside resort — 'place of happiness' in Maasai. Features 135 rooms, suites, and villas with Afro-chic Maasai decor, the Siyara Spa, and a heated pool.",
    included: ["Full board", "Spa access", "Boat safaris"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Is the pool heated?", a: "Yes, the resort has a heated swimming pool." }]
  },
  {
    id: "sarova-whitesands",
    title: "Sarova Whitesands — 5-Star Beachfront",
    type: "Accommodation",
    category: "Luxury",
    location: "Bamburi Beach, Mombasa",
    duration: "3+ Nights",
    price: "From $200 / night",
    image: sarovaWhite,
    overview: "5-star beachfront resort on 23 acres with the longest beach front on the North Coast. Features 338 rooms, 5 swimming pools, the Tulia Spa, and a kids club.",
    included: ["Half board", "Airport transfers", "Use of pools and kids club"],
    excluded: ["Flights", "Insurance", "Tips", "Spa treatments"],
    faqs: [{ q: "Is the beach safe for swimming?", a: "Yes, the reef protects the beach." }]
  },
  {
    id: "mara-paran-camp",
    title: "Mara Paran Camp — Boutique Luxury",
    type: "Accommodation",
    category: "Mid-Range",
    location: "Talek, Maasai Mara",
    duration: "2+ Nights",
    price: "From $350 / night",
    image: maraParan,
    overview: "Boutique luxury tented camp 5 mins from Oloolamutiak Gate, overlooking the Talek River. Features 15 spacious tents with private verandas.",
    included: ["Full board", "Game drives", "Bush breakfasts"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Is the camp near the gate?", a: "Yes, it is just 5 minutes from the gate." }]
  },
  {
    id: "mara-serena",
    title: "Mara Serena Safari Lodge — The Ultimate View",
    type: "Accommodation",
    category: "Luxury",
    location: "Mara Triangle, Maasai Mara",
    duration: "2+ Nights",
    price: "From $400 / night",
    image: maraSerena,
    overview: "Iconic 5-star lodge on a hill inside the Mara Triangle with 360° views of the Mara River and plains. Front-row seat to the Great Migration.",
    included: ["Full board", "Game drives", "Park fees"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Does the lodge have a pool?", a: "Yes, a beautiful rock-enclosed pool overlooking the plains." }]
  },
  {
    id: "lake-nakuru-lodge",
    title: "Lake Nakuru Lodge — In-Park Safari Stay",
    type: "Accommodation",
    category: "Mid-Range",
    location: "Lake Nakuru National Park",
    duration: "1+ Nights",
    price: "From $200 / night",
    image: lakeNakuru,
    overview: "Eco-lodge inside the park with views of the lake and flamingos. Wake up to rhinos, buffalo and baboons right outside.",
    included: ["Full board", "Park fees", "Game drives"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Are the flamingos always there?", a: "Flamingo numbers vary with water levels." }]
  },
  {
    id: "salt-lick-lodge",
    title: "Salt Lick Safari Lodge — Sleep Over A Waterhole",
    type: "Accommodation",
    category: "Luxury",
    location: "Taita Hills",
    duration: "2+ Nights",
    price: "From $300 / night",
    image: saltslick,
    overview: "World's most photographed lodge, built on stilts over waterholes. Watch elephants drink metres below your room.",
    included: ["Full board", "Sanctuary fees", "Game drives"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Can I see animals from my room?", a: "Yes, all rooms are elevated and overlook the waterhole." }]
  },
  {
    id: "chale-island",
    title: "The Sands at Chale Island — Private Island",
    type: "Accommodation",
    category: "Luxury",
    location: "Diani, South Coast",
    duration: "3+ Nights",
    price: "From $350 / night",
    image: chaleIsland,
    overview: "Kenya's only private island resort, 600m off Diani Beach. Barefoot luxury, total castaway vibe.",
    included: ["Full board", "Boat transfer", "Water sports"],
    excluded: ["Flights", "Insurance", "Tips", "Premium drinks"],
    faqs: [{ q: "Is the island private?", a: "Yes, Chale Island is a private island resort." }]
  },
  {
    id: "ol-tukai-lodge",
    title: "Ol Tukai Lodge — Heart of Amboseli",
    type: "Accommodation",
    category: "Luxury",
    location: "Amboseli National Park",
    duration: "2+ Nights",
    price: "From $300 / night",
    image: olTukai,
    overview: "Iconic lodge at the foot of Kilimanjaro. Best place in the world to watch elephants.",
    included: ["Full board", "Park fees", "Game drives"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Does Ol Tukai have views of Kilimanjaro?", a: "Yes, the lodge offers excellent views of the mountain." }]
  },
  {
    id: "governors-camp",
    title: "Governors' Camp — Classic Mara Safari",
    type: "Accommodation",
    category: "Luxury",
    location: "Mara River, Maasai Mara",
    duration: "2+ Nights",
    price: "From $600 / night",
    image: governors,
    overview: "Africa's first permanent luxury tented camp (1972) on the forested banks of the Mara River. Base for BBC Big Cat Diaries.",
    included: ["Full board", "Game drives", "Park fees"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Is Governors Camp in the reserve?", a: "Yes, it is located inside the Maasai Mara National Reserve." }]
  },
  {
    id: "kilaguni-serena",
    title: "Kilaguni Serena — Tsavo West",
    type: "Accommodation",
    category: "Luxury",
    location: "Tsavo West National Park",
    duration: "2+ Nights",
    price: "From $250 / night",
    image: kilaguni,
    overview: "Kenya's first national park lodge, stone-built in the lee of Kilimanjaro overlooking a teeming waterhole.",
    included: ["Full board", "Park fees", "Game drives"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Can I see animals from the lodge?", a: "Yes, the lodge overlooks a waterhole." }]
  },
  {
    id: "voi-safari-lodge",
    title: "Voi Safari Lodge — Tsavo East",
    type: "Accommodation",
    category: "Mid-Range",
    location: "Tsavo East National Park",
    duration: "1+ Nights",
    price: "From $150 / night",
    image: voi,
    overview: "Hilltop lodge 10 km inside the park from Voi Gate, with panoramic savannah views over two floodlit waterholes.",
    included: ["Full board", "Park fees", "Game drives"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Are there red elephants?", a: "Yes, they dust themselves with the red soil of Tsavo." }]
  },
  {
    id: "porini-rhino-camp",
    title: "Porini Rhino Camp — Intimate Eco-Safari",
    type: "Accommodation",
    category: "Luxury",
    location: "Ol Pejeta Conservancy",
    duration: "2+ Nights",
    price: "From $600 / night",
    image: poriniRhino,
    overview: "Intimate eco-camp in a secluded valley on a seasonal river under acacias, inside Ol Pejeta. Home to East Africa's largest black rhino sanctuary.",
    included: ["Full board", "Conservancy fees", "Game drives", "Walking safaris"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Is Porini eco-friendly?", a: "Yes, it is designed to minimise its environmental footprint." }]
  },
  {
    id: "mahali-mzuri",
    title: "Mahali Mzuri — Virgin Limited Edition",
    type: "Accommodation",
    category: "Ultra-Luxury",
    location: "Olare Motorogi Conservancy",
    duration: "2+ Nights",
    price: "From $1,200 / night",
    image: muhari,
    overview: "Sir Richard Branson's Virgin Limited Edition luxury camp, reopened June 2025. 'Beautiful place' in Swahili, perched on a ridge over a valley.",
    included: ["All-inclusive", "Game drives", "Night drives", "Walking safaris", "Laundry"],
    excluded: ["Flights", "Insurance", "Tips", "Premium drinks"],
    faqs: [{ q: "Is Mahali Mzuri part of Virgin?", a: "Yes, it is part of Virgin Limited Edition." }]
  },
  {
    id: "fairmont-mara-safari-club",
    title: "Fairmont Mara Safari Club — Riverside Luxury",
    type: "Accommodation",
    category: "Luxury",
    location: "Olchoro Oirowua Conservancy, Maasai Mara",
    duration: "2+ Nights",
    price: "From $700 / night",
    image: fairmont,
    overview: "Luxury tented club on a horseshoe bend of the Mara River at the foot of the Aitong Hills. Steps from migration crossings.",
    included: ["Full board", "Game drives", "Park fees"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Are there hippos in the river?", a: "Yes, hippos and crocodiles can be seen from the lodge's viewing areas." }]
  },
  {
    id: "elewana-tortilis",
    title: "Elewana Tortilis Camp — Amboseli",
    type: "Accommodation",
    category: "Luxury",
    location: "Kitirua Conservancy, Amboseli",
    duration: "2+ Nights",
    price: "From $600 / night",
    image: elewanaTortillas,
    overview: "Luxury eco-camp in the private 30,000-acre Kitirua Conservancy on Amboseli's western edge. 100% solar, Gold Eco-rated, with direct Kilimanjaro views.",
    included: ["Full board", "Game drives", "Night drives", "Walking safaris"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Is the camp eco-friendly?", a: "Yes, it is 100% solar-powered and Gold Eco-rated." }]
  },
  {
    id: "ashnil-mara-camp",
    title: "Ashnil Mara Camp — Mara River",
    type: "Accommodation",
    category: "Luxury",
    location: "Maasai Mara National Reserve",
    duration: "2+ Nights",
    price: "From $500 / night",
    image: ashnil,
    overview: "Luxury tented camp on the banks of the Mara River at the Olkeju confluence, inside the Reserve. Front-row seat to the Great Migration.",
    included: ["All-inclusive", "Game drives", "Park fees"],
    excluded: ["Flights", "Insurance", "Tips", "Premium drinks"],
    faqs: [{ q: "Is the camp on the river?", a: "Yes, it is located on the banks of the Mara River." }]
  },
  {
    id: "sungura-safari-camp",
    title: "Sungura Safari Camp — Amboseli",
    type: "Accommodation",
    category: "Mid-Range",
    location: "Kimana Gate, Amboseli",
    duration: "1+ Nights",
    price: "From $200 / night",
    image: sungura,
    overview: "Boutique camp among acacias at the foot of Mt Kilimanjaro, 2 km from Kimana Gate. Authentic bush, warm Maasai hospitality.",
    included: ["Full board", "Game drives", "Park fees"],
    excluded: ["Flights", "Insurance", "Tips", "Drinks"],
    faqs: [{ q: "Is the camp near the gate?", a: "Yes, it is just 2 km from Kimana Gate." }]
  }
];

// Combine for backward compatibility or specific uses
export const ALL_DATA = [...DESTINATIONS_DATA, ...ACCOMMODATIONS_DATA];
export const FEATURED_TOUR = DESTINATIONS_DATA[0];