import { useEffect, useState, type CSSProperties } from 'react';
import { CROWN, SOLO_LIVES, STREAK_FOR_CROWN } from '../game/engine';
import type { Player, Realm } from '../game/types';
import type { ScreenProps } from './Lobby';
import { Confetti } from './Confetti';
import { Wheel } from './Wheel';

function useMsLeft(msLeft: number, at: number): number {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(timer);
  }, []);
  return Math.max(0, Math.min(msLeft, msLeft - (now - at)));
}

function Timer({ snap, view }: Pick<ScreenProps, 'snap' | 'view'>) {
  const left = useMsLeft(view.msLeft, snap.at);
  return (
    <div className={`timer${left < 5000 ? ' hurry' : ''}`} role="timer" aria-label="Segundos restantes">
      <i style={{ transform: `scaleX(${left / (view.duration || 1)})` }} />
      <span>{Math.ceil(left / 1000)}</span>
    </div>
  );
}

function Countdown({ snap, view }: Pick<ScreenProps, 'snap' | 'view'>) {
  const n = Math.max(1, Math.ceil(useMsLeft(view.msLeft, snap.at) / 1000));
  return <b key={n} className="countdown" aria-hidden="true">{n}</b>;
}

function PlayerCard({ p, realm, view, you }: { p: Player; realm: Realm; view: ScreenProps['view']; you: string }) {
  const coronas = view.settings.mode === 'coronas';
  const turn = coronas && view.players[view.turn].id === p.id;
  const answer = view.answers[p.id];
  const state = !p.connected ? 'Desconectado'
    : coronas ? (turn ? `Racha: ${p.streak} de ${STREAK_FOR_CROWN}` : '')
      : view.phase === 'reveal' ? (answer && answer.choice === view.correct ? `+${answer.gain}` : 'Falló')
        : view.phase === 'question' ? (answer ? 'Respondió' : 'Pensando…') : '';
  return (
    <li className={`${turn ? 'turn' : ''}${p.connected ? '' : ' away'}`}>
      <span className="face" aria-hidden="true">{p.avatar}</span>
      <div>
        <strong>{p.name}{p.id === you && !view.solo ? ' (tú)' : ''}</strong>
        {coronas ? (
          <span className="crowns" role="img" aria-label={`${p.crowns.length} de ${view.settings.goal} coronas`}>
            {realm.categories.map((c, i) => (
              <span key={c.name} title={c.name} className={p.crowns.includes(i) ? `won c${i}` : ''}>{c.icon}</span>
            ))}
          </span>
        ) : <b>{p.score.toLocaleString('es')}</b>}
        <small>{state}</small>
      </div>
    </li>
  );
}

