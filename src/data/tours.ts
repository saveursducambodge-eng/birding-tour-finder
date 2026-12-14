import phnomKroamMarshLandAsset from "@/assets/phnom-kroam-marsh-land-birding-v2.jpg.asset.json";
import pearaingPaintedStorksAsset from "@/assets/pearaing-painted-storks-flock.jpg.asset.json";
import pearaingOpenbillStorksFlightAsset from "@/assets/pearaing-openbill-storks-flight.jpg.asset.json";
import bengalFloricanGrasslandTourAsset from "@/assets/bengal-florican-grassland-tour.jpg.asset.json";
import bengalFloricanGrasslandBirdAsset from "@/assets/bengal-florican-grassland-bird.jpg.asset.json";
import keyLocationsRareBirds from "@/assets/key-locations-rare-birds.jpg";
import prekToalWaterbirdSanctuaryAsset from "@/assets/prek-toal-waterbird-sanctuary.jpg.asset.json";
import kohKerWoodpeckersAsset from "@/assets/koh-ker-woodpeckers.png.asset.json";
import bird4Asset from "@/assets/ang-trapaeng-thmor-sarus-cranes.jpg.asset.json";
import sarusCraneHalfDayAsset from "@/assets/sarus-crane-half-day-tour.jpg.asset.json";
import bird5Asset from "@/assets/angkor-wat-asian-barred-owlet.jpg.asset.json";
import beTreedAdventure from "@/assets/be-treed-adventure.jpg";

export interface Tour {
  id: number;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  title: string;
  description: string;
  duration: string;
  difficulty: string;
  groupSize: string;
  price: string;
  image?: string;
  imageAlt?: string;
  /** CSS object-position for cropped card thumbnails, e.g. "50% 30%" to keep a bird in frame. */
  imagePosition?: string;
  imageCredit?: string;
  images?: string[];
  category: string;
  highlights: string[];
  rating?: number;
  schedule?: Record<string, string>;
  birdSpecies?: string[];
  included?: string[];
  notIncluded?: string[];
  bestSeason?: string;
  physicalEffort?: string;
  accommodation?: string;
  weather?: string;
  food?: string;
  thingsToBring?: string;
  isInformational?: boolean;
  additionalInfo?: {
    food?: string;
    whatToBring?: string;
  };
}

const prekToalWaterbirdSanctuary = prekToalWaterbirdSanctuaryAsset.url;
const kohKerWoodpeckers = kohKerWoodpeckersAsset.url;
const bird4 = bird4Asset.url;
const sarusCraneHalfDay = sarusCraneHalfDayAsset.url;
const bird5 = bird5Asset.url;

