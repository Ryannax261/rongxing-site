import { useParams } from 'react-router-dom';
import { translations } from './translations.js';

export const LANGS = ['fr', 'mg'];

// Renvoie la langue active (issue de l'URL) et ses traductions.
export function useT() {
  const { lang } = useParams();
  const current = LANGS.includes(lang) ? lang : 'fr';
  return { lang: current, t: translations[current] };
}
