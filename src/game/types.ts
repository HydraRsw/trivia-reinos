export interface Question {
  id: string;
  text: string;
  /** La primera opción es la correcta; el motor las baraja al preguntar. */
  options: string[];
}

export interface Category {
  name: string;
  icon: string;
  questions: Question[];
}

export interface Realm {
  id: string;
  name: string;
  icon: string;
  tagline: string;
  /** Sección del selector. */
  group: string;
  /** Color de fondo del reino; siempre lleva texto blanco encima. */
  color: string;
  /** Siempre seis: son los sectores de la ruleta y las coronas. */
  categories: Category[];
}

export type Mode = 'coronas' | 'relampago';

export interface Settings {
  realm: string;
  mode: Mode;
  /** Coronas para ganar, o número de preguntas en relámpago. */
  goal: number;
}

export type Phase =
  | 'lobby'
  | 'ready' // cuenta atrás antes de relámpago
  | 'spin' // esperando a que alguien gire
  | 'spinning'
  | 'choose' // elegir por qué corona se compite
  | 'question'
  | 'reveal'
  | 'over';

export interface Player {
  id: string;
  name: string;
  avatar: string;
  connected: boolean;
  crowns: number[];
  score: number;
  streak: number;
  correct: number;
  answered: number;
}

export interface Game {
  phase: Phase;
  /** Sube en cada cambio de fase. */
  seq: number;
  solo: boolean;
  settings: Settings;
  players: Player[];
  turn: number;
  lives: number;
  round: number;
  spins: number;
  /** Sector donde cae la ruleta: 0-5 categoría, 6 corona. */
  wheel: number;
  category: number;
  crown: boolean;
  question: { id: string; text: string; options: string[]; correct: number } | null;
  answers: Record<string, { choice: number; gain: number }>;
  endsAt: number;
  duration: number;
  /** Preguntas ya vistas, para no repetir hasta agotar la categoría. */
  used: string[];
}

export type Action =
  | { type: 'settings'; settings: Settings }
  | { type: 'start' }
  | { type: 'spin' }
  | { type: 'choose'; category: number }
  | { type: 'answer'; choice: number; seq: number }
  | { type: 'lobby' };

/** Lo que ve un jugador: nunca incluye la respuesta correcta antes de tiempo. */
export interface View extends Omit<Game, 'question' | 'answers' | 'endsAt' | 'used'> {
  question: { text: string; options: string[] } | null;
  correct: number | null;
  /** choice es null mientras la respuesta ajena siga oculta. */
  answers: Record<string, { choice: number | null; gain: number }>;
  msLeft: number;
}
