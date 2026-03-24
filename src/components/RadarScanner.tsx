'use client';
import { useEffect, useRef, useState } from 'react';

interface Blip {
  angle: number; dist: number; alpha: number;
  speed: number; size: number; threat: 'high' | 'mid' | 'low';
}

export default function RadarScanner() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [contacts, setContacts] = useState(14);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let radarSize = 0;
    let blips: Blip[] = [];
    let sweepAngle = 0;
    let animId: number;

    function initBlips() {
      blips = Array.from({ length: 14 }, () => ({
        angle: Math.random() * Math.PI * 2,
        dist: Math.random() * 0.9 + 0.05,
        alpha: 0,
        speed: (Math.random() * 0.3 + 0.1) * (Math.random() < 0.5 ? 1 : -1),
        size: Math.random() * 3 + 1,
        threat: (Math.random() < 0.3 ? 'high' : Math.random() < 0.6 ? 'mid' : 'low') as Blip['threat'],
      }));
      setContacts(blips.length);
    }

    function resize() {
      if (!canvas || !panelRef.current) return;
      const pw = panelRef.current.clientWidth - 16;
      const ph = panelRef.current.clientHeight - 16;
      const available = Math.min(pw, ph * 0.55, 240);
      radarSize = Math.max(120, available);
      canvas.width = radarSize;
      canvas.height = radarSize;
      initBlips();
    }

    function draw() {
      if (!canvas || !ctx) return;
      const cx = radarSize / 2, cy = radarSize / 2, r = radarSize / 2 - 2;
      ctx.clearRect(0, 0, radarSize, radarSize);

      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      bg.addColorStop(0, '#001a0a');
      bg.addColorStop(1, '#000a04');
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = bg;
      ctx.fill();

      [0.25, 0.5, 0.75, 1].forEach(f => {
        ctx.beginPath();
        ctx.arc(cx, cy, r * f, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0,255,100,0.15)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      ctx.strokeStyle = 'rgba(0,255,100,0.12)';
      ctx.lineWidth = 1;
      [0, 1, 2, 3].forEach(i => {
        const a = i * Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        ctx.stroke();
      });

      sweepAngle += 0.025;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sweepAngle);
      for (let i = 0; i < 60; i++) {
        const frac = i / 60;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, r, -frac * 1.4, -(frac + 0.02) * 1.4, true);
        ctx.closePath();
        ctx.fillStyle = `rgba(0,255,80,${0.25 * (1 - frac)})`;
        ctx.fill();
      }
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(r, 0);
      ctx.strokeStyle = 'rgba(0,255,100,0.9)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      blips.forEach(blip => {
        const sweepDelta = ((sweepAngle - blip.angle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        if (sweepDelta < 0.05) blip.alpha = 1;
        blip.alpha *= 0.985;
        blip.angle += blip.speed * 0.004;
        const bx = cx + Math.cos(blip.angle) * blip.dist * (r - 4);
        const by = cy + Math.sin(blip.angle) * blip.dist * (r - 4);
        const color = blip.threat === 'high' ? `rgba(255,34,0,${blip.alpha})` :
                      blip.threat === 'mid'  ? `rgba(255,150,0,${blip.alpha})` :
                                               `rgba(0,255,100,${blip.alpha})`;
        ctx.beginPath();
        ctx.arc(bx, by, blip.size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;
        ctx.fill();
        ctx.shadowBlur = 0;
        if (blip.alpha > 0.1) {
          ctx.beginPath();
          ctx.arc(bx, by, blip.size + 3, 0, Math.PI * 2);
          ctx.strokeStyle = color.replace(/[\d.]+\)$/, `${blip.alpha * 0.4})`);
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0,255,100,0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      animId = requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div id="radar-panel" className="panel" ref={panelRef}>
      <div className="panel-title">RADAR SCANNER <span className="blink">●</span></div>
      <canvas id="radar-canvas" ref={canvasRef} />
      <div id="radar-stats">
        <div className="stat-row"><span>RANGE</span><span className="stat-val">450,000 km</span></div>
        <div className="stat-row"><span>RESOLUTION</span><span className="stat-val">0.1 km</span></div>
        <div className="stat-row"><span>SWEEPS/MIN</span><span className="stat-val">12</span></div>
        <div className="stat-row"><span>CONTACTS</span><span className="stat-val">{contacts}</span></div>
        <div className="stat-row"><span>VELOCITY MAX</span><span className="stat-val">40.2 km/s</span></div>
        <div className="stat-row"><span>SIGNAL STRENGTH</span><span className="stat-val">98.7%</span></div>
        <div className="stat-row"><span>CALIBRATION</span><span className="stat-val" style={{ color: '#00ff88' }}>OPTIMAL</span></div>
      </div>
    </div>
  );
}
