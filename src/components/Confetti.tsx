import { useMemo, type CSSProperties } from 'react';

const COLORS = ['#ffd23f', '#ff8f7d', '#7fe0c8', '#ffa9d6', '#a8d8ff', '#d3bcff', '#fff'];

/** Lluvia breve de papelitos. Es decorativa y no captura toques. */
export function Confetti({ pieces = 26 }: { pieces?: number }) {
  const list = useMemo(() => Array.from({ length: pieces }, (_, i) => ({
    '--x': `${(Math.random() - 0.5) * 520}px`,
    '--y': `${-120 - Math.random() * 260}px`,
    '--r': `${(Math.random() - 0.5) * 1080}deg`,
    background: COLORS[i % COLORS.length],
    animationDelay: `${Math.random() * 0.15}s`,
  }) as CSSProperties), [pieces]);
  return <div className="confetti" aria-hidden="true">{list.map((style, i) => <i key={i} style={style} />)}</div>;
}
