import { season1WorldKitchenTrials } from "@/data/season-1-world-kitchen-trials";

function getCurrentWeek() {
  const now = new Date();
  const week = season1WorldKitchenTrials.weeks.find((w) => {
    const start = new Date(w.startsAt);
    const end = new Date(w.endsAt);
    return now >= start && now <= end;
  });
  return week ?? season1WorldKitchenTrials.weeks[0];
}

const s1 = season1WorldKitchenTrials.season;
const activeWeek = getCurrentWeek();

export const mockSeason = {
  id: "season-1",
  name: `Season 1 — ${s1.name}`,
  tagline: "15 weeks. 45 dishes. One global table.",
  currentWeek: activeWeek.weekNumber,
  totalWeeks: s1.scoringWeights ? 15 : 15,
  weekTitle: activeWeek.title,
  weekTheme: activeWeek.theme,
  deadlineISO: activeWeek.endsAt,
  totalChefs: 2847,
  totalSubmissions: 6291,
  countriesRepresented: 64,
};

export const mockChallenges = [
  {
    id: "ch-easy",
    difficulty: "easy" as const,
    title: activeWeek.easy.title,
    brief: activeWeek.easy.brief,
    points: 20,
    submissionCount: 1842,
  },
  {
    id: "ch-medium",
    difficulty: "medium" as const,
    title: activeWeek.medium.title,
    brief: activeWeek.medium.brief,
    points: 30,
    submissionCount: 1356,
  },
  {
    id: "ch-hard",
    difficulty: "hard" as const,
    title: activeWeek.hard.title,
    brief: activeWeek.hard.brief,
    points: 50,
    submissionCount: 893,
  },
];

export const mockConstraint = activeWeek.constraintText;
export const mockWhyItFeelsHard = activeWeek.whyItFeelsHard;
export { season1WorldKitchenTrials };

export interface MockSubmission {
  id: string;
  title: string;
  chef: string;
  handle: string;
  country: string;
  region: string;
  difficulty: "easy" | "medium" | "hard";
  challengeTag: string;
  aiScore: number;
  communityScore: number;
  rank: number;
  previousRank: number;
  imageUrl: string;
  createdAt: string;
  concept?: string;
  ingredients?: string[];
  substitutions?: string;
  intended?: string;
  changed?: string;
  platingDescription?: string;
}

