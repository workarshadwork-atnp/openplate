interface MockChefProfile {
  id: string;
  email: string;
  displayName: string;
  handle: string;
  country: string;
  region: string;
  bio: string;
  instagramHandle: string;
  avatarUrl: string | null;
  isVerified: boolean;
  createdAt: string;
  submissions: string[];
  seasonScore: number;
  globalRank: number;
  previousRank: number;
  weeklyStreak: number;
  consistencyRate: number;
}

export const mockChefProfiles: Record<string, MockChefProfile> = {
  kenjicooks: {
    id: "user-1",
    email: "kenji@openplate.io",
    displayName: "Kenji Yamamoto",
    handle: "kenjicooks",
    country: "Japan",
    region: "Asia",
    bio: "Tokyo-trained chef exploring fire and preservation. Season 1 competitor pushing boundaries with Japanese-Western fusion techniques.",
    instagramHandle: "kenjicooks",
    avatarUrl: null,
    isVerified: true,
    createdAt: "2025-12-01T00:00:00Z",
    submissions: ["sub-2"],
    seasonScore: 456,
    globalRank: 1,
    previousRank: 2,
    weeklyStreak: 7,
    consistencyRate: 100,
  },
  sarahkimchef: {
    id: "user-2",
    email: "sarah@openplate.io",
    displayName: "Sarah Kim",
    handle: "sarahkimchef",
    country: "South Korea",
    region: "Asia",
    bio: "Miso, ferment, fire. Korean-rooted chef blending tradition with modern plating.",
    instagramHandle: "sarahkimchef",
    avatarUrl: null,
    isVerified: true,
    createdAt: "2025-12-01T00:00:00Z",
    submissions: ["sub-5"],
    seasonScore: 448,
    globalRank: 2,
    previousRank: 1,
    weeklyStreak: 7,
    consistencyRate: 100,
  },
  mariasantos: {
    id: "user-3",
    email: "maria@openplate.io",
    displayName: "Maria Santos",
    handle: "mariasantos",
    country: "Portugal",
    region: "Europe",
    bio: "Coastal Portuguese cuisine meets competition fire. Octopus is my canvas.",
    instagramHandle: "mariasantos.chef",
    avatarUrl: null,
    isVerified: false,
    createdAt: "2025-12-05T00:00:00Z",
    submissions: ["sub-1"],
    seasonScore: 439,
    globalRank: 3,
    previousRank: 7,
    weeklyStreak: 5,
    consistencyRate: 85,
  },
  elenaeats: {
    id: "user-4",
    email: "elena@openplate.io",
    displayName: "Elena Rodriguez",
    handle: "elenaeats",
    country: "Mexico",
    region: "Americas",
    bio: "Street food meets fine dining. Fermented chili is life.",
    instagramHandle: "elenaeats",
    avatarUrl: null,
    isVerified: false,
    createdAt: "2025-12-10T00:00:00Z",
    submissions: ["sub-3"],
    seasonScore: 391,
    globalRank: 10,
    previousRank: 18,
    weeklyStreak: 4,
    consistencyRate: 72,
  },
  aishaplates: {
    id: "user-5",
    email: "aisha@openplate.io",
    displayName: "Aisha Okafor",
    handle: "aishaplates",
    country: "Nigeria",
    region: "Africa",
    bio: "West African smoke meets global fermentation. Plant-forward, flavor-first.",
    instagramHandle: "aishaplates",
    avatarUrl: null,
    isVerified: false,
    createdAt: "2025-12-15T00:00:00Z",
    submissions: ["sub-6"],
    seasonScore: 398,
    globalRank: 9,
    previousRank: 14,
    weeklyStreak: 6,
    consistencyRate: 90,
  },
  thomascooks: {
    id: "user-6",
    email: "thomas@openplate.io",
    displayName: "Thomas Müller",
    handle: "thomascooks",
    country: "Germany",
    region: "Europe",
    bio: "Campfire simplicity. German precision meets rustic charm.",
    instagramHandle: "",
    avatarUrl: null,
    isVerified: false,
    createdAt: "2025-12-20T00:00:00Z",
    submissions: ["sub-4"],
    seasonScore: 384,
    globalRank: 11,
    previousRank: 10,
    weeklyStreak: 3,
    consistencyRate: 65,
  },
  demochef: {
    id: "user-demo-1",
    email: "chef@openplate.io",
    displayName: "Demo Chef",
    handle: "demochef",
    country: "United States",
    region: "Americas",
    bio: "Passionate about fire techniques and fermentation. Competing in Season 1.",
    instagramHandle: "",
    avatarUrl: null,
    isVerified: false,
    createdAt: new Date().toISOString(),
    submissions: [],
    seasonScore: 156,
    globalRank: 42,
    previousRank: 48,
    weeklyStreak: 2,
    consistencyRate: 55,
  },
};

export function getChefProfile(handle: string) {
  return mockChefProfiles[handle] ?? null;
}
