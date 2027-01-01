import { findRealm } from '../data';
import type { Action, Game, Player, Settings, View } from './types';

export const CROWN = 6;
export const STREAK_FOR_CROWN = 3;
export const SOLO_LIVES = 3;
export const MAX_PLAYERS = 8;
export const AVATARS = ['🦊', '🐸', '🐙', '🦉', '🐯', '🐼', '🦄', '🐲', '🤖', '👻', '🐧', '🦖'];
export const GOALS = { coronas: [3, 6], relampago: [10, 15, 20] } as const;

const TIME = { ready: 3000, spin: 20000, spinning: 3400, choose: 15000, coronas: 20000, relampago: 15000, reveal: 4000 };

type Random = () => number;
const pick = <T>(list: T[], random: Random): T => list[Math.floor(random() * list.length)];

function shuffle<T>(list: T[], random: Random): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function newGame(settings: Settings, solo: boolean, used: string[] = []): Game {
  return {
    phase: 'lobby', seq: 0, solo, settings, players: [], turn: 0, lives: SOLO_LIVES, round: 0, spins: 0, wheel: 0,
    category: 0, crown: false, question: null, answers: {}, endsAt: 0, duration: 0, used,
  };
}

export function addPlayer(game: Game, id: string, name: string, avatar: string): Game {
  const player: Player = { id, name, avatar, connected: true, crowns: [], score: 0, streak: 0, correct: 0, answered: 0 };
  return { ...game, players: [...game.players, player] };
}

export function validSettings(s: Settings): boolean {
  return !!findRealm(s.realm) && (s.mode === 'coronas' || s.mode === 'relampago')
    && (GOALS[s.mode] as readonly number[]).includes(s.goal);
}

function enter(g: Game, phase: Game['phase'], now: number, duration = 0) {
  g.phase = phase;
  g.seq++;
  g.duration = duration;
  g.endsAt = duration ? now + duration : 0;
}

function ask(g: Game, category: number, crown: boolean, now: number, random: Random) {
  const pool = findRealm(g.settings.realm)!.categories[category].questions;
  let fresh = pool.filter((q) => !g.used.includes(q.id));
  if (!fresh.length) {
    const ids = new Set(pool.map((q) => q.id));
    g.used = g.used.filter((id) => !ids.has(id));
    fresh = pool;
  }
  const q = pick(fresh, random);
  const options = shuffle(q.options, random);
  g.used.push(q.id);
  g.category = category;
  g.crown = crown;
  g.question = { id: q.id, text: q.text, options, correct: options.indexOf(q.options[0]) };
  g.answers = {};
  enter(g, 'question', now, TIME[g.settings.mode]);
}

function nextTurn(g: Game, now: number) {
  g.players[g.turn].streak = 0;
  for (let i = 1; i <= g.players.length; i++) {
    const at = (g.turn + i) % g.players.length;
    if (g.players[at].connected) {
      g.turn = at;
      break;
    }
  }
  enter(g, 'spin', now, TIME.spin);
}

const missing = (p: Player) => [0, 1, 2, 3, 4, 5].filter((c) => !p.crowns.includes(c));

/** Jugadores que deben responder la pregunta actual. */
const expected = (g: Game) =>
  g.settings.mode === 'coronas' ? [g.players[g.turn]] : g.players.filter((p) => p.connected);

function resolve(g: Game, now: number) {
  const asked = g.settings.mode === 'coronas' ? [g.players[g.turn]] : g.players;
  for (const p of asked) {
    const answer = g.answers[p.id];
    const right = answer?.choice === g.question!.correct;
    p.answered++;
    p.streak = right ? p.streak + 1 : 0;
    if (right) p.correct++;
    if (answer) {
      if (!right) answer.gain = 0;
      p.score += answer.gain;
    }
    if (g.settings.mode === 'coronas') {
      if (right && g.crown) p.crowns.push(g.category);
      if (!right && g.solo) g.lives--;
    }
  }
  enter(g, 'reveal', now, TIME.reveal);
}

function afterReveal(g: Game, now: number, random: Random) {
  if (g.settings.mode === 'relampago') {
    if (g.round >= g.settings.goal) return enter(g, 'over', now);
    g.round++;
    return ask(g, Math.floor(random() * 6), false, now, random);
  }
  const p = g.players[g.turn];
  const right = g.answers[p.id]?.choice === g.question!.correct;
  if (p.crowns.length >= g.settings.goal || (g.solo && g.lives <= 0)) return enter(g, 'over', now);
  // Ganar una corona también pasa el turno: en vivo nadie espera demasiado.
  if (!right || g.crown || !p.connected) return nextTurn(g, now);
  if (p.streak >= STREAK_FOR_CROWN) return enter(g, 'choose', now, TIME.choose);
  enter(g, 'spin', now, TIME.spin);
}

