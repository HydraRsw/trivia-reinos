import type { Category, Question, Realm } from '../game/types';

/**
 * Cada línea es una pregunta: `Pregunta|correcta|incorrecta|incorrecta|incorrecta`.
 * La correcta va siempre primero; el juego baraja las opciones.
 */
export function category(name: string, icon: string, lines: string): Category {
  const questions = lines
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line): Question => {
      const [text, ...options] = line.split('|').map((part) => part.trim());
      return { id: text, text, options };
    });
  return { name, icon, questions };
}

export const realm = (r: Realm): Realm => r;
