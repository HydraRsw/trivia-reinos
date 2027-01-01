import { describe, expect, test } from 'vitest';
import { findRealm } from '../data';
import { act, addPlayer, newGame, setConnected, tick, viewFor } from './engine';
import type { Game, Mode } from './types';

const zero = () => 0;
function start(mode: Mode, goal: number, names = ['p1', 'p2', 'p3']): Game {
  let g = newGame({ realm: 'clasico', mode, goal }, names.length === 1);
  for (const n of names) g = addPlayer(g, n, n, '🦊');
  return act(g, 'p1', { type: 'start' }, 0, zero);
}
const expire = (g: Game, random = zero) => tick(g, g.endsAt, random);
/** Gira (cae en la categoría 0) y responde. */
function play(g: Game, right: boolean): Game {
  const me = g.players[g.turn].id;
  if (g.phase === 'spin') g = expire(act(g, me, { type: 'spin' }, 0, zero));
  const c = g.question!.correct;
  return act(g, me, { type: 'answer', seq: g.seq, choice: right ? c : (c + 1) % 4 }, g.endsAt - g.duration);
}

describe('coronas', () => {
  test('acertar mantiene el turno y fallar lo pasa', () => {
    let g = expire(play(start('coronas', 3), true));
    expect([g.phase, g.turn, g.players[0].streak]).toEqual(['spin', 0, 1]);
    g = expire(play(g, false));
    expect([g.phase, g.turn, g.players[0].streak]).toEqual(['spin', 1, 0]);
  });

  test('tres aciertos dan una corona; ganarla pasa el turno', () => {
    let g = start('coronas', 3);
    for (let i = 0; i < 3; i++) g = expire(play(g, true));
    expect(g.phase).toBe('choose');
    expect(act(g, 'p2', { type: 'choose', category: 4 }, 0)).toBe(g);
    g = act(g, 'p1', { type: 'choose', category: 4 }, 0, zero);
    g = play(g, true);
    expect(g.players[0].crowns).toEqual([4]);
    g = expire(g);
    expect([g.phase, g.turn]).toEqual(['spin', 1]);
  });

  test('no se puede elegir una corona que ya se tiene', () => {
    let g = start('coronas', 3);
    g.players[0].crowns = [2];
    g = { ...g, phase: 'choose' };
    expect(act(g, 'p1', { type: 'choose', category: 2 }, 0)).toBe(g);
  });

  test('gana quien llega a la meta', () => {
    let g = start('coronas', 3);
    g.players[0].crowns = [0, 1];
    g = act({ ...g, phase: 'choose' }, 'p1', { type: 'choose', category: 5 }, 0, zero);
    expect(expire(play(g, true)).phase).toBe('over');
  });

  test('en solitario se acaba a los tres fallos', () => {
    let g = start('coronas', 6, ['p1']);
    for (let i = 0; i < 3; i++) g = expire(play(g, false));
    expect([g.phase, g.lives]).toEqual(['over', 0]);
  });

  test('si se va quien tiene el turno, sigue el siguiente conectado', () => {
    let g = setConnected(start('coronas', 3), 'p2', false, 0);
    g = expire(play(g, false));
    expect(g.turn).toBe(2);
    g = setConnected(g, 'p3', false, 0);
    expect([g.turn, g.phase]).toEqual([0, 'spin']);
  });

  test('nadie juega fuera de turno', () => {
    const g = start('coronas', 3);
    expect(act(g, 'p2', { type: 'spin' }, 0)).toBe(g);
  });
});

describe('relámpago', () => {
  const question = () => expire(start('relampago', 10));

  test('responder antes da más puntos y se resuelve cuando responden todos', () => {
    let g = question();
    const { seq, endsAt, duration } = g;
    const choice = g.question!.correct;
    g = act(g, 'p1', { type: 'answer', choice, seq }, endsAt - duration);
    g = act(g, 'p2', { type: 'answer', choice, seq }, endsAt - duration / 2);
    expect(g.phase).toBe('question');
    g = act(g, 'p3', { type: 'answer', choice: (choice + 1) % 4, seq }, endsAt - duration);
    expect(g.phase).toBe('reveal');
    expect(g.players.map((p) => p.score)).toEqual([1000, 750, 0]);
  });

  test('no se responde dos veces ni a una pregunta anterior', () => {
    const g = question();
    const once = act(g, 'p1', { type: 'answer', choice: 0, seq: g.seq }, 1);
    expect(act(once, 'p1', { type: 'answer', choice: 1, seq: g.seq }, 1)).toBe(once);
    expect(act(g, 'p1', { type: 'answer', choice: 0, seq: g.seq - 1 }, 1)).toBe(g);
  });

  test('termina tras todas las rondas', () => {
    let g = question();
    for (let i = 0; i < 20 && g.phase !== 'over'; i++) g = expire(g, Math.random);
    expect([g.phase, g.round]).toEqual(['over', 10]);
  });

  test('quien se desconecta no bloquea la ronda', () => {
    let g = question();
    for (const p of ['p1', 'p2']) g = act(g, p, { type: 'answer', choice: 0, seq: g.seq }, 1);
    expect(setConnected(g, 'p3', false, 1).phase).toBe('reveal');
  });
});

test('la vista no filtra la respuesta ni lo que eligieron los demás', () => {
  let g = expire(start('relampago', 10));
  g = act(g, 'p1', { type: 'answer', choice: 2, seq: g.seq }, 1);
  const v = viewFor(g, 'p2', 1);
  expect(v.correct).toBeNull();
  expect(v.answers.p1).toEqual({ choice: null, gain: 0 });
  expect(v.question).not.toHaveProperty('correct');
  expect(v).not.toHaveProperty('used');
});

test('no repite preguntas hasta agotar la categoría', () => {
  let g = start('coronas', 6);
  const pool = findRealm('clasico')!.categories[0].questions.length;
  const seen: string[] = [];
  for (let i = 0; i < pool; i++) {
    g = play({ ...g, phase: 'spin', turn: 0 }, false);
    seen.push(g.question!.id);
  }
  expect(new Set(seen).size).toBe(pool);
  g = play({ ...g, phase: 'spin', turn: 0 }, false);
  expect(seen).toContain(g.question!.id);
});
