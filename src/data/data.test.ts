import { expect, test } from 'vitest';
import { REALMS } from '.';

test.each(REALMS)('$name está completo y bien escrito', (realm) => {
  expect(realm.categories).toHaveLength(6);
  const ids = realm.categories.flatMap((c) => c.questions.map((q) => q.id));
  expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  for (const c of realm.categories) {
    expect(c.questions.length).toBeGreaterThanOrEqual(8);
    for (const q of c.questions) {
      expect(q.options, q.text).toHaveLength(4);
      expect(q.options.every(Boolean), q.text).toBe(true);
      expect(new Set(q.options).size, q.text).toBe(4);
    }
  }
});