function spin(g: Game, now: number, random: Random) {
  g.wheel = Math.floor(random() * 7);
  g.spins++;
  enter(g, 'spinning', now, TIME.spinning);
}

/** Aplica la acción de un jugador. Si no es válida devuelve el mismo objeto. */
export function act(game: Game, playerId: string, action: Action, now: number, random: Random = Math.random): Game {
  const host = game.players[0]?.id === playerId;
  const mine = game.players[game.turn]?.id === playerId;
  const g = structuredClone(game);

  switch (action.type) {
    case 'settings':
      if (!host || g.phase !== 'lobby' || !validSettings(action.settings)) return game;
      g.settings = { ...action.settings };
      return g;

    case 'start':
      if (!host || (g.phase !== 'lobby' && g.phase !== 'over')) return game;
      g.players = g.players
        .filter((p) => p.connected)
        .map((p) => ({ ...p, crowns: [], score: 0, streak: 0, correct: 0, answered: 0 }));
      g.lives = SOLO_LIVES;
      g.question = null;
      g.answers = {};
      g.crown = false;
      if (g.settings.mode === 'relampago') {
        g.round = 0;
        enter(g, 'ready', now, TIME.ready);
      } else {
        g.turn = Math.floor(random() * g.players.length);
        enter(g, 'spin', now, TIME.spin);
      }
      return g;

    case 'spin':
      if (!mine || g.phase !== 'spin') return game;
      spin(g, now, random);
      return g;

    case 'choose':
      if (!mine || g.phase !== 'choose' || !missing(g.players[g.turn]).includes(action.category)) return game;
      ask(g, action.category, true, now, random);
      return g;

    case 'answer': {
      if (g.phase !== 'question' || action.seq !== g.seq || g.answers[playerId]) return game;
      if (!expected(g).some((p) => p.id === playerId)) return game;
      if (!Number.isInteger(action.choice) || action.choice < 0 || action.choice > 3) return game;
      const left = Math.max(0, g.endsAt - now) / g.duration;
      g.answers[playerId] = { choice: action.choice, gain: g.settings.mode === 'relampago' ? 500 + Math.round(500 * left) : 0 };
      if (expected(g).every((p) => g.answers[p.id])) resolve(g, now);
      return g;
    }

    case 'lobby':
      if (!host || g.phase !== 'over') return game;
      g.players = g.players.filter((p) => p.connected);
      g.turn = 0;
      enter(g, 'lobby', now);
      return g;

    default:
      return game;
  }
}

/** Avanza la partida cuando se acaba el tiempo de la fase. */
export function tick(game: Game, now: number, random: Random = Math.random): Game {
  if (!game.endsAt || now < game.endsAt) return game;
  const g = structuredClone(game);
  switch (g.phase) {
    case 'ready': g.round = 1; ask(g, Math.floor(random() * 6), false, now, random); break;
    case 'spin': spin(g, now, random); break;
    case 'spinning':
      if (g.wheel === CROWN) enter(g, 'choose', now, TIME.choose);
      else ask(g, g.wheel, false, now, random);
      break;
    case 'choose': ask(g, pick(missing(g.players[g.turn]), random), true, now, random); break;
    case 'question': resolve(g, now); break;
    case 'reveal': afterReveal(g, now, random); break;
  }
  return g;
}

export function setConnected(game: Game, playerId: string, connected: boolean, now: number): Game {
  const g = structuredClone(game);
  const at = g.players.findIndex((p) => p.id === playerId);
  if (at < 0) return game;
  if (!connected && g.phase === 'lobby') {
    g.players.splice(at, 1);
    return g;
  }
  g.players[at].connected = connected;
  if (connected) return g;
  if (g.settings.mode === 'coronas') {
    // Su turno no puede dejar a los demás esperando.
    if (at === g.turn && ['spin', 'spinning', 'choose', 'question'].includes(g.phase)) nextTurn(g, now);
  } else if (g.phase === 'question' && expected(g).every((p) => g.answers[p.id])) {
    resolve(g, now);
  }
  return g;
}

export function viewFor(game: Game, playerId: string, now: number): View {
  const { question, answers, endsAt, used: _used, ...rest } = game;
  const open = game.phase === 'reveal' || game.phase === 'over';
  return {
    ...rest,
    question: question && { text: question.text, options: question.options },
    correct: open && question ? question.correct : null,
    answers: Object.fromEntries(
      Object.entries(answers).map(([id, a]) => [
        id,
        open ? a : { choice: id === playerId ? a.choice : null, gain: 0 },
      ]),
    ),
    msLeft: endsAt ? Math.max(0, endsAt - now) : 0,
  };
}

/** Clasificación, de mejor a peor. */
export const ranking = (view: Pick<View, 'players' | 'settings'>): Player[] =>
  [...view.players].sort((a, b) =>
    (view.settings.mode === 'coronas' ? b.crowns.length - a.crowns.length : b.score - a.score) || b.correct - a.correct);
