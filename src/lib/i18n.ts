import en from '@/messages/en.json';
import hi from '@/messages/hi.json';

export type Locale = 'en' | 'hi';
export type Dictionary = typeof en;

export const locales: Locale[] = ['en', 'hi'];

const dictionaries: Record<Locale, Dictionary> = {
  en,
  hi,
};

export function getDictionary(locale: string): Dictionary {
  return locale === 'hi' ? dictionaries.hi : dictionaries.en;
}
