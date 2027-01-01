import { useState } from 'react';
import { REALMS, TABS, findRealm, searchRealms } from '../data';

/** Abre en la sección donde está el reino elegido. */
const tabOf = (id: string) => Math.max(0, TABS.findIndex((t) => t.realms.some((r) => r.id === id)));

export function RealmPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  const [tab, setTab] = useState(() => tabOf(value));
  const [query, setQuery] = useState('');
  const searching = query.trim() !== '';
  const realms = searching ? searchRealms(query) : TABS[tab].realms;

  const surprise = () => {
    const others = REALMS.filter((r) => r.id !== value);
    const next = others[Math.floor(Math.random() * others.length)].id;
    setQuery('');
    setTab(tabOf(next));
    onChange(next);
  };

  return (
    <div className="picker">
      <div className="picker-top">
        <input type="search" value={query} aria-label="Buscar un tema" placeholder="Busca: Naruto, Batman, salsa…"
          onChange={(e) => setQuery(e.target.value)} />
        <button type="button" onClick={surprise}>Al azar</button>
      </div>
      {!searching && (
        <div className="tabs" role="group" aria-label="Sección">
          {TABS.map((t, i) => (
            <button key={t.name} type="button" aria-pressed={i === tab} onClick={() => setTab(i)}>{t.name}</button>
          ))}
        </div>
      )}
      <div className="realms" role="group" aria-label="Reino">
        {realms.map((r) => (
          <button key={r.id} type="button" className="realm" aria-pressed={r.id === value}
            style={{ background: r.color }} onClick={() => onChange(r.id)}>
            <span className="realm-icon" aria-hidden="true">{r.icon}</span>
            <strong>{r.name}</strong>
            <small>{r.tagline}</small>
          </button>
        ))}
      </div>
      {!realms.length && <p role="status">No hay ningún tema con «{query.trim()}». Prueba con otra palabra.</p>}
      <p className="chosen" aria-live="polite">Elegido: <strong>{findRealm(value)?.name}</strong></p>
    </div>
  );
}
