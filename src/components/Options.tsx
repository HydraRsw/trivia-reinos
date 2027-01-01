import { GOALS } from '../game/engine';
import type { Mode, Settings } from '../game/types';

export const MODES: Record<Mode, { name: string; rule: string; unit: string }> = {
  coronas: { name: 'Coronas', rule: 'Por turnos: gira la ruleta, acierta tres seguidas y pelea por una corona.', unit: 'coronas' },
  relampago: { name: 'Relámpago', rule: 'Todos responden a la vez. Más rápido, más puntos.', unit: 'preguntas' },
};
export const defaultGoal = (mode: Mode) => GOALS[mode][0];

export function ModePicker({ value, onChange }: { value: Settings; onChange: (s: Settings) => void }) {
  return (
    <div className="modes">
      <div className="choices" role="group" aria-label="Modo de juego">
        {(Object.keys(MODES) as Mode[]).map((mode) => (
          <button key={mode} type="button" aria-pressed={mode === value.mode}
            onClick={() => mode !== value.mode && onChange({ ...value, mode, goal: defaultGoal(mode) })}>
            {MODES[mode].name}
          </button>
        ))}
      </div>
      <p>{MODES[value.mode].rule}</p>
      <div className="choices" role="group" aria-label="Duración">
        {GOALS[value.mode].map((goal) => (
          <button key={goal} type="button" aria-pressed={goal === value.goal} onClick={() => onChange({ ...value, goal })}>
            {goal} {MODES[value.mode].unit}
          </button>
        ))}
      </div>
    </div>
  );
}
