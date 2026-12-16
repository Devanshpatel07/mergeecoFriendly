const INSTAGRAM_HANDLE = process.env.NEXT_PUBLIC_INSTAGRAM || 'mergeecofriendlypvt';
const DEFAULT_INSTAGRAM_PROFILE_URL =
  'https://www.instagram.com/mergeecofriendlypvt?utm_source=qr&bqrl=MWFxbTgya3lpbm15Yw==';

export function getInstagramProfileUrl(): string {
  return process.env.NEXT_PUBLIC_INSTAGRAM
    ? `https://www.instagram.com/${INSTAGRAM_HANDLE}/`
    : DEFAULT_INSTAGRAM_PROFILE_URL;
}

export function getInstagramCanonicalUrl(): string {
  return `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;
}

export function getYouTubeUrl(): string {
  return 'https://www.youtube.com/@MergeEcoFriendlyPvtLtd';
}