export const tours: Tour[] = [{
    id: 1,
    slug: "half-day-pearaing-birding",
    seoTitle: "Half-Day Pearaing Birding Tour | Siem Reap, Cambodia",
    seoDescription: "Join a half-day Pearaing birding tour near Siem Reap. Explore Tonle Sap wetlands with a local guide and look for Painted Stork, pelicans and other waterbirds.",
    title: "Half Day Birding at Pearaing Biodiversity Conservation Center",
    description: "The Pearaing Biodiversity Conservation Center (PBCC) is a community-based bird conservation area located about 13 km southeast of Siem Reap and around 2 km north of Tonle Sap Lake. It is one of the closest and most rewarding birdwatching sites near Siem Reap, making it ideal for visitors who want to experience Cambodia's rich wetland wildlife without traveling far from the city. The site was officially recognized as an eco-tourism destination in 2016 and is managed by local villagers with support from community leaders, Buddhist monks, and government authorities.\n\n\nAn easy and affordable half-day birding tour, perfect for early risers or afternoon explorers. Just 10 km from Siem Reap town (about 20 minutes by car or tuk-tuk), explore the Pearaing Biodiversity Conservation Center, which stretches to the edge of the great Tonle Sap Lake.\n\nThis important feeding site is home to many waterbirds, including Painted Stork, Milky Stork, Lesser Adjutant, Grey-headed Fish Eagle, Spot-billed Pelican, Oriental Darter, Indian Cormorant, Great Cormorant, Little Cormorant, and more than 70+ wetland bird species.\n\nIn just a few hours of birding, you can spot over 50 wetland and grassland bird species.",
    image: pearaingPaintedStorksAsset.url,
    imageAlt: "Painted Storks and other waterbirds feeding in the Pearaing wetlands",
    images: [pearaingPaintedStorksAsset.url],
    duration: "Half Day (4 hours)",
    difficulty: "Easy",
    groupSize: "2 people",
    price: "$116 Per Person",
    category: "cultural",
    highlights: ["50+ bird species", "Pearaing Biodiversity Conservation Center", "Tonle Sap wetlands", "Morning or afternoon options", "Easy access from Siem Reap"],
    rating: 4.5,
    schedule: {
      "Option 1 - Morning": "5:30 AM pickup, 5:50 AM arrive at Pearaing Biodiversity Conservation Center, birding until 9:00 AM, 9:30 AM return to hotel",
      "Option 2 - Afternoon": "2:30 PM pickup, 2:50 PM arrive at marshland, birding until 5:00 PM, 5:30 PM return to hotel"
    },
    birdSpecies: ["Cinnamon Bittern", "Yellow Bittern", "Lesser Coucal", "Black Bittern", "Baya Weaver", "Asian Golden Weaver", "Black-browed Reed Warbler", "Oriental Reed Warbler", "Bright-headed Cisticola", "Bronze-winged Jacana", "Pheasant-tailed Jacana", "Greater Adjutant", "Little Egret", "Intermediate Egret", "Great Egret", "Grey Heron", "Purple Heron", "Black-crowned Night Heron", "Cattle Egret", "Indian Pond Heron", "Painted Stork", "Asian Openbill", "Spot-billed Pelican", "Little Cormorant", "Indian Cormorant", "Oriental Darter", "White-throated Kingfisher", "Common Kingfisher", "Pied Kingfisher", "White-breasted Waterhen", "Common Moorhen", "Purple Swamphen"],
    included: ["Transport by tuk-tuk or car and boat at Pearaing Birding site", "English-speaking birding guide", "Bottled drinking water", "All site entry fees"],
    notIncluded: ["International flights", "Travel insurance", "Entry visa", "Alcoholic and soft drinks", "Tips and gratuities", "Personal expenses"],
    bestSeason: "Year-round availability with best birding conditions in early morning or late afternoon",
    physicalEffort: "Easy. Walking 3-4km on mostly flat wetland terrain. Suitable for all fitness levels comfortable with tropical conditions.",
    weather: "Hot and humid conditions expected near wetlands. Morning tours cooler, afternoon tours offer beautiful sunset photography opportunities.",
    food: "No meals included - short tour duration",
    thingsToBring: "Hat, sunglasses, sunscreen, insect repellent, and binoculars"
  }, {
    id: 1.2,
    slug: "pearaing-kompong-phluk",
    seoTitle: "Pearaing & Kompong Phluk Birding | Siem Reap, Cambodia",
    seoDescription: "Combine Pearaing birdwatching with Kompong Phluk stilt houses on a Siem Reap tour. Explore wetlands and Tonle Sap by boat with a local birding guide.",
    title: "Pearaing Birdwatching and Kompong Phluk Stilt Houses Village Tours",
    description: "Pearaing Biodiversity Conservation Center is one of the closest bird-watching sites to Siem Reap. The area includes wetlands, ponds, grassland, and farmland, providing excellent habitat for both resident and migratory birds. The tour is led by a local birding guide and supports community-based conservation and eco-tourism.\n\nKompong Phluk Stilt Houses Tour offers visitors a fascinating opportunity to discover traditional Cambodian life on the shores of the Tonle Sap, Southeast Asia's largest freshwater lake. Located approximately 30 kilometres southeast of Siem Reap, Kompong Phluk is a traditional fishing community renowned for its remarkable wooden houses built on tall stilts.\n\nBoard a motorized boat and explore the rich birdlife of the area, then continue towards the open waters of the Great Lake of Tonle Sap, passing the small floating fishing village of Koh Khsach (Sand Island), where approximately 20 families reside, before arriving at Kompong Phluk Stilt Houses Village. Your guide will introduce the unique stilt-house architecture and explain how local families adapt their homes and daily activities to the dramatic seasonal changes in water levels.\n\nRemark: For the afternoon option, we recommend starting at Kompong Phluk Stilt House Village and then continuing by boat to Pearaing Biodiversity Conservation Center, where you can enjoy the sunset accompanied by the sights and sounds of birds in their natural habitats. Tipping is at your own generosity as it is not included in the package price.",
    image: pearaingOpenbillStorksFlightAsset.url,
    imageAlt: "Asian Openbills flying together against a pale sky",
    images: [],
    duration: "Half Day",
    difficulty: "Easy",
    groupSize: "Private tour",
    price: "From $176 Per Person",
    category: "cultural",
    highlights: ["50+ bird species", "Motorized boat birding", "Koh Khsach floating village", "Kompong Phluk stilt houses", "Morning or afternoon options"],
    rating: 4.5,
    schedule: {
      "Option 1 - Morning": "Pick up at 5:00 or 5:30 AM from your accommodation in Siem Reap; start at Pearaing Biodiversity Conservation Centre, then continue by boat to Kompong Phluk Stilt Houses Village",
      "Option 2 - Afternoon": "Pick up at 1:30 PM; start at Kompong Phluk Stilt House Village, then continue by boat to Pearaing Biodiversity Conservation Center for sunset birding"
    },
    birdSpecies: ["Cinnamon Bittern", "Yellow Bittern", "Greater Coucal", "Black Bittern", "Baya Weaver", "Asian Golden Weaver", "Black-browed Reed Warbler", "Oriental Reed Warbler", "Bronze-winged Jacana", "Black-winged Kite", "Pheasant-tailed Jacana", "Little Egret", "Intermediate Egret", "Great Egret", "Grey Heron", "Purple Heron", "Black-crowned Night Heron", "Cattle Egret", "Indian Pond Heron", "Painted Stork", "Asian Openbill", "Spot-billed Pelican", "Spot-billed Duck", "Little Cormorant", "Indian Cormorant", "Oriental Darter", "White-throated Kingfisher", "Common Kingfisher", "Pied Kingfisher", "White-breasted Waterhen", "Common Moorhen", "Purple Swamphen", "Blue-tailed Bee-eater", "Chestnut Munia", "Pied Bushchat", "Plain Prinia", "Yellow-bellied Prinia"],
    included: ["Professional English-speaking birding guide", "Entrance tickets to the Biodiversity Conservation Center and Kompong Phluk Stilt House Village", "Pick up and drop off from/to hotel", "Air-conditioned transport and driver", "Paddling boat and community fee", "Engined boat tickets", "Binoculars and telescope(s)", "Breakfast or snack"],
    notIncluded: ["Tips and gratuities", "Personal expenses"],
    bestSeason: "",
    physicalEffort: "Easy. Mostly by boat with short walks in the village.",
    weather: "Hot and humid conditions expected near the lake.",
    food: "Breakfast or snack included.",
    thingsToBring: "Hat, sunglasses, sunscreen, insect repellent, and a camera"
  }, {
    id: 1.6,
    slug: "half-day-phnom-kroam-birding",
    seoTitle: "Phnom Kroam Birdwatching Tour | Siem Reap, Cambodia",
    seoDescription: "Discover Phnom Kroam Marsh Land on a half-day Siem Reap birdwatching tour. Search wetlands, rice fields and grassland for waterbirds, raptors and kingfishers.",
    title: "Half Day Birding at Phnom Kroam Marsh Land",
    description: "Enjoy a rewarding half-day birding excursion to Phnom Kroam Marsh Land, a seasonally flooded wetland and grassland mosaic just outside Siem Reap. The area mixes open marsh, low scrub, rice paddies and small woodland patches, creating a productive hotspot for wetland birds, raptors and grassland species within easy reach of town.\n\nIn the early morning, more birds will be active in the morning: herons, egrets, cormorants, kingfishers, and waterbirds, while the surrounding grassland attracts harriers, kites, swallows, and kingfishers, stonechat, warbler, bulbul, bee eater, and more than 50 species. The afternoon session offers warm light for photography and a second chance to find species missed in the morning. This relaxed, flexible tour is ideal for birders with limited time or those who want a gentle introduction to Cambodian birding.",
    duration: "Half Day (4–6 hours)",
    difficulty: "Easy",
    groupSize: "2 people",
    price: "$75 Per Person",
    image: phnomKroamMarshLandAsset.url,
    imageAlt: "Waterbirds flying and feeding in the grassland at Phnom Kroam Marsh Land",
    images: [],
    category: "cultural",
    highlights: ["Wetland and grassland birding", "Morning and afternoon options", "Easy access from Siem Reap", "Great for photography", "Diverse waterbirds and raptors"],
    rating: 4.6,
    schedule: {
      "Option 1 - Morning": "5:30 AM pickup from your hotel in Siem Reap, 5:45 AM arrive at Phnom Kroam Marsh Land and begin birding along ricefield and lotus farm and grassland near the great lake, 9:00 AM continue through rice paddies and scrub for raptors, swallows and open-country birds, 11:00 AM return to vehicle, 11:30 AM arrive back at your hotel",
      "Option 2 - Afternoon": "2:30 PM pickup from your hotel in Siem Reap, 2:45 PM arrive at Phnom Kroam Marsh Land, 3:00 PM birding in the marsh and grassland in warm afternoon light, 5:00 PM final scans for raptors and harriers, 5:30 PM return to your hotel"
    },
    birdSpecies: ["Cinnamon Bittern", "Yellow Bittern", "Black Bittern", "Lesser Coucal", "Greater Coucal", "Grey Heron", "Purple Heron", "Great Egret", "Intermediate Egret", "Little Egret", "Cattle Egret", "Chinese Pond Heron", "Javan Pond Heron", "Black-crowned Night Heron", "Asian Openbill", "Painted Stork", "Spot-billed Pelican", "Oriental Darter", "Little Cormorant", "Indian Cormorant", "Great Cormorant", "White-breasted Waterhen", "Purple Swamphen", "Common Moorhen", "Bronze-winged Jacana", "Pheasant-tailed Jacana", "White-throated Kingfisher", "Common Kingfisher", "Pied Kingfisher", "Brown Shrike", "Barn Swallow", "Red-rumped Swallow", "Asian Golden Weaver", "Baya Weaver", "Streaked Weaver", "Black-browed Reed Warbler", "Oriental Reed Warbler", "Plain-backed Sparrow", "Indochinese Bushlark", "Oriental Skylark", "Pied Harrier", "Eastern Marsh Harrier", "Black Kite", "Shikra", "Eurasian Kestrel"],
    included: ["Transport from Siem Reap and return", "English-speaking birding guide", "Bottled drinking water", "All site access fees"],
    notIncluded: ["International flights", "Travel insurance", "Entry visa", "Alcoholic and soft drinks", "Tips and gratuities", "Personal expenses"],
    bestSeason: "Year-round, with best conditions November to April. Morning departures are recommended during the hot season.",
    physicalEffort: "Easy. Walking 2–4 km on flat, open terrain and short marsh-edge tracks. Suitable for all fitness levels.",
    weather: "Hot and humid conditions expected. Mornings are cooler and usually most productive; afternoons can be warm but offer good light for photography.",
    food: "No meals included on this short tour. Bottled water is provided.",
    thingsToBring: "Hat, sunglasses, sunscreen, insect repellent, binoculars, and a camera"
  }, {
    id: 2.5,
    slug: "half-day-bengal-florican",
    seoTitle: "Half-Day Bengal Florican Birding | Siem Reap, Cambodia",
    seoDescription: "Look for the critically endangered Bengal Florican on a half-day Cambodia birding tour from Siem Reap, with grassland specialists and Sarus Crane also possible.",
    title: "Full-Day Birding at Bengal Florican Grassland",
    description: "The Bengal Florican is one of the world's rarest birds and is found mainly in the grasslands around Tonle Sap Lake in Cambodia. It is listed as Critically Endangered, and Cambodia is home to most of the remaining population in Southeast Asia.\n\nTo help protect this rare bird, the Cambodian government has established six Bengal Florican Conservation Areas across the Tonle Sap grasslands. These protected areas are cared for by local communities, conservation groups, and government agencies working together to protect the Bengal Florican and its natural habitat.\n\nJoin a half-day birding trip to the Bengal Florican Grassland on the Tonle Sap floodplain, one of the most reliable places to see the critically endangered Bengal Florican. Open grasslands and seasonally flooded fields also support a variety of species, including wetland and grassland specialists such as Sarus Crane, Pied Harrier, Manchurian Reed Warbler, Oriental Skylark, Oriental Pratincole, Stork, Pelican, and more than 60 other species.\u00a0Choosing a morning session is the best time to see the display activity in the morning, or an afternoon session for softer light.",
    duration: "Full Day (3–6 hours)",
    difficulty: "Easy",
    groupSize: "2 people",
    price: "$255 Per Person",
    image: bengalFloricanGrasslandBirdAsset.url,
    imageAlt: "A Bengal Florican standing in tall golden grassland",
    imageCredit: "Photo source: Google",
    images: [],
    category: "cultural",
    highlights: ["Bengal Florican", "Sarus Crane", "Grassland specialists", "Morning & afternoon options", "Tonle Sap floodplain"],
    rating: 4.8,
    schedule: {
      "Option 1 - Morning (5:30 AM – 11:30 AM)": "5:30 AM pickup from your hotel in Siem Reap with packed breakfast, 6:30 AM arrive at Bengal Florican Grassland and begin scanning for displaying males and grassland species, 9:00 AM continue birding across the floodplain for Sarus Crane, harriers, larks and warblers, 11:00 AM final checks and return to vehicle, 11:30 AM arrive back at your hotel",
      "Option 2 - Afternoon (2:30 PM – 5:30 PM)": "2:30 PM pickup from your hotel in Siem Reap, 3:30 PM arrive at Bengal Florican Grassland for afternoon birding in warm light, 4:30 PM scan for displaying males, harriers and open-country species, 5:30 PM return to your hotel"
    },
    birdSpecies: ["Bengal Florican", "Sarus Crane", "Manchurian Reed Warbler", "Oriental Skylark", "Singing Bushlark", "Indochinese Bushlark", "Oriental Pratincole", "Common Buttonquail", "Blue-breasted Quail", "Small Buttonquail", "Asian Pied Starling", "Pied Harrier", "Eastern Marsh Harrier", "Black Kite", "Shikra", "Eurasian Kestrel", "Red Avadavat", "Streaked Weaver", "Asian Golden Weaver", "Baya Weaver", "Barn Swallow", "Red-rumped Swallow", "Plain-backed Sparrow", "Cinnamon Bittern", "Yellow Bittern", "Black Bittern", "Lesser Coucal", "Greater Coucal", "Chinese Pond Heron", "Javan Pond Heron", "Black-crowned Night Heron", "Grey Heron", "Purple Heron", "Great Egret", "Intermediate Egret", "Little Egret", "Cattle Egret", "Painted Stork", "Asian Openbill", "Spot-billed Pelican", "White-breasted Waterhen", "Bronze-winged Jacana", "Pheasant-tailed Jacana"],
    included: ["Transport from Siem Reap and return", "English-speaking birding guide", "Packed breakfast (morning option)", "Bottled drinking water", "All site access fees"],
    notIncluded: ["International flights", "Travel insurance", "Entry visa", "Alcoholic and soft drinks", "Tips and gratuities", "Personal expenses"],
    bestSeason: "Mid-February to early May for Bengal Florican display season; November to April also good for general grassland birding",
    physicalEffort: "Easy. Walking 2–4 km on flat grassland and floodplain tracks. Suitable for all fitness levels.",
    weather: "Hot and dry conditions expected. Mornings are cooler and most productive; afternoons offer warm light for photography.",
    food: "Packed breakfast included on the morning option. No meals on the afternoon option.",
    thingsToBring: "Hat, sunglasses, sunscreen, insect repellent, binoculars, and a camera"
  }, {
    id: 2.55,
    slug: "bengal-florican-kampong-khleang",
    seoTitle: "Bengal Florican & Kampong Khleang Birding | Siem Reap",
    seoDescription: "Pair Bengal Florican grassland birding with a boat visit to Kampong Khleang Stilt House Village on this full-day Siem Reap birdwatching and Tonle Sap tour.",
    title: "Bengal Florican and Kampong Khleang Stilt House Village",
    description: "Combine a morning of birding at Bengal Florican Grassland with an afternoon visit to Kampong Khleang Stilt House Village on the Tonle Sap.\n\nIn the morning, we scan the open grasslands and seasonally flooded fields of the Bengal Florican Conservation Area for the critically endangered Bengal Florican, together with other grassland and wetland species.\n\nAfter lunch, we travel to Kampong Khleang, one of the largest stilt house villages on the Tonle Sap. We visit the village and its flooded forest by boat, seeing waterbirds, fishing life, and the daily rhythm of the lake.\n\nThis tour brings two of the Tonle Sap's most rewarding experiences together in a single day.",
    duration: "Full Day (8–9 hours)",
    difficulty: "Easy",
    groupSize: "2 people",
    price: "$315 Per Person",
    image: bengalFloricanGrasslandBirdAsset.url,
    imageAlt: "A Bengal Florican standing in tall golden grassland",
    imageCredit: "Photo source: Google",
    images: [],
    category: "cultural",
    highlights: ["Bengal Florican Grassland", "Kampong Khleang", "Stilt House Village", "Tonle Sap floating village", "Morning and afternoon sessions"],
    rating: undefined,
    schedule: {
      "5:30 AM": "Pickup from your hotel in Siem Reap with packed breakfast",
      "6:30 AM": "Arrive at Bengal Florican Grassland and begin morning birding",
      "9:00 AM": "Continue scanning the grasslands and flooded fields for grassland and wetland species",
      "11:30 AM": "Return to the vehicle and travel toward Kampong Khleang",
      "12:30 PM": "Lunch stop at a local restaurant near the village",
      "2:00 PM": "Arrive at Kampong Khleang Stilt House Village and visit the village and flooded forest by boat",
      "4:30 PM": "Return to the vehicle and head back to Siem Reap",
      "6:00 PM": "Arrive back at your hotel"
    },
    birdSpecies: ["Bengal Florican", "Sarus Crane", "Manchurian Reed Warbler", "Oriental Skylark", "Singing Bushlark", "Indochinese Bushlark", "Oriental Pratincole", "Common Buttonquail", "Blue-breasted Quail", "Small Buttonquail", "Asian Pied Starling", "Pied Harrier", "Eastern Marsh Harrier", "Black Kite", "Shikra", "Eurasian Kestrel", "Red Avadavat", "Streaked Weaver", "Asian Golden Weaver", "Baya Weaver", "Barn Swallow", "Red-rumped Swallow", "Plain-backed Sparrow", "Cinnamon Bittern", "Yellow Bittern", "Black Bittern", "Lesser Coucal", "Greater Coucal", "Chinese Pond Heron", "Javan Pond Heron", "Black-crowned Night Heron", "Grey Heron", "Purple Heron", "Great Egret", "Intermediate Egret", "Little Egret", "Cattle Egret", "Painted Stork", "Asian Openbill", "Spot-billed Pelican", "White-breasted Waterhen", "Bronze-winged Jacana", "Pheasant-tailed Jacana"],
    included: ["Transport from Siem Reap and return", "English-speaking birding guide", "Packed breakfast (morning session)", "Bottled drinking water", "All site access fees"],
    notIncluded: ["International flights", "Travel insurance", "Entry visa", "Lunch", "Alcoholic and soft drinks", "Tips and gratuities", "Personal expenses"],
    bestSeason: "Mid-February to early May for Bengal Florican display season; November to April also good for grassland and Tonle Sap birding",
    physicalEffort: "Easy. Walking 2–4 km on flat grassland, plus a short boat visit at the village. Suitable for all fitness levels.",
    weather: "Hot and dry conditions expected. Mornings are cooler and most productive; afternoons are warm and open on the water.",
    food: "Packed breakfast is included on the morning session. Lunch is at your own cost at a local restaurant.",
    thingsToBring: "Hat, sunglasses, sunscreen, insect repellent, binoculars, and a camera"
  }, {
    id: 2.6,
    slug: "half-day-sarus-crane",
    seoTitle: "Sarus Crane Birding Tour | Ang Trapaeng Thmor, Cambodia",
    seoDescription: "Leave Siem Reap early for a half-day Sarus Crane birding tour at Ang Trapaeng Thmor. Scan wetlands and grassland for cranes, harriers, owls and waterbirds.",
    title: "Half-Day Morning Birding at Sarus Crane Conservation Area",
    description: "The Ang Trapaeng Thmor Sarus Crane Conservation Area is one of the best places in Cambodia to see the magnificent Sarus Crane, the world's tallest flying bird. Located about 120 km northwest of Siem Reap in Banteay Meanchey Province, this large reservoir and wetland is an important refuge for birds and wildlife.\n\nOriginally built during the Khmer Empire in the 12th century as a huge water reservoir, Ang Trapaeng Thmor is now a protected conservation area covering more than 12,000 hectares of wetlands, rice fields, and flooded grasslands. It provides food and shelter for many resident and migratory birds.\n\nEnjoy a half-day morning birding trip to the Sarus Crane Conservation Area, one of the best places in Cambodia to see the world's tallest flying bird. The area is made up of rice fields and shallow wetlands on the Tonle Sap floodplain, creating ideal habitat for Sarus Cranes and many other wetland birds.\n\nWe leave early in the morning to arrive as the cranes leave their overnight roosts and fly out to feed. The cool morning air and soft sunrise light provide excellent conditions for birdwatching and photography.\n\nIn addition to the Target Sarus Crane, we hope to see Pied Harrier, Eastern Marsh Harrier, Black Kite, Brown Wood Owl, Spotted Owlet, Black-winged Kite, herons, egrets, and a variety of other grassland and wetland birds before returning to Siem Reap.",
    duration: "Half Day (6 hours)",
    difficulty: "Easy",
    groupSize: "2 people",
    price: "$234 Per Person",
    image: sarusCraneHalfDay,
    imageAlt: "Sarus Cranes displaying and foraging in wetland grassland",
    images: [sarusCraneHalfDay],
    category: "water",
    highlights: ["Sarus Crane", "Pied Harrier", "Grassland specialists", "Sunrise photography", "Easy access from Siem Reap"],
    rating: 4.8,
    schedule: {
      "5:00 AM": "Pickup from your hotel in Siem Reap with packed breakfast",
      "6:15 AM": "Arrive at Sarus Crane Conservation Area and begin birding as cranes leave the roost",
      "7:30 AM": "Scan the wetlands and grassland for harriers, herons, waterbirds and larks",
      "9:00 AM": "Short break for packed breakfast in the field",
      "9:30 AM": "Continue birding through rice paddies and reservoir edges for open-country species",
      "10:30 AM": "Final scans and return to the vehicle",
      "11:00 AM": "Arrive back at your hotel in Siem Reap"
    },
    birdSpecies: ["Sarus Crane", "Pied Harrier", "Eastern Marsh Harrier", "Greater Spotted Eagle", "Black-winged Kite", "Black Kite", "Shikra", "Eurasian Kestrel", "Watercock", "Cotton Pygmy-goose", "Knob-billed Duck", "Bronze-winged Jacana", "Pheasant-tailed Jacana", "Black-headed Ibis", "Painted Stork", "Asian Openbill", "Spot-billed Pelican", "Oriental Darter", "Grey Heron", "Purple Heron", "Great Egret", "Intermediate Egret", "Little Egret", "Cattle Egret", "Chinese Pond Heron", "Javan Pond Heron", "Black-crowned Night Heron", "Cinnamon Bittern", "Yellow Bittern", "Black Bittern", "White-breasted Waterhen", "Purple Swamphen", "Common Moorhen", "Oriental Skylark", "Indochinese Bushlark", "Singing Bushlark", "Barn Swallow", "Red-rumped Swallow", "Amur Stonechat", "Pied Bush Chat", "Plain-backed Sparrow", "Asian Golden Weaver", "Baya Weaver", "Red Avadavat"],
    included: ["Transport from Siem Reap and return", "English-speaking birding guide", "Packed breakfast", "Bottled drinking water", "All site access fees"],
    notIncluded: ["International flights", "Travel insurance", "Entry visa", "Alcoholic and soft drinks", "Tips and gratuities", "Personal expenses"],
    bestSeason: "November to April (Peak: January-March) when Sarus Cranes return to the conservation area.",
    physicalEffort: "Easy. Walking 2–4 km on flat grassland and reservoir-edge tracks. Suitable for all fitness levels.",
    weather: "Hot and dry conditions expected. Mornings are cooler and most productive for birding and photography.",
    food: "Packed breakfast is included. No other meals are provided on this short tour.",
    thingsToBring: "Hat, sunglasses, sunscreen, insect repellent, binoculars, and a camera"
  }, {
    id: 2.7,
    slug: "bengal-florican-angkor-wat",
    seoTitle: "Bengal Florican & Angkor Wat Birding | Siem Reap, Cambodia",
    seoDescription: "Combine Bengal Florican grassland birding with an afternoon at Angkor Wat on a Siem Reap birdwatching tour featuring wildlife, temples and local guiding.",
    title: "Full-Day Birding Tour: Bengal Florican Grassland and Angkor Wat Tours",
    description: "Enjoy a full day exploring two of Cambodia's most famous attractions—its amazing birdlife and the world-famous Angkor temples.\n\nTo protect this remarkable bird, the Cambodian government has established six Bengal Florican Conservation Areas covering more than 310 km² of Tonle Sap grasslands. These protected areas are managed through partnerships between local communities, conservation organizations, and government agencies to safeguard both the bird and its habitat.\n\nWe start early in the morning with a visit to the Bengal Florican Conservation Area, one of the best places to see the critically endangered Bengal Florican. Cambodia is home to most of the world's remaining population, making this a very special birding destination. We hope to see the males performing their spectacular display flights over the grasslands, along with other birds such as Pied Harrier, Eastern Marsh Harrier, Manchurian Reed Warbler, Singing Bushlark, Sarus Crane, and more than 65 species.\n\nAfter lunch, we return to Siem Reap and spend the afternoon birding around the beautiful Angkor Wat temple complex. The ancient temples, forest, and moats provide excellent habitat for many bird species, offering a perfect mix of wildlife, history, and culture in a single day.",
    duration: "Full Day (12 hours)",
    difficulty: "Easy",
    groupSize: "2 people",
    price: "$280 Per Person",
    image: bengalFloricanGrasslandTourAsset.url,
    imageAlt: "A Bengal Florican standing among tall grasses",
    images: [bengalFloricanGrasslandTourAsset.url],
    category: "cultural",
    highlights: ["Bengal Florican", "Angkor Wat birding", "Critically endangered species", "World heritage temple", "Dawn display", "Grassland & forest birds"],
    rating: 5.0,
    schedule: {
      "5:00 AM": "Pickup from your hotel in Siem Reap with packed breakfast",
      "6:00 AM": "Arrive at Bengal Florican Grassland and begin scanning for displaying males and grassland species until mid-morning",
      "9:00 AM": "Continue birding across the floodplain for Sarus Crane, harriers, larks, warblers and open-country specialists",
      "10:30 AM": "Return to vehicle and transfer back to Siem Reap",
      "11:30 AM": "Lunch break at a local restaurant in Siem Reap (not included)",
      "1:00 PM": "Transfer to the Angkor Wat area for afternoon birding along ancient moats, forest corridors and grassland clearings",
      "2:00 PM": "Birding around Angkor Wat temple complex — search for Asian Barred Owlet, Hainan Blue Flycatcher, woodpeckers and forest species",
      "4:00 PM": "Continue to Angkor Thom and Bayon area for late-afternoon birding and temple exploration",
      "5:00 PM": "Return to your hotel in Siem Reap"
    },
    birdSpecies: ["Bengal Florican", "Sarus Crane", "Manchurian Reed Warbler", "Oriental Skylark", "Singing Bushlark", "Indochinese Bushlark", "Oriental Pratincole", "Common Buttonquail", "Blue-breasted Quail", "Small Buttonquail", "Asian Pied Starling", "Pied Harrier", "Eastern Marsh Harrier", "Black Kite", "Shikra", "l", "Red Avadavat", "Streaked Weaver", "Asian Golden Weaver", "Baya Weaver", "Barn Swallow", "Red-rumped Swallow", "Plain-backed Sparrow", "Cinnamon Bittern", "Yellow Bittern", "Black Bittern", "Lesser Coucal", "Greater Coucal", "Chinese Pond Heron", "\n", "Black-crowned Night Heron", "Grey Heron", "Purple Heron", "Great Egret", "Intermediate Egret", "Little Egret", "Cattle Egret", "Painted Stork", "Asian Openbill", "Spot-billed Pelican", "White-breasted Waterhen", "Bronze-winged Jacana", "Pheasant-tailed Jacana", "Asian Barred Owlet", "Hainan Blue Flycatcher", "White-throated Rock Thrush", "\n", "\n", "Greater Flameback", "\n", "Green-billed Malkoha", "Rufous Treepie", "Indochinese Roller", "Oriental Pied Hornbill"],
    included: ["All transport from Siem Reap and return", "English-speaking birding guide", "Packed breakfast", "Bottled drinking water", "All site access fees", "Temple area entrance permit guidance"],
    notIncluded: ["International flights", "Travel insurance", "Entry visa", "Temple entrance fee (USD 37)", "Lunch and other meals", "Alcoholic and soft drinks", "Tips and gratuities", "Personal expenses"],
    bestSeason: "Mid-February to early May for Bengal Florican display season; November to April also excellent for general birding and temple photography. Tours available year-round.",
    physicalEffort: "Easy. Walking 4–6 km in total on flat grassland and temple grounds. Suitable for all fitness levels comfortable with tropical conditions and early starts.",
    weather: "Hot and dry conditions expected. Morning grassland birding is cooler; afternoon temple sites can be warm. Sun protection essential.",
    food: "Packed breakfast is included. Lunch is not included — there will be a midday break in Siem Reap with restaurant options. Khmer cuisine is available at local restaurants near the temple complex.",
    thingsToBring: "Hat, sunglasses, sunscreen, insect repellent, binoculars, camera, and modest clothing for temple visits (shoulders and knees covered)"
  }, {
    id: 2,
    slug: "prek-toal-floating-village",
    seoTitle: "Prek Toal Birdwatching & Floating Village Tour | Cambodia",
    seoDescription: "Take a Prek Toal birdwatching tour from Siem Reap to Tonle Sap. Visit the waterbird sanctuary and floating village by boat with meals and a local guide.",
    title: "Full-Day Tours to Birding at Prek Toal Waterbird Sanctuary and Visit Floating Village",
    description: "Tonle Sap Great Lake is the largest freshwater lake in Southeast Asia and one of Cambodia's most important natural treasures. The lake changes dramatically with the seasons. During the rainy season, it expands to several times its dry-season size, creating vast flooded forests, wetlands, and grasslands that support an incredible variety of wildlife.\n\nThe lake is famous for its rich biodiversity and is home to hundreds of bird species, many of them rare or globally threatened. It also provides important habitat for fish, reptiles, and mammals, making it one of the most productive freshwater ecosystems in the world. Around the lake, traditional floating villages have existed for generations, with local communities relying on fishing and the lake's natural resources for their livelihoods.\n\nFor birdwatchers, Tonle Sap is one of Southeast Asia's top destinations. Its flooded forests and wetlands attract thousands of breeding waterbirds, including Spot-billed Pelican, Milky Stork, Painted Stork, Greater and Lesser Adjutants, Asian Openbill, and many other wetland species. A visit to Tonle Sap offers a unique combination of outstanding birdwatching, beautiful scenery, and a fascinating glimpse into Cambodia's traditional way of life.\n\nPrek Toal Bird Sanctuary is located on the northwestern side of Tonle Sap Lake and is one of Cambodia's best birdwatching sites. The sanctuary is part of the Tonle Sap Biosphere Reserve and is famous for its seasonally flooded freshwater forest.",
    duration: "Full Day (11 hours)",
    difficulty: "Easy",
    groupSize: "2 people",
    price: "$244 Per Person",
    image: prekToalWaterbirdSanctuary,
    imageAlt: "Flooded forest trees rising from the Tonle Sap waters at Prek Toal",
    images: [prekToalWaterbirdSanctuary],
    category: "water",
    highlights: ["Greater Adjutant", "Milky Stork", "Floating village", "Ramsar wetlands", "Community restaurant", "150+ bird species"],
    rating: 4.9,
    schedule: {
      "Option 1 - Full Day": "5:30 AM pickup from hotel, 7:30 AM packed breakfast on boat, 8:30 AM arrive at Prek Toal floating village, 8:45 AM transfer to smaller community boats, 9:30 AM arrive at observation platform and climb treetop for bird colony views, 10:30 AM return to village for lunch at Saray Community Restaurant, 12:45 PM visit Water Hyacinth Handicraft Workshop, 1:00 PM paddle boat tour around floating village, 3:15 PM travel back to Siem Reap, 4:00 PM arrive back at hotel",
      "Option 2 - Afternoon": "9:30 AM pickup from hotel, 12:30 PM lunch at local restaurant at Prek Toal Floating Village, 2:50 PM arrive and begin birding at Prek Toal Waterbird Sanctuary platform, 5:00 PM return to vehicle, 5:30 PM drop-off at hotel"
    },
    birdSpecies: ["Greater Adjutant", "Lesser Adjutant", "Painted Stork", "Milky Stork", "Great Cormorant", "Purple Heron", "Black Bittern", "Cinnamon Bittern", "Spot-billed Pelican", "Yellow Bittern", "Asian Openbill", "Medium Egret", "Oriental Darter", "Indian Cormorant", "Gray-headed Fish Eagle", "Oriental Reed Warbler", "Dusky Warbler", "Black-browed Reed Warbler", "Plain-backed Sparrow", "Amur Stonechat", "Pied Bush Chat", "Black-collared Starling", "Brown Shrike", "Oriental Pratincole", "Rufous Woodpecker", "White-breasted Waterhen", "Black-headed Ibis"],
    included: ["All transport including transfers", "All reserve entry fees", "Meals, breakfast and lunch on the day of departure", "Bottled drinking water", "Boat trips", "English-speaking birding guide", "Community restaurant meal", "Handicraft workshop visit"],
    notIncluded: ["International flights", "Travel insurance", "Entry visa", "Alcoholic and soft drinks", "Tips", "Laundry", "Hotel mini bar", "Phone calls", "Any other items of a personal nature"],
    bestSeason: "November to April (Peak: January-March) when water levels are low and all waterbirds come to breed at Prek Toal Waterbird Sanctuary",
    physicalEffort: "This trip does not require any great physical effort in terms of long uphill hikes, but does require that participants are fit enough to walk, sometimes for 1 kilometre in hot conditions. The walking is mostly on a flat landscape, but some walking on even ground is needed to search for some key species. The physical effort required is well within the capabilities of most healthy people with the ability to deal with tropical climates.",
    weather: "Hot and dry weather is expected throughout this tour. There is always the possibility of a shower or two, given the world's changing climate, but it is likely to be dry most, if not all, of the time. Midday temperatures are likely to be very hot, but most of the woodland sites we visit have low humidity. Wetland sites, however, can be fairly humid by their very nature. The tour has been paced so that we have plenty of time and are not forced to be birding throughout the heat of the day to see most of the birds.",
    food: "Khmer cuisine is similar to most Southeast Asian cooking, but rather less spicy. The traditional cuisine of the country is recovering after much of the knowledge being lost through the years of war here, but staff at the lodges we visit cook a wide variety of good local food. The former French influence manifests itself in the fact that good bread is available in many areas, and for those who like beer, there is a surprisingly wide range of local brews to try.",
    thingsToBring: "Hat, sunglasses, sunscreen, insect repellent, and binoculars"
  }, {
    id: 3,
    slug: "koh-ker-beng-mealea-birding",
    seoTitle: "Koh Ker & Beng Mealea Birding Tour | Siem Reap, Cambodia",
    seoDescription: "Explore Koh Ker and Beng Mealea on a full-day birding tour from Siem Reap. Search forest and temple habitats for woodpeckers, falconets and other birds.",
    title: "Full-Day Trip to Birding at Koh Ker and Beng Mealea",
    description: "This tour combines Cambodia's most important birding sites with conservation-based tourism, maximizing your chances of seeing your target species. Koh Ker is a remote archaeological site in northern Cambodia, located about 120 kilometres from Siem Reap. It contains more than 180 sanctuaries within a protected area of approximately 81 square kilometres. Only around two dozen monuments are accessible to visitors, as most sanctuaries remain hidden within the forest.\n\nKoh Ker is situated in dry dipterocarp forest with areas of semi-evergreen forest, providing excellent habitat for wildlife. Notable bird species here include eight species of woodpeckers, Rufous-winged Buzzard, White-rumped Pygmy Falcon, and Collared Falconet.\n\nBeng Mealea (\"Lotus Pond\") is an Angkor-period temple located about 40 kilometres east of the main Angkor temple complex. Originally built as a Hindu temple with later Buddhist carvings, it remains largely unrestored, with trees and dense vegetation growing among its towers and courtyards. The surrounding semi-evergreen forest offers excellent birding opportunities, including the chance to see migrant species such as Hainan Blue Flycatcher and White-throated Rock Thrush.",
    duration: "​Full Day (12.5 hours)",
    difficulty: "Easy",
    groupSize: "2 people",
    price: "$219 Per Person",
    image: kohKerWoodpeckers,
    imageAlt: "Two woodpeckers clinging to a tree trunk at Koh Ker",
    images: [kohKerWoodpeckers],
    category: "cultural",
    highlights: ["White-Rumped Pygmy Falcon", "8 Woodpecker species", "Remote temples", "Forest birding", "Temple exploration", "Beng Mealea ruins"],
    rating: 5.0,
    schedule: {
      "5:00 AM": "Pick up from hotel, transfer to Koh Ker with packed breakfast from Siem Reap",
      "8:00 AM": "Arrive near Koh Ker for birding and have breakfast",
      "12:00 AM": "Lunch at Koh Ker",
      "1:00 PM": "Visit Koh Ker temple",
      "2:30 PM": "Visit Beng Melea temple, birding",
      "5:00 PM": "Arrive back at Siem Reap hotel"
    },
    birdSpecies: ["White-Rumped Pygmy Falcon", "Rufous-winged Buzzard", "Crested Serpent Eagle", "Red-breasted Parakeet", "Blossom-headed Parakeet", "Velvet-fronted Nuthatch", "Brown Prinia", "Rufescent Prinia", "Small Minivet", "Scarlet Minivet", "Indochinese Cuckooshrike", "Ashy Drongo", "Black-hooded Oriole", "Sooty-headed Bulbul", "Purple Sunbird", "Asian Green Bee-eater", "Indochinese Roller", "Hainan Blue Flycatcher", "White-throated Rock Thrush", "Collared Falconet"],
    included: ["All transport", "National park and all reserve entry fees", "All meals - lunch and breakfast", "Bottled drinking water throughout the tour", "Boat trips as specified in itinerary", "Services of English-speaking birding guide"],
    notIncluded: ["International flights", "Travel insurance", "Entry visa", "Alcoholic and soft drinks", "Tips and gratuities", "Laundry services", "Hotel mini bar and phone calls", "Any other items of a personal nature"],
    bestSeason: "November to April (Peak: January-March) - best time slot for birding and bird photography. Tours available year-round.",
    physicalEffort: "This trip does not require any great physical effort in terms of long uphill hikes, but does require that participants are fit enough to walk, sometimes for 3-4 kilometres in hot conditions. The walking is mostly on a flat landscape, but some walking on even ground is needed to search for some key species. The physical effort required is well within the capabilities of most healthy people with the ability to deal with tropical climates.",
    weather: "Hot and dry weather is expected throughout this tour. There is always the possibility of a shower or two, given the world's changing climate, but it is likely to be dry most, if not all, of the time. Midday temperatures are likely to be very hot, but most of the woodland sites we visit have low humidity. Wetland sites, however, can be fairly humid by their very nature. The tour has been paced so that we have plenty of time and are not forced to be birding throughout the heat of the day to see most of the birds.",
    food: "Khmer cuisine is similar to most Southeast Asian cooking, but rather less spicy. The traditional cuisine of the country is recovering after much of the knowledge being lost through the years of war here, but staff at the lodges we visit cook a wide variety of good local food. The former French influence manifests itself in the fact that good bread is available in many areas, and for those who like beer, there is a surprisingly wide range of local brews to try.",
    thingsToBring: "Hat, sunglasses, sunscreen, insect repellent, and binoculars"
  }, {
    id: 4,
    slug: "full-day-ang-trapaeng-thmor",
    seoTitle: "Full-Day Sarus Crane Birding | Ang Trapaeng Thmor, Cambodia",
    seoDescription: "Spend a full day at Ang Trapaeng Thmor Sarus Crane Reserve on a Cambodia birding tour from Siem Reap, scanning wetlands and grassland with a local guide.",
    title: "Full Day Tour to Birding at Ang Trapaeng Thmor Sarus Crane Reserve",
    description: "This reserve offers excellent birdwatching, with another chance to see many species from the previous day alongside large numbers of Sarus Cranes.",
    duration: "Full Day (10.5 hours)",
    difficulty: "Easy",
    groupSize: "2 people",
    price: "$240 Per Person",
    image: bird4,
    imageAlt: "Two Sarus Cranes walking through golden grassland",
    images: [bird4],
    category: "water",
    highlights: ["Sarus Crane", "Greater Spotted Eagle", "Eastern Marsh Harrier", "Wetland birding", "Conservation reserve", "Eld's Deer habitat"],
    rating: 4.8,
    schedule: {
      "5:30 AM": "Pick up from hotel & transfer to Ang Trapaeng Thmor (breakfast packed from Siem Reap)",
      "8:30 AM": "Arrive at Reservoir & meet ranger (make a few birding stops on the way to the Feeding site of Sarus Crane and have breakfast)",
      "8:45 AM": "Start birding around Ang Trapaeng Thmor till 11:30 AM",
      "12:00 PM": "Have lunch in a restaurant",
      "2:00 PM": "Bird watching near the reservoir",
      "4:00 PM": "Arrive back at Siem Reap hotel"
    },
    birdSpecies: ["Sarus Crane", "Black-crowned Night Heron", "Spotted Wood Owl", "Barn Owl", "Spotted Owlet", "Yellow Bittern", "Scarlet-backed Flowerpecker", "Asian Koel", "Cinnamon Bittern", "Black Bittern", "Watercock", "Cotton Pygmy-goose", "Knob-billed (Comb) Duck", "Bronze-winged Jacana", "Pheasant-tailed Jacana", "Black Kite", "Eastern Marsh Harrier", "Pied Harrier", "Dark-necked Tailorbird", "Yellow-vented Bulbul", "Plain-backed Sparrow", "Black-collared Starling", "Lanceolated Warbler", "Black-headed Ibis", "Painted Stork", "Spot-billed Pelican", "Oriental Darter", "Asian Openbill", "Greater Spotted Eagle", "Roofed-winged Buzzard", "Black-winged Kite", "Small Quail", "Blue-breasted Quail", "Oriental Skylark", "Indochinese Bushlark", "Singing Bushlark", "Amur Stonechat", "Pied Bush Chat", "Richard's Pipit", "Paddyfield Pipit", "Red-throated Pipit", "Plain Prinia", "Yellow-bellied Prinia", "Oriental Reed Warbler", "Red Avadavat"],
    included: ["All transport", "National park and all reserve entry fees", "All meals - lunch and breakfast", "Bottled drinking water throughout the tour", "Boat trips as specified in itinerary", "Services of English-speaking birding guide"],
    notIncluded: ["International flights", "Travel insurance", "Entry visa", "Alcoholic and soft drinks", "Tips and gratuities", "Laundry services", "Hotel mini bar and phone calls", "Any other items of a personal nature"],
    bestSeason: "November to April (Peak: January-March) when water levels are low and Sarus Cranes return to Ang Trapaeng Thmor. Recommend tours starting from January to end of April.",
    physicalEffort: "This trip does not require any great physical effort in terms of long uphill hikes, but does require that participants are fit enough to walk, sometimes for 2 kilometres in hot conditions. The walking is mostly on a flat landscape, but some walking on even ground is needed to search for some key species. The physical effort required is well within the capabilities of most healthy people with the ability to deal with tropical climates.",
    weather: "Hot and dry weather is expected throughout this tour. There is always the possibility of a shower or two, given the world's changing climate, but it is likely to be dry most, if not all, of the time. Midday temperatures are likely to be very hot, but most of the woodland sites we visit have low humidity. Wetland sites, however, can be fairly humid by their very nature. The tour has been paced so that we have plenty of time and are not forced to be birding throughout the heat of the day to see most of the birds.",
    food: "Khmer cuisine is similar to most Southeast Asian cooking, but rather less spicy. The traditional cuisine of the country is recovering after much of the knowledge being lost through the years of war here, but staff at the lodges we visit cook a wide variety of good local food. The former French influence manifests itself in the fact that good bread is available in many areas, and for those who like beer, there is a surprisingly wide range of local brews to try.",
    thingsToBring: "Hat, sunglasses, sunscreen, insect repellent, and binoculars"
  }, {
    id: 5,
    slug: "angkor-wat-birding-temples",
    seoTitle: "Angkor Wat Birding & Temple Tour | Siem Reap, Cambodia",
    seoDescription: "Blend birdwatching and Khmer heritage on an Angkor Wat birding and temple tour from Siem Reap, including Ta Prohm, Bayon and forest birds with a local guide.",
    title: "Full-Day Tours to Full-Day Birding and Angkor Wat Temple Tour",
    description: "This tour combines the most important birding experiences with the country's rich cultural heritage at the same sites. Angkor Wat is a Hindu–Buddhist temple complex covering 162 hectares within the ancient Khmer capital of Angkor. Originally constructed in the 12th century as a Hindu temple dedicated to the god Vishnu, it is located just 7 kilometers north of Siem Reap.\n\nAngkor Wat is not only Cambodia's most iconic temple but also a surprisingly rewarding birding site. The surrounding moat and forest patches provide feeding and roosting habitats for more than 50 bird species. After birdwatching and learning about the history of Angkor Wat, we continue to Bayon and Ta Prohm temples. At Ta Prohm, we search for Alexandrine Parakeet and Red-breasted Parakeet in an extraordinary setting made famous by the movie Tomb Raider, where massive tree roots entwine the ancient ruins. The day concludes with further birdwatching at Bayon Temple until sunset.",
    duration: "​Full Day (12.5 hours)",
    difficulty: "Easy",
    groupSize: "2-8 people",
    price: "$17 Per Person",
    image: bird5,
    imageAlt: "An Asian Barred Owlet perched on a branch in forest at Angkor Wat",
    category: "cultural",
    highlights: ["Angkor Wat sunrise", "Forest Wagtail", "White-throated Rock Thrush", "Hainan Blue Flycatcher", "Ta Prohm Temple", "50+ bird species", "Bayon Temple"],
    rating: 4.7,
    schedule: {
      "5:00 AM": "Pick up from hotel to Angkor Wat (15 minutes or more on the road)",
      "5:30 AM": "Visit sunrise at Angkor Wat temple and birding",
      "9:00 AM": "Visit the temple and learn about Khmer history",
      "11:30 AM": "Lunch time in the temple area",
      "1:30 PM": "Birds seen in the forest around the temple, visit Ta Prohm and Bayon",
      "5:30 PM": "Driver will bring you back to the hotel"
    },
    birdSpecies: ["Hainan Blue Flycatcher", "Taiga Flycatcher", "Asian Brown Flycatcher", "Forest Wagtail", "White-throated Rock Thrush", "Black-capped Kingfisher", "Asian Barred Owlet", "Black Baza", "Alexandrine Parakeet", "Red-breasted Parakeet", "Ashy Minivet", "Greater Racket-tailed Drongo", "Yellow-browed Warbler", "Pale-legged Leaf Warbler"],
    included: ["Services of English-speaking birding guide", "All reserve entry fees", "Meals, breakfast and lunch on the day of departure", "Bottled drinking water", "Boat trips", "All transport"],
    notIncluded: ["International flights", "Travel insurance", "Entry visa", "Alcoholic and soft drinks", "Tips", "Laundry", "Hotel mini bar", "Phone calls", "Any other items of a personal nature"],
    bestSeason: "November to April (Peak: January-February-April) for optimal birding and temple photography conditions",
    physicalEffort: "This trip does not require any great physical effort in terms of long uphill hikes, but does require that participants are fit enough to walk, sometimes for 1.3 kilometres in hot conditions. The walking is mostly on a flat landscape, but some walking on even ground is needed to search for some key species. The physical effort required is well within the capabilities of most healthy people with the ability to deal with tropical climates.",
    weather: "Hot and dry weather is expected throughout this tour. There is always the possibility of a shower or two, given the world's changing climate, but it is likely to be dry most, if not all, of the time. Midday temperatures are likely to be very hot, but most of the woodland sites we visit have low humidity. Wetland sites, however, can be fairly humid by their very nature. The tour has been paced so that we have plenty of time and are not forced to be birding throughout the heat of the day to see most of the birds.",
    food: "Khmer cuisine is similar to most Southeast Asian cooking, but rather less spicy. The traditional cuisine of the country is recovering after much of the knowledge being lost through the years of war here, but staff at the lodges we visit cook a wide variety of good local food. The former French influence manifests itself in the fact that good bread is available in many areas, and for those who like beer, there is a surprisingly wide range of local brews to try.",
    thingsToBring: "Hat, sunglasses, sunscreen, insect repellent, and binoculars"
  }, {
    id: 7,
    slug: "three-day-be-treed-birding",
    seoTitle: "Three-Day Be Treed Birding Tour | Preah Vihear, Cambodia",
    seoDescription: "Spend three days birding at Be Treed Adventure in Preah Vihear. Explore dry forest, grassland and Angkorian sites while supporting community conservation.",
    title: "Three-Day Tour to Birding at Be Treed Adventure",
    description: "Welcome to BeTreed Adventures, a peaceful eco-lodge in Preah Vihear Province, Cambodia. Just three hours from Siem Reap, between the ancient temples of Koh Ker and Preah Khan of Kampong Svay, BeTreed is the perfect place to enjoy nature, explore the forest, and experience a quieter side of Cambodia away from the crowds..\n\nWorking closely with local communities, BeTreed supports conservation of the 42,000-hectare Phnom Tnout–Phnom Pok Wildlife Sanctuary, a unique dry dipterocarp forest landscape. Your visit directly contributes to protecting wildlife and forests while supporting local livelihoods.\n\nActivities are tailored to your interests and may include birdwatching, wildlife tracking, jungle hiking, night walks, and visits to Angkorian temple ruins. Guests may encounter birds, deer, macaques, langurs, gibbons, squirrels, and even banteng.\n\n\u00a0Common target species include Lineated Barbet, Coppersmith Barbet, Greater Racket-tailed Drongo, Black-naped Oriole, Scarlet Minivet, Common Flameback, White-throated Kingfisher, Asian Green Bee-eater, Oriental Pied Hornbill, Alexandrine Parakeet, Blossom-headed Parakeet, Red-breasted Parakeet, White-throated Rock Thrush, Forest Wagtail, Asian Brown Flycatcher, and Brown-backed Needletail during migration. Lucky visitors may also spot Black Baza, Shikra, or other forest raptors soaring above the trees.\u00a0",
    duration: "3 Days / 2 Nights",
    difficulty: "Moderate",
    groupSize: "2-8 people",
    price: "$ Per Person",
    image: beTreedAdventure,
    imageAlt: "Birds moving through leafy branches at Be Treed Adventure",
    images: [beTreedAdventure],
    category: "multi-day",
    highlights: ["Bengal Florican", "White-rumped Pygmy-Falcon", "Tree House accommodation", "Conservation tourism", "Angkorian cave temples", "Forest zipline", "Community-based ecotourism"],
    rating: 4.9,
    schedule: {
      "Day 1": "Bengal Florican Grasslands & BeTreed Adventure:\nThe grasslands also support many other rare species, including, Bangle Florican, Painted Stork, Singing Bushlark, Oriental Skylark, Oriental Pratincole, Pied/Eastern Marsh Harrier and +50 Species. \n\nOvernight at BeTreed Adventure.",
      "Day 2": "Wildlife & Forest Exploration at BeTreed - Full day dedicated to exploring BeTreed's diverse habitats from dry deciduous to evergreen forest.\n\n Overnight again at BeTreed Adventure",
      "Day 3": "Birding Trails & Siem Reap + Koh Ker Temple - Morning bird and wildlife walk around BeTreed. Afternoon continue to Koh Ker Complex for bird watching learn about temple history. Return to Siem Reap"
    },
    birdSpecies: ["Painted Stork", "Egrets", "Blue-breasted Quail", "Small Buttonquail", "Bengal Florican", "Pied Harrier", "Red Avadavat", "Singing Bushlark", "Black-browed Reed-warbler", "Manchurian Reed-warbler", "Lanceolated Warbler", "Striated Grassbird", "Scarlet Minivet", "Small Minivet", "Indochinese Roller", "Indochinese Bushlark", "White-rumped Pygmy-Falcon", "Rufous-winged Buzzard", "Pale-capped Pigeon", "Collared Scops Owl", "Savanna Nightjar", "Rufous-bellied Woodpecker", "Black-headed Woodpecker", "Great Slaty Woodpecker", "Sarus Crane", "Oriental Skylark", "Common Buttonquail", "Asian Pied Starling", "Spotted Redshank", "Little Ringed Plover", "Streaked Weaver", "Oriental Pratincole", "Eastern Marsh Harrier", "Bluethroat"],
    included: ["All transport", "National park and all reserve entry fees", "All accommodation in Cambodia", "All meals - breakfast, lunch and dinner, and breakfast on departure day", "Bottled drinking water throughout the tour", "Services of English-speaking birding guide and local guides"],
    notIncluded: ["International flights", "Travel insurance", "Entry visa", "Alcoholic and soft drinks", "Tips and gratuities", "Laundry services", "Hotel mini bar and phone calls", "Any other items of a personal nature"],
    accommodation: "Tree House at BeTreed with comfortable room, private bathroom/shower, simple private shower/toilet facilities with fans (no air-conditioning). Note: Food at BeTreed is only Vegetarian.",
    bestSeason: "November to April when dry season provides best birding conditions and access to forest trails",
    physicalEffort: "This trip does not require any great physical effort in terms of long uphill hikes, but does require that participants are fit enough to walk, sometimes for 3-4 kilometres in hot conditions. The walking is mostly on a flat landscape, but some walking on even ground is needed to search for some key species. The physical effort required is well within the capabilities of most healthy people with the ability to deal with tropical climates.",
    weather: "Hot and dry weather is expected throughout this tour. There is always the possibility of a shower or two, given the world's changing climate, but it is likely to be dry most, if not all, of the time. Midday temperatures are likely to be very hot, but most of the woodland sites we visit have low humidity. Wetland sites, however, can be fairly humid by their very nature. The tour has been paced so that we have plenty of time and are not forced to be birding throughout the heat of the day to see most of the birds.",
    food: "Vegetarian meals only at BeTreed. Khmer cuisine is similar to most Southeast Asian cooking, but rather less spicy. The traditional cuisine of the country is recovering after much of the knowledge being lost through the years of war here, but staff at the lodges we visit cook a wide variety of good local food. The French influence manifests itself in the fact that good bread is available in many areas, and for those who like beer, there is a surprisingly wide range of local brews to try.",
    thingsToBring: "Hat, sunglasses, sunscreen, insect repellent, and binoculars"
  }, {
    id: 14,
    slug: "key-locations-rare-birds",
    seoTitle: "Rare Bird Locations in Cambodia | Pearaing Birding Trails",
    seoDescription: "Explore key Cambodia birding locations for Bengal Florican, Giant Ibis, Sarus Crane and other rare species, from Tonle Sap wetlands to the Northern Plains.",
    title: "Key Locations for Rare Birds",
    description: "A typical Cambodia rare bird itinerary includes Siem Reap for the temples and birding areas like Prek Toal Bird Sanctuary for storks and pelicans, the Florican Grasslands and Tmatboey in the Northern Plains for the critically endangered Bengal Florican and Giant Ibis, the Vulture Restaurant at Boeng Toal for vultures, and Kratie for the Mekong Wagtail and Irrawaddy Dolphins. The best time to visit for a wide range of species, particularly waterbirds, is typically from January to April.",
    duration: "Information Guide",
    difficulty: "Information Only",
    groupSize: "N/A",
    price: "Free Information",
    image: keyLocationsRareBirds,
    imageAlt: "Guide to key birding locations for rare birds in Cambodia",
    category: "information",
    highlights: ["Birding hotspots", "Species guide", "Travel tips", "Best timing", "Key locations"],
    rating: 5.0,
    isInformational: true,
    thingsToBring: "This is an informational guide only"
  }];
