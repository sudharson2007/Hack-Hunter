export interface Link {
  id: string;
  longUrl: string;
  shortUrl: string;
  clicks: number;
  createdAt: string;
  expiresAt: string | null;
}

export type View = 'dashboard' | 'shorten';

export interface User {
  email: string;
}
