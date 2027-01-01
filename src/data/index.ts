import type { Category, Question, Realm } from '../game/types';
import { parseRealm } from './parse';

const files = import.meta.glob<string>('./reinos/*.txt', { query: '?raw', import: 'default', eager: true });

/** Todos los reinos escritos. Para añadir uno basta con crear su archivo. */
export const WRITTEN: Realm[] = Object.entries(files).map(([path, text]) =>
  parseRealm(path.replace(/^.*\/|\.txt$/g, ''), text));

const get = (id: string) => WRITTEN.find((r) => r.id === id)!;
const questionsOf = (realms: Realm[]): Question[] => [
  ...new Map(realms.flatMap((r) => r.categories.flatMap((c) => c.questions)).map((q) => [q.id, q])).values(),
];

/** Las seis secciones temáticas; también son los sectores del Multiverso. */
const SECTIONS: [string, string][] = [
  ['Anime y manga', '🍥'], ['Cómics', '💬'], ['Cine y series', '🍿'],
  ['Videojuegos', '🎮'], ['Música y teatro', '🎧'], ['Conocimiento', '🧠'],
];

// El Clásico suma a sus preguntas las de los reinos de conocimiento general.
const clasico: Realm = (() => {
  const base = get('clasico');
  const extra = [['ciencia'], ['historia', 'mitologia'], ['geografia'], [], ['deportes'], ['cine', 'series', 'disney']];
  const categories = base.categories.map((c, i): Category => {
    const own = new Set(c.questions.map((q) => q.id));
    return { ...c, questions: [...c.questions, ...questionsOf(extra[i].map(get)).filter((q) => !own.has(q.id))] };
  });
  return { ...base, categories };
})();

const multiverso: Realm = {
  id: 'multiverso', name: 'Multiverso', icon: '🌀', tagline: 'Absolutamente todos los temas', color: '#3b3f54', group: 'General',
  categories: SECTIONS.map(([name, icon]) => ({ name, icon, questions: questionsOf(WRITTEN.filter((r) => r.group === name)) })),
};

export const REALMS: Realm[] = [clasico, multiverso, ...WRITTEN.filter((r) => r.id !== 'clasico')];
export const findRealm = (id: string): Realm | undefined => REALMS.find((r) => r.id === id);

const FEATURED = ['clasico', 'multiverso', 'anime', 'marvel', 'cine', 'videojuegos', 'musica', 'musicales'];
export const TABS: { name: string; realms: Realm[] }[] = [
  { name: 'Destacados', realms: FEATURED.map((id) => findRealm(id)!) },
  ...SECTIONS.map(([name]) => ({ name, realms: REALMS.filter((r) => r.group === name) })),
];

export const QUESTION_COUNT = questionsOf(WRITTEN).length;

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
/** Busca por nombre, descripción, sección o categoría, sin importar tildes. */
export function searchRealms(text: string): Realm[] {
  const words = plain(text).split(/\s+/).filter(Boolean);
  return REALMS.filter((r) => {
    const all = plain([r.name, r.tagline, r.group, ...r.categories.map((c) => c.name)].join(' '));
    return words.every((w) => all.includes(w));
  });
}
