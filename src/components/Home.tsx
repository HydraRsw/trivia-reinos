import { useState, type FormEvent } from 'react';
import { QUESTION_COUNT, REALMS } from '../data';
import { AVATARS } from '../game/engine';
import type { Settings } from '../game/types';
import { CODE_LENGTH, cleanAvatar, cleanCode, cleanName } from '../net/protocol';
import type { Profile } from '../net/table';
import { ModePicker, defaultGoal } from './Options';
import { RealmPicker } from './RealmPicker';

const KEY = 'trivia-reinos:perfil';
function loadProfile(): Profile {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return { name: typeof p.name === 'string' ? p.name.slice(0, 16) : '', avatar: cleanAvatar(p.avatar) };
  } catch {
    return { name: '', avatar: AVATARS[0] };
  }
}

interface Props {
  realm: string;
  invite: string;
  onRealm: (id: string) => void;
  onHost: (me: Profile, settings: Settings, online: boolean) => void;
  onJoin: (me: Profile, code: string) => void;
}

export function Home({ realm, invite, onRealm, onHost, onJoin }: Props) {
  const [me, setMe] = useState(loadProfile);
  const [code, setCode] = useState(invite);
  const [settings, setSettings] = useState<Omit<Settings, 'realm'>>({ mode: 'coronas', goal: defaultGoal('coronas') });
  const full = { ...settings, realm };

  const ready = (): Profile => {
    const profile = { name: cleanName(me.name), avatar: me.avatar };
    try { localStorage.setItem(KEY, JSON.stringify({ ...profile, name: me.name.trim() })); } catch { /* opcional */ }
    return profile;
  };
  const join = (e: FormEvent) => {
    e.preventDefault();
    if (code.length === CODE_LENGTH) onJoin(ready(), code);
  };

  const profile = (
    <section className="panel profile">
      <label>
        Tu nombre
        <input value={me.name} maxLength={16} placeholder="Jugador" autoComplete="nickname"
          onChange={(e) => setMe({ ...me, name: e.target.value })} />
      </label>
      <div className="avatars" role="group" aria-label="Tu avatar">
        {AVATARS.map((a) => (
          <button key={a} type="button" aria-pressed={a === me.avatar} aria-label={`Avatar ${a}`}
            onClick={() => setMe({ ...me, avatar: a })}>{a}</button>
        ))}
      </div>
    </section>
  );
  const joinForm = (
    <form className="panel join" onSubmit={join}>
      <label>
        Código de sala
        <input className="code" value={code} placeholder="ABCDE" autoComplete="off" autoCapitalize="characters" spellCheck={false}
          onChange={(e) => setCode(cleanCode(e.target.value))} />
      </label>
      <button className="go" disabled={code.length !== CODE_LENGTH}>Unirme a la sala</button>
    </form>
  );

  return (
    <main className="home">
      <header>
        <h1>Trivia Reinos</h1>
        <p>{invite ? 'Te invitaron a una partida. Elige tu nombre y entra.' : `${REALMS.length} temas y ${QUESTION_COUNT.toLocaleString('es')} preguntas. Elige uno y reta a tus amigos.`}</p>
      </header>
      {invite && <div className="pair">{profile}{joinForm}</div>}
      <section>
        <h2>{invite ? 'O crea tu propia partida' : 'Elige tu reino'}</h2>
        <RealmPicker value={realm} onChange={onRealm} />
      </section>
      <div className="pair">
        {!invite && profile}
        <section className="panel">
          <ModePicker value={full} onChange={({ mode, goal }) => setSettings({ mode, goal })} />
          <div className="actions">
            <button className="go" onClick={() => onHost(ready(), full, true)}>Crear sala con amigos</button>
            <button onClick={() => onHost(ready(), full, false)}>Jugar solo</button>
          </div>
        </section>
      </div>
      {!invite && <section><h2>¿Ya tienes un código?</h2>{joinForm}</section>}
    </main>
  );
}
