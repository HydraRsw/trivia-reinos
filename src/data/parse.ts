import type { Category, Realm } from '../game/types';

/**
 * Formato de un reino (un archivo .txt en `reinos/`):
 *
 *   # Nombre|icono|descripción|color|sección
 *   ## Categoría|icono            (exactamente seis)
 *   Pregunta|correcta|incorrecta|incorrecta|incorrecta
 */
export function parseRealm(id: string, source: string): Realm {
  const categories: Category[] = [];
  let head: string[] = [];
  for (const line of source.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)) {
    const parts = line.replace(/^#+\s*/, '').split('|').map((p) => p.trim());
    if (line.startsWith('## ')) categories.push({ name: parts[0], icon: parts[1], questions: [] });
    else if (line.startsWith('# ')) head = parts;
    else categories.at(-1)!.questions.push({ id: parts[0], text: parts[0], options: parts.slice(1) });
  }
  const [name, icon, tagline, color, group] = head;
  return { id, name, icon, tagline, color, group, categories };
}
