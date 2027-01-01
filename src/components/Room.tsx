import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { findRealm } from '../data';
import type { Table } from '../net/table';
import { isMuted, play, setMuted } from '../sound';
import { Board } from './Board';
import { Lobby } from './Lobby';
import { Results } from './Results';

export function Room({ table, onLeave, onRealm }: { table: Table; onLeave: () => void; onRealm: (id: string) => void }) {
  const snap = useSyncExternalStore(table.subscribe, table.get);
  const { view, you, status, error, code } = snap;
  const [quiet, setQuiet] = useState(isMuted);
  const heard = useRef(-1);

  const realmId = view?.settings.realm;
  useEffect(() => {
    if (realmId) onRealm(realmId);
  }, [realmId, onRealm]);

  useEffect(() => {
    if (!view || view.seq === heard.current) return;
    heard.current = view.seq;
    if (view.phase === 'spinning') play('spin');
    if (view.phase === 'over') play('win');
    if (view.phase === 'reveal') {
      const shown = view.settings.mode === 'coronas' ? view.players[view.turn].id : you;
      play(view.answers[shown]?.choice === view.correct ? 'right' : 'wrong');
    }
  }, [view, you]);

  if (status === 'closed') {
    return (
      <main className="splash">
        <h1>Fin de la conexión</h1>
        <p role="alert">{error || 'La sala se cerró.'}</p>
        <button className="go" onClick={onLeave}>Volver al inicio</button>
      </main>
    );
  }
  if (!view) {
    return (
      <main className="splash">
        <h1>{snap.isHost ? 'Abriendo la sala…' : `Entrando a ${code}…`}</h1>
        <p>Suele tardar unos segundos.</p>
        <button onClick={onLeave}>Cancelar</button>
      </main>
    );
  }

  const realm = findRealm(view.settings.realm)!;
  return (
    <main className="room">
      <header className="bar">
        <strong><span aria-hidden="true">{realm.icon}</span> {realm.name}</strong>
        {code && <span className="room-code">Sala {code}</span>}
        <div>
          <button aria-pressed={!quiet} onClick={() => { setMuted(!quiet); setQuiet(!quiet); }}>
            {quiet ? 'Activar sonido' : 'Silenciar'}
          </button>
          <button onClick={onLeave}>Salir</button>
        </div>
      </header>
      {status === 'reconnecting' && <p className="notice" role="status">Se cortó la conexión. Reconectando…</p>}
      {view.phase === 'lobby' && <Lobby snap={snap} view={view} send={(a) => table.send(a)} />}
      {view.phase === 'over' && <Results snap={snap} view={view} send={(a) => table.send(a)} />}
      {view.phase !== 'lobby' && view.phase !== 'over' && <Board snap={snap} view={view} realm={realm} send={(a) => table.send(a)} />}
    </main>
  );
}
