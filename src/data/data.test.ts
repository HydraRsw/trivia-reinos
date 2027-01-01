import { expect, test } from 'vitest';
import { REALMS, TABS, WRITTEN, findRealm, searchRealms } from '.';

const light = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);

test.each(REALMS)('$name está completo y bien escrito', (realm) => {
  expect(realm.categories).toHaveLength(6);
  expect(1.05 / (light(realm.color) + 0.05), 'contraste con texto blanco').toBeGreaterThanOrEqual(4.5);
  for (const c of realm.categories) {
    expect(c.icon, c.name).toBeTruthy();
    expect(c.questions.length, c.name).toBeGreaterThanOrEqual(8);
    expect(new Set(c.questions.map((q) => q.id)).size, c.name).toBe(c.questions.length);
    for (const q of c.questions) {
      expect(q.options, q.text).toHaveLength(4);
      expect(q.options.every(Boolean), q.text).toBe(true);
      expect(new Set(q.options).size, q.text).toBe(4);
    }
  }
});

test('ninguna pregunta se repite dentro de un reino', () => {
  for (const r of WRITTEN) {
    const ids = r.categories.flatMap((c) => c.questions.map((q) => q.id));
    expect(ids.filter((id, i) => ids.indexOf(id) !== i), r.name).toEqual([]);
  }
});

test('la misma pregunta tiene la misma respuesta en todos los reinos', () => {
  const seen = new Map<string, string>();
  for (const q of WRITTEN.flatMap((r) => r.categories.flatMap((c) => c.questions))) {
    expect(seen.get(q.id) ?? q.options[0], q.text).toBe(q.options[0]);
    seen.set(q.id, q.options[0]);
  }
});

test('todos los reinos aparecen en alguna sección', () => {
  const shown = new Set(TABS.flatMap((t) => t.realms.map((r) => r.id)));
  expect(REALMS.filter((r) => !shown.has(r.id))).toEqual([]);
});

test('el buscador ignora tildes y mira las categorías', () => {
  expect(searchRealms('pokemon')).toContain(findRealm('pokemon'));
  expect(searchRealms('mitologia').map((r) => r.id)).toEqual(['mitologia']);
  expect(searchRealms('kingdom hearts').map((r) => r.id)).toEqual(['rpg']);
  expect(searchRealms('xyzxyz')).toEqual([]);
});
