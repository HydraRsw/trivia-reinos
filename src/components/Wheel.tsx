import { useEffect, useRef, useState } from 'react';
import type { Realm } from '../game/types';

const SLICE = 360 / 7;
const point = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)}`;
};

/** Seis categorías y una corona. El resultado llega decidido; la ruleta solo lo muestra. */
export function Wheel({ realm, spins, landing }: { realm: Realm; spins: number; landing: number }) {
  const [angle, setAngle] = useState(-landing * SLICE);
  const last = useRef(spins);
  useEffect(() => {
    if (spins === last.current) return;
    last.current = spins;
    setAngle((a) => (Math.ceil(a / 360) + 5) * 360 - landing * SLICE);
  }, [spins, landing]);

  const slices = [...realm.categories.map((c) => c.icon), '👑'];
  return (
    <div className="wheel" aria-hidden="true">
      <svg viewBox="0 0 200 200" style={{ transform: `rotate(${angle}deg)` }}>
        {slices.map((icon, i) => {
          const from = (i - 0.5) * SLICE;
          return (
            <g key={i}>
              <path className={`c${i}`} d={`M100 100 L${point(from, 96)} A96 96 0 0 1 ${point(from + SLICE, 96)} Z`} />
              <text x="100" y="42" transform={`rotate(${i * SLICE} 100 100)`}>{icon}</text>
            </g>
          );
        })}
        <circle cx="100" cy="100" r="16" />
      </svg>
    </div>
  );
}
