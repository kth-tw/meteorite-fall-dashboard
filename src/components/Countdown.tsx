'use client';
import { useEffect, useState } from 'react';
import { INCOMING_THREATS } from '@/lib/data';

const BARS = [
  { label: 'TRAJECTORY LOCK', min: 94, max: 99, cls: 'danger' },
  { label: 'DEFLECTION WINDOW', min: 2, max: 7, cls: 'warning' },
  { label: 'EVACUATION PROGRESS', min: 10, max: 18, cls: 'info' },
] as const;

export default function Countdown() {
  const [secs, setSecs] = useState(4 * 3600 + 22 * 60 + 37);
  const [bars, setBars] = useState([97, 4, 12]);

  useEffect(() => {
    const countId = setInterval(() => {
      setSecs(s => {
        const next = s - 1;
        return next <= 0 ? 6 * 3600 + Math.floor(Math.random() * 3600) : next;
      });
    }, 1000);

    const barId = setInterval(() => {
      setBars(BARS.map(b => Math.round(b.min + Math.random() * (b.max - b.min))));
    }, 3000);

    return () => {
      clearInterval(countId);
      clearInterval(barId);
    };
  }, []);

  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  const primary = INCOMING_THREATS[0];

  return (
    <>
      <div id="countdown-block">
        <div id="countdown-label">TIME TO IMPACT (PRIMARY TARGET)</div>
        <div id="countdown">
          {String(h).padStart(2, '0')}:{String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}
        </div>
      </div>
      <div id="impact-details">
        <div>TARGET: <span>{primary.name}</span></div>
        <div>DIAMETER: <span>2.4 km</span></div>
        <div>MASS: <span>1.2 × 10¹³ kg</span></div>
        <div>VELOCITY: <span>{primary.vel}</span></div>
        <div>ENERGY: <span>6.2 × 10²³ J</span></div>
        <div>ZONE: <span>48.3°N 62.7°E ±180km</span></div>
      </div>
      {BARS.map((b, i) => (
        <div key={b.label} className="progress-group">
          <div className="prog-label">
            <span>{b.label}</span><span>{bars[i]}%</span>
          </div>
          <div className="prog-bar">
            <div className={`prog-fill ${b.cls}`} style={{ width: `${bars[i]}%` }} />
          </div>
        </div>
      ))}
    </>
  );
}
