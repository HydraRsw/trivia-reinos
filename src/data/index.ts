import type { Realm } from '../game/types';
import { anime } from './anime';
import { cine } from './cine';
import { clasico } from './clasico';
import { marvel } from './marvel';
import { musica } from './musica';
import { musicales } from './musicales';
import { videojuegos } from './videojuegos';

const themed = [musicales, marvel, anime, videojuegos, cine, musica];

/** Cada sector de la ruleta es un reino temático completo. */
const multiverso: Realm = {
  id: 'multiverso',
  name: 'Multiverso',
  icon: '🌀',
  tagline: 'Todos los reinos en una ruleta',
  color: '#3b3f54',
  categories: themed.map((r) => ({ name: r.name, icon: r.icon, questions: r.categories.flatMap((c) => c.questions) })),
};

/** Para añadir un reino: crea su archivo con seis categorías y súmalo aquí. */
export const REALMS: Realm[] = [clasico, ...themed, multiverso];

export const findRealm = (id: string): Realm | undefined => REALMS.find((r) => r.id === id);