export const mockSubmissions: MockSubmission[] = [
  {
    id: "sub-1",
    title: "Charred Octopus with Smoked Paprika Aioli",
    chef: "Maria Santos",
    handle: "mariasantos",
    country: "Portugal",
    region: "Europe",
    difficulty: "hard",
    challengeTag: "Fire & Preservation",
    aiScore: 87,
    communityScore: 91,
    rank: 3,
    previousRank: 7,
    imageUrl: "/placeholder-dish.jpg",
    createdAt: "2h ago",
    concept: "A celebration of Portuguese coastal tradition through smoke and char, transforming fresh octopus into a deeply flavored centerpiece with regional paprika aioli.",
    ingredients: ["Fresh octopus", "Smoked paprika", "Garlic confit", "Olive oil", "Lemon", "Sea salt", "Microgreens", "Charred potato"],
    substitutions: "Used local smoked paprika instead of pimentón de la Vera",
    intended: "Wanted to achieve deep char marks while maintaining tender texture, with aioli acting as a smoky bridge.",
    changed: "Originally planned to smoke the octopus whole but switched to tentacle-only for better char coverage.",
    platingDescription: "Tentacles fanned across a dark slate with aioli swoosh and charred potato chips.",
  },
  {
    id: "sub-2",
    title: "Smoke-Kissed Duck Breast with Yuzu Glaze",
    chef: "Kenji Yamamoto",
    handle: "kenjicooks",
    country: "Japan",
    region: "Asia",
    difficulty: "hard",
    challengeTag: "Fire & Preservation",
    aiScore: 92,
    communityScore: 88,
    rank: 1,
    previousRank: 2,
    imageUrl: "/placeholder-dish.jpg",
    createdAt: "4h ago",
    concept: "East meets fire — applewood-smoked duck breast with a bright yuzu citrus glaze, balancing richness with acid.",
    ingredients: ["Duck breast", "Applewood chips", "Yuzu juice", "Mirin", "Soy sauce", "Ginger", "Scallions", "Sesame"],
    substitutions: "None — all ingredients locally sourced",
    intended: "Perfect medium-rare with crispy skin and a lacquered glaze that catches the light.",
    changed: "Reduced glaze longer than planned for a thicker, more dramatic coating.",
    platingDescription: "Sliced duck on matte black plate with glaze pool and scattered microgreens.",
  },
  {
    id: "sub-3",
    title: "Fermented Chili Prawn Tacos",
    chef: "Elena Rodriguez",
    handle: "elenaeats",
    country: "Mexico",
    region: "Americas",
    difficulty: "medium",
    challengeTag: "Fermented Composition",
    aiScore: 79,
    communityScore: 85,
    rank: 12,
    previousRank: 18,
    imageUrl: "/placeholder-dish.jpg",
    createdAt: "5h ago",
    concept: "Bringing fermented chili paste into a street-food format — bold, accessible, and layered with funk.",
    ingredients: ["Tiger prawns", "Fermented chili paste", "Corn tortillas", "Pickled red onion", "Cilantro", "Lime", "Crema"],
    substitutions: "Homemade fermented chili instead of commercial gochujang",
    intended: "Balance between heat, ferment funk, and fresh brightness in every bite.",
    changed: "Added pickled onion at the last minute for extra acid contrast.",
    platingDescription: "Three tacos on rustic clay plate with lime wedges and scattered cilantro.",
  },
  {
    id: "sub-4",
    title: "Campfire-Roasted Beetroot Salad",
    chef: "Thomas Müller",
    handle: "thomascooks",
    country: "Germany",
    region: "Europe",
    difficulty: "easy",
    challengeTag: "Charred Element",
    aiScore: 74,
    communityScore: 82,
    rank: 24,
    previousRank: 30,
    imageUrl: "/placeholder-dish.jpg",
    createdAt: "6h ago",
    concept: "Simple campfire-style charred beetroot with goat cheese and toasted walnuts — rustic elegance.",
    ingredients: ["Beetroot", "Goat cheese", "Walnuts", "Arugula", "Honey", "Balsamic reduction", "Olive oil"],
    substitutions: "None",
    intended: "Deep caramelization on the beetroot while keeping the interior tender and sweet.",
    changed: "Nothing changed — executed as planned.",
    platingDescription: "Beetroot wedges arranged in a circle on white plate with cheese crumbles and walnut dust.",
  },
  {
    id: "sub-5",
    title: "Miso-Cured Salmon with Torched Scallions",
    chef: "Sarah Kim",
    handle: "sarahkimchef",
    country: "South Korea",
    region: "Asia",
    difficulty: "hard",
    challengeTag: "Fire & Preservation",
    aiScore: 90,
    communityScore: 86,
    rank: 2,
    previousRank: 1,
    imageUrl: "/placeholder-dish.jpg",
    createdAt: "7h ago",
    concept: "48-hour miso cure meets live-fire torched scallions — preservation and fire in one plate.",
    ingredients: ["Salmon fillet", "White miso paste", "Mirin", "Sake", "Scallions", "Shiso leaves", "Pickled ginger", "Rice"],
    substitutions: "White miso instead of red for subtler flavor",
    intended: "Silky, deeply umami salmon with charred, smoky scallion contrast.",
    changed: "Extended cure from 24 to 48 hours for deeper penetration.",
    platingDescription: "Salmon portions over rice with torched scallions draped artfully and shiso garnish.",
  },
  {
    id: "sub-6",
    title: "Smoked Cauliflower Steak with Kimchi Butter",
    chef: "Aisha Okafor",
    handle: "aishaplates",
    country: "Nigeria",
    region: "Africa",
    difficulty: "medium",
    challengeTag: "Fermented Composition",
    aiScore: 81,
    communityScore: 84,
    rank: 9,
    previousRank: 14,
    imageUrl: "/placeholder-dish.jpg",
    createdAt: "8h ago",
    concept: "Plant-forward approach combining West African smoking technique with Korean fermented flavors.",
    ingredients: ["Cauliflower", "Kimchi", "Butter", "Garlic", "Smoked suya spice", "Lemon", "Parsley"],
    substitutions: "Suya spice blend as the smoking element instead of liquid smoke",
    intended: "Thick cauliflower steak with deep color and complex fermented butter sauce.",
    changed: "Increased kimchi ratio in butter for more pronounced funk.",
    platingDescription: "Golden cauliflower steak centered on dark plate with kimchi butter pool and herb scatter.",
  },
  {
    id: "sub-7",
    title: "Birchwood-Smoked Trout with Dill Cream",
    chef: "Lars Eriksson",
    handle: "larscooks",
    country: "Sweden",
    region: "Europe",
    difficulty: "easy",
    challengeTag: "Charred Element",
    aiScore: 76,
    communityScore: 80,
    rank: 19,
    previousRank: 22,
    imageUrl: "/placeholder-dish.jpg",
    createdAt: "9h ago",
  },
  {
    id: "sub-8",
    title: "Tandoori Lamb Chops with Pickled Raita",
    chef: "Priya Sharma",
    handle: "priyacooks",
    country: "India",
    region: "Asia",
    difficulty: "hard",
    challengeTag: "Fire & Preservation",
    aiScore: 88,
    communityScore: 83,
    rank: 5,
    previousRank: 6,
    imageUrl: "/placeholder-dish.jpg",
    createdAt: "10h ago",
  },
  {
    id: "sub-9",
    title: "Koji-Aged Beef Tartare with Charred Shallot",
    chef: "Jean-Pierre Dubois",
    handle: "jpdubois",
    country: "France",
    region: "Europe",
    difficulty: "hard",
    challengeTag: "Fire & Preservation",
    aiScore: 85,
    communityScore: 87,
    rank: 4,
    previousRank: 3,
    imageUrl: "/placeholder-dish.jpg",
    createdAt: "11h ago",
  },
  {
    id: "sub-10",
    title: "Charred Corn Esquites with Fermented Crema",
    chef: "Carlos Mendez",
    handle: "carloschef",
    country: "Argentina",
    region: "Americas",
    difficulty: "medium",
    challengeTag: "Fermented Composition",
    aiScore: 77,
    communityScore: 81,
    rank: 15,
    previousRank: 12,
    imageUrl: "/placeholder-dish.jpg",
    createdAt: "12h ago",
  },
  {
    id: "sub-11",
    title: "Smoked Eggplant Baba Ganoush Reimagined",
    chef: "Fatima Al-Hassan",
    handle: "fatimacooks",
    country: "UAE",
    region: "Middle East",
    difficulty: "easy",
    challengeTag: "Charred Element",
    aiScore: 72,
    communityScore: 78,
    rank: 28,
    previousRank: 35,
    imageUrl: "/placeholder-dish.jpg",
    createdAt: "13h ago",
  },
  {
    id: "sub-12",
    title: "Grilled Peach and Burrata with Aged Balsamic",
    chef: "Luca Bianchi",
    handle: "lucaplates",
    country: "Italy",
    region: "Europe",
    difficulty: "easy",
    challengeTag: "Charred Element",
    aiScore: 73,
    communityScore: 79,
    rank: 26,
    previousRank: 29,
    imageUrl: "/placeholder-dish.jpg",
    createdAt: "14h ago",
  },
];

