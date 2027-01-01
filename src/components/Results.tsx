import { ranking } from '../game/engine';
import { Confetti } from './Confetti';
import type { ScreenProps } from './Lobby';

export function Results({ snap, view, send }: ScreenProps) {
  const list = ranking(view);
  const coronas = view.settings.mode === 'coronas';
  const top = list[0];
  const value = (p: (typeof list)[number]) => (coronas ? p.crowns.length : p.score);
  const winners = list.filter((p) => value(p) === value(top) && p.correct === top.correct);
  const me = list.find((p) => p.id === snap.you);

  const title = view.solo
    ? coronas
      ? top.crowns.length >= view.settings.goal ? '¡Reino conquistado!' : 'Te quedaste sin vidas'
      : `${top.score.toLocaleString('es')} puntos`
    : winners.length > 1 ? '¡Empate!' : winners[0].id === snap.you ? '¡Ganaste!' : `Gana ${winners[0].name}`;

  const celebrate = view.solo ? !coronas || top.crowns.length >= view.settings.goal : winners.some((p) => p.id === snap.you);

  return (
    <div className="results">
      {celebrate && <Confetti pieces={44} />}
      <h1>{title}</h1>
      <ol className="panel">
        {list.map((p, i) => (
          <li key={p.id} className={p === me ? 'me' : ''} style={{ animationDelay: `${0.25 + i * 0.12}s` }}>
            <span aria-hidden="true">{p.avatar}</span>
            <strong>{p.name}</strong>
            <b>{coronas ? `${p.crowns.length} de ${view.settings.goal} coronas` : `${p.score.toLocaleString('es')} puntos`}</b>
            <small>{p.correct} aciertos de {p.answered}</small>
          </li>
        ))}
      </ol>
      {snap.isHost ? (
        <div className="actions">
          <button className="go" onClick={() => send({ type: 'start' })}>Jugar otra vez</button>
          <button onClick={() => send({ type: 'lobby' })}>Cambiar reino o modo</button>
        </div>
      ) : <p>El anfitrión decide si hay revancha.</p>}
    </div>
  );
}