export function Board({ snap, view, realm, send }: ScreenProps & { realm: Realm }) {
  const coronas = view.settings.mode === 'coronas';
  const active = view.players[view.turn];
  const myTurn = coronas && active.id === snap.you;
  const mine = view.answers[snap.you];
  const canAnswer = view.phase === 'question' && !mine && (!coronas || myTurn);

  // La elección se marca al instante, sin esperar la vuelta del anfitrión.
  const [sent, setSent] = useState<{ seq: number; choice: number } | null>(null);
  const waiting = sent?.seq === view.seq ? sent.choice : null;
  const answer = (choice: number) => {
    if (!canAnswer || waiting !== null) return;
    setSent({ seq: view.seq, choice });
    send({ type: 'answer', choice, seq: view.seq });
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const i = ['1', '2', '3', '4'].indexOf(e.key);
      if (i >= 0 && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey) answer(i);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  const shownId = coronas ? active.id : snap.you;
  const picked = view.answers[shownId]?.choice ?? (canAnswer || myTurn ? waiting : null);
  const category = realm.categories[view.category];

  return (
    <div className="board">
      <ul className={`players${view.solo ? ' alone' : ''}`}>
        {view.players.map((p) => <PlayerCard key={p.id} p={p} realm={realm} view={view} you={snap.you} />)}
        {coronas && view.solo && <li className="lives" role="img" aria-label={`Vidas: ${view.lives}`}>
          {Array.from({ length: SOLO_LIVES }, (_, i) => <span key={i} className={i < view.lives ? '' : 'lost'}>❤️</span>)}
        </li>}
      </ul>

      <section className="play" aria-live="polite">
        {view.phase === 'ready' && <><h2 className="pop">{view.solo ? '¡Prepárate!' : '¡Prepárense!'}</h2><Countdown snap={snap} view={view} /><p>{view.settings.goal} preguntas{view.solo ? '' : ', todos a la vez'}.</p></>}

        {(view.phase === 'spin' || view.phase === 'spinning') && (
          <>
            <h2>{myTurn ? 'Es tu turno' : `Turno de ${active.name}`}</h2>
            <Wheel realm={realm} spins={view.spins} landing={view.wheel} />
            {view.phase === 'spin' && myTurn
              ? <button className="go big" autoFocus onClick={() => send({ type: 'spin' })}>Girar la ruleta</button>
              : <p className="wait">{view.phase === 'spinning' ? 'Girando…' : 'Está por girar…'}</p>}
          </>
        )}

        {view.phase === 'choose' && (
          <>
            <h2>{active.streak >= STREAK_FOR_CROWN ? '¡Tres seguidas!' : view.wheel === CROWN ? '¡Salió la corona!' : 'Pregunta de corona'}</h2>
            <p>{myTurn ? 'Elige por qué corona vas a competir.' : `${active.name} elige su corona.`}</p>
            <div className="crown-picks">
              {realm.categories.map((c, i) => (
                <button key={c.name} className={`c${i}`} disabled={!myTurn || active.crowns.includes(i)} onClick={() => send({ type: 'choose', category: i })}>
                  <span aria-hidden="true">{c.icon}</span>{c.name}{active.crowns.includes(i) ? ' (ganada)' : ''}
                </button>
              ))}
            </div>
            <Timer snap={snap} view={view} />
          </>
        )}

        {(view.phase === 'question' || view.phase === 'reveal') && view.question && (
          // La clave cambia con cada pregunta: así se repite la animación de entrada.
          <div className={`question ${view.phase}`} key={`${view.round}-${view.spins}-${view.question.text}`}>
            {view.phase === 'reveal' && view.answers[shownId]?.choice === view.correct && <Confetti pieces={view.crown ? 44 : 22} />}
            <p className={`tag c${view.category}`}>
              <span aria-hidden="true">{category.icon}</span> {category.name}
              {view.crown && ' · por la corona 👑'}
              {!coronas && ` · ${view.round} de ${view.settings.goal}`}
            </p>
            <h2>{view.question.text}</h2>
            <div className="options-grid">
              {view.question.options.map((option, i) => {
                const right = view.correct === i;
                const wrong = view.correct !== null && !right && picked === i;
                return (
                  <button key={option} style={{ '--i': i } as CSSProperties} disabled={!canAnswer || waiting !== null} onClick={() => answer(i)}
                    className={`option${right ? ' right' : ''}${wrong ? ' wrong' : ''}${picked === i ? ' picked' : ''}`}>
                    <kbd>{right ? '✓' : wrong ? '✗' : i + 1}</kbd><span>{option}</span>
                  </button>
                );
              })}
            </div>
            {view.phase === 'question'
              ? <><Timer snap={snap} view={view} />{coronas && !myTurn && <p className="wait">Responde {active.name}</p>}</>
              : <p className={`verdict ${view.answers[shownId]?.choice === view.correct ? 'yes' : 'no'}`}>{verdict(view, shownId, myTurn || !coronas, active.name)}</p>}
          </div>
        )}
      </section>
    </div>
  );
}

function verdict(view: ScreenProps['view'], id: string, me: boolean, name: string): string {
  const answer = view.answers[id];
  const right = answer?.choice === view.correct;
  if (!answer) return me ? 'Se acabó el tiempo.' : `A ${name} se le acabó el tiempo.`;
  if (!right) return me ? 'No era esa.' : `${name} falló.`;
  if (view.crown) return me ? '¡Ganaste la corona!' : `${name} gana la corona.`;
  if (view.settings.mode === 'relampago') return `¡Correcto! +${answer.gain}`;
  return me ? '¡Correcto!' : `${name} acertó.`;
}