export const mockLeaderboard = [
  { rank: 1, chef: "Kenji Yamamoto", handle: "kenjicooks", country: "Japan", region: "Asia", score: 456, previousRank: 2, badge: "top-10" as const },
  { rank: 2, chef: "Sarah Kim", handle: "sarahkimchef", country: "South Korea", region: "Asia", score: 448, previousRank: 1, badge: "top-10" as const },
  { rank: 3, chef: "Maria Santos", handle: "mariasantos", country: "Portugal", region: "Europe", score: 439, previousRank: 7, badge: "top-10" as const },
  { rank: 4, chef: "Jean-Pierre Dubois", handle: "jpdubois", country: "France", region: "Europe", score: 431, previousRank: 3, badge: "top-10" as const },
  { rank: 5, chef: "Priya Sharma", handle: "priyacooks", country: "India", region: "Asia", score: 425, previousRank: 6, badge: "top-10" as const },
  { rank: 6, chef: "Carlos Mendez", handle: "carloschef", country: "Argentina", region: "Americas", score: 418, previousRank: 4, badge: null },
  { rank: 7, chef: "Fatima Al-Hassan", handle: "fatimacooks", country: "UAE", region: "Middle East", score: 412, previousRank: 9, badge: null },
  { rank: 8, chef: "Luca Bianchi", handle: "lucaplates", country: "Italy", region: "Europe", score: 405, previousRank: 5, badge: null },
  { rank: 9, chef: "Aisha Okafor", handle: "aishaplates", country: "Nigeria", region: "Africa", score: 398, previousRank: 14, badge: "rising" as const },
  { rank: 10, chef: "Elena Rodriguez", handle: "elenaeats", country: "Mexico", region: "Americas", score: 391, previousRank: 18, badge: "rising" as const },
  { rank: 11, chef: "Thomas Müller", handle: "thomascooks", country: "Germany", region: "Europe", score: 384, previousRank: 10, badge: null },
  { rank: 12, chef: "Lars Eriksson", handle: "larscooks", country: "Sweden", region: "Europe", score: 377, previousRank: 15, badge: null },
  { rank: 13, chef: "Min-Jun Park", handle: "minjuncooks", country: "South Korea", region: "Asia", score: 370, previousRank: 11, badge: null },
  { rank: 14, chef: "Sofia Andersson", handle: "sofiacooks", country: "Sweden", region: "Europe", score: 363, previousRank: 16, badge: null },
  { rank: 15, chef: "Ravi Patel", handle: "ravicooks", country: "India", region: "Asia", score: 356, previousRank: 13, badge: null },
];

