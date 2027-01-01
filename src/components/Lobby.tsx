import { useState } from 'react';
import { MAX_PLAYERS } from '../game/engine';
import type { Action, View } from '../game/types';
import type { Snapshot } from '../net/table';
import { MODES, ModePicker } from './Options';
import { RealmPicker } from './RealmPicker';

export interface ScreenProps {
  snap: Snapshot;
  view: View;
  send: (action: Action) => void;
}

export function Lobby({ snap, view, send }: ScreenProps) {
  const { settings, players, solo } = view;
  const [copied, setCopied] = useState('');
  const link = `${location.origin}${location.pathname}#${snap.code}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied('Enlace copiado');
    } catch {
      setCopied(link); // sin permiso de portapapeles, al menos se ve
    }
  };

  return (
    <div className="lobby">
      {!solo && (
        <section className="panel invite">
          <p>Comparte este código</p>
          <b className="big-code">{snap.code}</b>
          <button className="go" onClick={copy}>Copiar enlace de invitación</button>
          <p role="status" className="hint">{copied}</p>
        </section>
      )}
      <section className="panel">
        <h2>{solo ? 'Partida en solitario' : `Jugadores (${players.length} de ${MAX_PLAYERS})`}</h2>
        <ul className="seats">
          {players.map((p, i) => (
            <li key={p.id}>
              <span aria-hidden="true">{p.avatar}</span> {p.name}
              {' '}
              <small>{[p.id === snap.you && 'tú', !solo && i === 0 && 'anfitrión'].filter(Boolean).join(', ')}</small>
            </li>
          ))}
        </ul>
        {snap.isHost ? (
          <>
            <button className="go wide" disabled={!solo && players.length < 2} onClick={() => send({ type: 'start' })}>Empezar</button>
            {!solo && players.length < 2 && <p className="hint">Hace falta al menos otra persona.</p>}
          </>
        ) : (
          <p className="hint">Esperando a que el anfitrión empiece: {MODES[settings.mode].name}, {settings.goal} {MODES[settings.mode].unit}.</p>
        )}
      </section>
      {snap.isHost && (
        <section className="options">
          <div className="panel"><ModePicker value={settings} onChange={(s) => send({ type: 'settings', settings: s })} /></div>
          <RealmPicker value={settings.realm} onChange={(realm) => send({ type: 'settings', settings: { ...settings, realm } })} />
        </section>
      )}
    </div>
  );
}
