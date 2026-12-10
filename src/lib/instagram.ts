const INSTAGRAM_HANDLE = process.env.NEXT_PUBLIC_INSTAGRAM || 'mergeecofriendlypvtltd';

export function getInstagramProfileUrl(): string {
  return `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;
}

export function getYouTubeUrl(): string {
  return 'https://www.youtube.com/@MergeEcoFriendlyPvtLtd';
}
