export interface User {
  id: string;
  email: string;
}

export interface Profile {
  id: string;
  userId: string;
  displayName: string;
  handle: string;
  avatarUrl: string | null;
  instagramHandle: string | null;
  country: string | null;
  region: string | null;
  isVerified: boolean;
}

export interface ExternalHandle {
  id: string;
  profileId: string;
  platform: string;
  handle: string;
}
