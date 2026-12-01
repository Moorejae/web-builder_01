export type IslandCategory = 'diving' | 'rainforest' | 'sailing' | 'sanctuary';

export type HighlightIconId =
  | 'waves'
  | 'compass'
  | 'anchor'
  | 'trees'
  | 'utensils'
  | 'plane'
  | 'sun'
  | 'fish'
  | 'bed'
  | 'camera'
  | 'sailboat'
  | 'footprints';

export interface IslandHighlight {
  id: string;
  label: string;
  icon: HighlightIconId;
}

export interface IslandExperience {
  id: string;
  title: string;
  duration: string;
  pricePerGuest: number;
}

export interface Island {
  id: string;
  name: string;
  state: string;
  region: string;
  coordinates: string;
  tagline: string;
  shortDescription: string;
  overview: string[];
  image: string;
  imageAlt: string;
  rating: number;
  reviewCount: number;
  bestSeason: string;
  accessSummary: string;
  baseNightlyRate: number;
  conservationFeePerDay: number;
  categories: IslandCategory[];
  highlights: IslandHighlight[];
  experiences: IslandExperience[];
}

export const HERO_SHORELINE_IMAGE =
  '/src/assets/images/hero_brazil_shoreline_1796094090101.jpg';

export const ISLANDS: Island[] = [
  {
    id: 'fernando-de-noronha',
    name: 'Fernando de Noronha',
    state: 'Pernambuco',
    region: 'South Atlantic Archipelago',
    coordinates: '3.8549° S, 32.4233° W',
    tagline: 'Volcanic spires, spinner dolphins, and emerald reef coves.',
    shortDescription:
      'A protected UNESCO volcanic archipelago where emerald waters shelter sea turtles, coral reefs, and the dramatic twin peaks of Morro Dois Irmãos.',
    overview: [
      'A rare volcanic marine sanctuary 350 kilometers off Brazil’s northeastern coast, Fernando de Noronha pairs crystal 50-meter underwater visibility with untouched golden coves like Baía do Sancho.',
      'Strict daily visitor limits preserve quiet cliffside trails, resident spinner dolphins at Baía dos Golfinhos, and warm sunset overlooks above the Atlantic horizon.'
    ],
    image: '/src/assets/images/island_noronha_1796094090856.jpg',
    imageAlt:
      'Twin volcanic sea stacks of Morro Dois Irmãos rising from turquoise water beside Baía do Sancho beach in Fernando de Noronha, Brazil',
    rating: 4.9,
    reviewCount: 418,
    bestSeason: 'Aug – Nov (Calm Seas)',
    accessSummary: '1h 15m flight from Recife',
    baseNightlyRate: 420,
    conservationFeePerDay: 19,
    categories: ['diving', 'sanctuary'],
    highlights: [
      { id: 'marine-park', label: 'UNESCO Reefs', icon: 'fish' },
      { id: 'eco-pousadas', label: 'Eco-Pousadas', icon: 'bed' },
      { id: 'catamaran', label: 'Dolphin Sails', icon: 'sailboat' },
      { id: 'cliff-trails', label: 'Coastal Trails', icon: 'compass' },
      { id: 'seafood', label: 'Island Kitchen', icon: 'utensils' },
      { id: 'flights', label: 'Direct Flights', icon: 'plane' }
    ],
    experiences: [
      {
        id: 'noronha-snorkel',
        title: 'Baía do Sancho Reef Snorkeling',
        duration: '3.5 hrs',
        pricePerGuest: 95
      },
      {
        id: 'noronha-sunset',
        title: 'Private Sunset Catamaran & Plana-Sub',
        duration: '4 hrs',
        pricePerGuest: 140
      },
      {
        id: 'noronha-trail',
        title: 'Guided Atalaia Natural Pool Walk',
        duration: '2.5 hrs',
        pricePerGuest: 65
      }
    ]
  },
  {
    id: 'ilha-grande',
    name: 'Ilha Grande',
    state: 'Rio de Janeiro',
    region: 'Costa Verde',
    coordinates: '23.1536° S, 44.2314° W',
    tagline: 'Car-free rainforest peaks meeting glassy turquoise lagoons.',
    shortDescription:
      'An emerald car-free island off the Costa Verde where wooden piers stretch over translucent bays and Atlantic jungle trails lead to Lopes Mendes.',
    overview: [
      'Free of cars and paved highways, Ilha Grande welcomes travelers by wooden schooner into Vila do Abraão, framed by steep emerald Mata Atlântica peaks and over a hundred quiet beaches.',
      'Spend mornings swimming through the glowing shoals of Lagoa Azul, walking beneath toucans and howler monkeys, and lingering on timber piers as the bay settles at dusk.'
    ],
    image: '/src/assets/images/island_ilha_grande_1796094092702.jpg',
    imageAlt:
      'Rustic wooden pier leading to a thatched pavilion over clear turquoise water framed by emerald rainforest mountains on Ilha Grande, Brazil',
    rating: 4.8,
    reviewCount: 362,
    bestSeason: 'Apr – Oct (Dry & Clear)',
    accessSummary: '35m speedboat from Angra dos Reis',
    baseNightlyRate: 265,
    conservationFeePerDay: 0,
    categories: ['rainforest', 'sailing', 'diving'],
    highlights: [
      { id: 'car-free', label: 'Car-Free Island', icon: 'footprints' },
      { id: 'lagoa-azul', label: 'Lagoa Azul', icon: 'waves' },
      { id: 'rainforest', label: 'Atlantic Forest', icon: 'trees' },
      { id: 'schooner', label: 'Bay Speedboats', icon: 'anchor' },
      { id: 'waterfront', label: 'Bayfront Villas', icon: 'bed' },
      { id: 'caiçara', label: 'Caiçara Dining', icon: 'utensils' }
    ],
    experiences: [
      {
        id: 'grande-lagoon',
        title: 'Full-Island Speedboat & Lagoa Azul Loop',
        duration: '6 hrs',
        pricePerGuest: 85
      },
      {
        id: 'grande-lopes',
        title: 'Lopes Mendes Rainforest Trail & Surf',
        duration: '4 hrs',
        pricePerGuest: 55
      },
      {
        id: 'grande-kayak',
        title: 'Sunrise Sea Kayak Through Mangroves',
        duration: '2.5 hrs',
        pricePerGuest: 60
      }
    ]
  },
  {
    id: 'ilhabela',
    name: 'Ilhabela',
    state: 'São Paulo',
    region: 'Litoral Norte Archipelago',
    coordinates: '23.7785° S, 45.3581° W',
    tagline: 'Brazil’s sailing capital crowned by 130 rainforest waterfalls.',
    shortDescription:
      'Sheltered azure anchorages, dramatic Serra do Mar peaks, and hidden ocean coves accessible only by sailboat or misty coastal forest tracks.',
    overview: [
      'Known across South America as the Capital da Vela, Ilhabela rises sharply out of the Atlantic with over eighty percent of its mountainous interior protected inside an emerald state park.',
      'Gentle channel trade winds carry yachts past historic colonial waterfronts toward wild eastern shores like Baía de Castelhanos and Bonete’s secluded surf break.'
    ],
    image: '/src/assets/images/island_ilhabela_1796094092994.jpg',
    imageAlt:
      'Two white sailboats anchored in a crystal turquoise cove beneath lush green Serra do Mar mountain peaks in Ilhabela, Brazil',
    rating: 4.8,
    reviewCount: 294,
    bestSeason: 'May – Sep (Trade Winds)',
    accessSummary: '20m ferry from São Sebastião',
    baseNightlyRate: 310,
    conservationFeePerDay: 0,
    categories: ['sailing', 'rainforest'],
    highlights: [
      { id: 'sailing', label: 'Yacht Harbors', icon: 'sailboat' },
      { id: 'waterfalls', label: '130+ Waterfalls', icon: 'trees' },
      { id: 'coves', label: 'Hidden Coves', icon: 'waves' },
      { id: 'bistros', label: 'Coastal Bistros', icon: 'utensils' },
      { id: 'overlooks', label: 'Peak Viewpoints', icon: 'camera' },
      { id: 'boutique', label: 'Hillside Suites', icon: 'bed' }
    ],
    experiences: [
      {
        id: 'ilhabela-sail',
        title: 'Skippered Channel Sail & Cove Swim',
        duration: '5 hrs',
        pricePerGuest: 120
      },
      {
        id: 'ilhabela-castelhanos',
        title: '4×4 Rainforest Crossing to Castelhanos',
        duration: '6 hrs',
        pricePerGuest: 90
      },
      {
        id: 'ilhabela-falls',
        title: 'Cachoeira do Gato Waterfall Hike',
        duration: '3 hrs',
        pricePerGuest: 50
      }
    ]
  },
  {
    id: 'ilha-do-mel',
    name: 'Ilha do Mel',
    state: 'Paraná',
    region: 'Paranaguá Bay',
    coordinates: '25.5419° S, 48.3164° W',
    tagline: 'Footpath-only sandbars, wooden boardwalks, and lighthouse views.',
    shortDescription:
      'A serene car-free barrier island where sandy footpaths wind beneath native restinga trees between the Farol das Conchas lighthouse and calm turquoise bays.',
    overview: [
      'Ninety-five percent protected ecological reserve, Ilha do Mel slows time to the pace of bare feet on warm sand paths, wooden beach boardwalks, and salt-kissed ocean breezes.',
      'Climb the hilltop steps to the nineteenth-century Farol das Conchas lighthouse at golden hour, then watch bioluminescent surf glow along Encantadas Bay after nightfall.'
    ],
    image: '/src/assets/images/island_ilha_do_mel_1796094093788.jpg',
    imageAlt:
      'Curving white sand beach, wooden coastal boardwalk, and white hilltop Farol das Conchas lighthouse overlooking turquoise water on Ilha do Mel, Brazil',
    rating: 4.7,
    reviewCount: 215,
    bestSeason: 'Sep – Apr (Warm Breezes)',
    accessSummary: '30m boat from Pontal do Sul',
    baseNightlyRate: 195,
    conservationFeePerDay: 0,
    categories: ['sanctuary', 'rainforest'],
    highlights: [
      { id: 'footpaths', label: 'Sand Footpaths', icon: 'footprints' },
      { id: 'lighthouse', label: 'Historic Lighthouse', icon: 'sun' },
      { id: 'reserve', label: '95% Eco-Reserve', icon: 'trees' },
      { id: 'boardwalks', label: 'Quiet Sandbars', icon: 'waves' },
      { id: 'guesthouses', label: 'Beach Bungalows', icon: 'bed' },
      { id: 'boats', label: 'Bay Crossing', icon: 'anchor' }
    ],
    experiences: [
      {
        id: 'mel-lighthouse',
        title: 'Golden Hour Lighthouse & Fort Walk',
        duration: '3 hrs',
        pricePerGuest: 45
      },
      {
        id: 'mel-grotto',
        title: 'Gruta das Encantadas Coastal Boat Tour',
        duration: '3.5 hrs',
        pricePerGuest: 70
      },
      {
        id: 'mel-dolphin',
        title: 'Paranaguá Bay Dolphin Watch Sail',
        duration: '2.5 hrs',
        pricePerGuest: 65
      }
    ]
  }
];

export const STAY_TIERS = [
  {
    id: 'pousada',
    name: 'Boutique Pousada',
    description: 'Intimate coastal suite with fresh tropical breakfast',
    multiplier: 1.0
  },
  {
    id: 'eco-villa',
    name: 'Oceanfront Eco-Villa',
    description: 'Private timber deck, plunge pool, and bay horizon views',
    multiplier: 1.45
  },
  {
    id: 'charter',
    name: 'Villa & Private Yacht',
    description: 'Oceanfront villa paired with a dedicated coastal skipper',
    multiplier: 2.1
  }
] as const;

export type StayTierId = (typeof STAY_TIERS)[number]['id'];