export const mockSpotlightChefs = [
  { handle: "kenjicooks", name: "Kenji Yamamoto", country: "Japan", rank: 1, weeklyGain: 1, tag: "Top Chef" as const, imageUrl: "/placeholder-avatar.jpg" },
  { handle: "aishaplates", name: "Aisha Okafor", country: "Nigeria", rank: 9, weeklyGain: 5, tag: "Rising Star" as const, imageUrl: "/placeholder-avatar.jpg" },
  { handle: "elenaeats", name: "Elena Rodriguez", country: "Mexico", rank: 10, weeklyGain: 8, tag: "Biggest Mover" as const, imageUrl: "/placeholder-avatar.jpg" },
  { handle: "mariasantos", name: "Maria Santos", country: "Portugal", rank: 3, weeklyGain: 4, tag: "Comeback" as const, imageUrl: "/placeholder-avatar.jpg" },
];

export const mockSponsorMessages = [
  "Wüsthof — Precision since 1814",
  "Le Creuset — From our kitchen to yours",
  "Microplane — The original zester",
  "Vitamix — Professional-grade blending",
  "KitchenAid — For the way it's made",
  "All-Clad — Bonded for performance",
  "Breville — Food for thought",
  "OXO — Tools you hold on to",
];

export function getSubmissionById(id: string): MockSubmission | undefined {
  return mockSubmissions.find((s) => s.id === id);
}

export function getSubmissionsByDifficulty(difficulty: string): MockSubmission[] {
  return mockSubmissions.filter((s) => s.difficulty === difficulty);
}

export function getSubmissionsByRegion(region: string): MockSubmission[] {
  return mockSubmissions.filter((s) => s.region === region);
}

export function getLeaderboardByRegion(region: string) {
  return mockLeaderboard.filter((e) => e.region === region);
}

export function getLeaderboardByCountry(country: string) {
  return mockLeaderboard.filter((e) => e.country === country);
}

export function getTopMovers() {
  return [...mockLeaderboard]
    .map((e) => ({ ...e, movement: e.previousRank - e.rank }))
    .filter((e) => e.movement > 0)
    .sort((a, b) => b.movement - a.movement)
    .slice(0, 5);
}

export const uniqueCountries = [...new Set(mockLeaderboard.map((e) => e.country))];
export const uniqueRegions = [...new Set(mockLeaderboard.map((e) => e.region))];
