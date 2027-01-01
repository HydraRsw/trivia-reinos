import type { Action, View } from '../game/types';
import { AVATARS } from '../game/engine';

export type ToHost = { t: 'hello'; token: string; name: string; avatar: string } | { t: 'act'; action: Action } | { t: 'ping' };
export type ToGuest = { t: 'state'; you: string; view: View } | { t: 'deny'; reason: string } | { t: 'pong' } | { t: 'bye' };

export const PING_EVERY = 3000;
export const SILENCE_LIMIT = 12000;

const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const CODE_LENGTH = 5;
export const newCode = () =>
  Array.from(crypto.getRandomValues(new Uint32Array(CODE_LENGTH)), (n) => ALPHABET[n % ALPHABET.length]).join('');
export const cleanCode = (text: string) =>
  [...text.toUpperCase()].filter((c) => ALPHABET.includes(c)).join('').slice(0, CODE_LENGTH);
export const peerId = (code: string) => `trivia-reinos-v1-${code}`;

export const cleanName = (name: unknown) =>
  (typeof name === 'string' ? name.replace(/\s+/g, ' ').trim().slice(0, 16) : '') || 'Jugador';
export const cleanAvatar = (avatar: unknown) => (AVATARS.includes(avatar as string) ? (avatar as string) : AVATARS[0]);

/** Lo que llega de otro navegador no es de fiar: se comprueba antes de usarlo. */
export function parseToHost(data: unknown): ToHost | null {
  if (typeof data !== 'object' || data === null) return null;
  const m = data as Record<string, unknown>;
  if (m.t === 'ping') return { t: 'ping' };
  if (m.t === 'hello' && typeof m.token === 'string' && m.token.length >= 8 && m.token.length <= 64) {
    return { t: 'hello', token: m.token, name: cleanName(m.name), avatar: cleanAvatar(m.avatar) };
  }
  if (m.t === 'act' && typeof m.action === 'object' && m.action !== null) return { t: 'act', action: m.action as Action };
  return null;
}
