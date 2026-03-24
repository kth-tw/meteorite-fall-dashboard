'use client';
import { useEffect, useRef } from 'react';

interface TrajMeteor {
  x: number; y: number;
  tx: number; ty: number;
  speed: number;
  trail: { x: number; y: number }[];
  color: string; size: number; progress: number;
}

export default function TrajectoryMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let meteors: TrajMeteor[] = [];
    let animId: number;
    let localParticles: { x: number; y: number; vx: number; vy: number; life: number; decay: number; r: number; color: string }[] = [];

    function newMeteor(): TrajMeteor {
      const w = canvas!.width, h = canvas!.height;
      return {
        x: -20 + Math.random() * (w + 40),
        y: -20,
        tx: w * 0.3 + Math.random() * w * 0.4,
        ty: h * 0.6 + Math.random() * h * 0.3,
        speed: Math.random() * 1.5 + 0.5,
        trail: [],
        color: Math.random() < 0.3 ? '#ff2200' : Math.random() < 0.6 ? '#ff6600' : '#ffcc00',
        size: Math.random() * 2.5 + 1,
        progress: 0,
      };
    }

    function spawnLocal(x: number, y: number) {
      for (let i = 0; i < 20; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 0.5;
        localParticles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: Math.random() * 0.03 + 0.015,
          r: Math.random() * 2 + 0.5,
          color: ['#ff2200', '#ff6600', '#ffcc00', '#ffffff'][Math.floor(Math.random() * 4)],
        });
      }
    }

    function resize() {
      if (!canvas || !panelRef.current) return;
      canvas.width = panelRef.current.clientWidth - 18;
      canvas.height = panelRef.current.clientHeight - 30;
      meteors = Array.from({ length: 12 }, () => newMeteor());
    }

    function draw() {
      if (!canvas || !ctx) return;
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(0,50,20,0.3)';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(0,255,80,0.07)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 30) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      const ex = w * 0.5, ey = h * 0.75, er = Math.min(w, h) * 0.2;
      const earthGrad = ctx.createRadialGradient(ex - er * 0.3, ey - er * 0.3, 0, ex, ey, er);
      earthGrad.addColorStop(0, '#004488');
      earthGrad.addColorStop(0.5, '#003366');
      earthGrad.addColorStop(1, '#001122');
      ctx.beginPath();
      ctx.arc(ex, ey, er, 0, Math.PI * 2);
      ctx.fillStyle = earthGrad;
      ctx.fill();
      ctx.strokeStyle = '#0066cc44';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(ex, ey, er + 4, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0,150,255,0.2)';
      ctx.lineWidth = 6;
      ctx.stroke();

      meteors.forEach((m, idx) => {
        m.progress += m.speed * 0.008;
        const cx = m.x + (m.tx - m.x) * m.progress;
        const cy = m.y + (m.ty - m.y) * m.progress;
        m.trail.push({ x: cx, y: cy });
        if (m.trail.length > 25) m.trail.shift();

        for (let i = 1; i < m.trail.length; i++) {
          const frac = i / m.trail.length;
          ctx.beginPath();
          ctx.moveTo(m.trail[i - 1].x, m.trail[i - 1].y);
          ctx.lineTo(m.trail[i].x, m.trail[i].y);
          ctx.strokeStyle = m.color.replace(')', `,${frac * 0.8})`).replace('rgb', 'rgba');
          ctx.lineWidth = m.size * frac;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(cx, cy, m.size + 1, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowBlur = 10;
        ctx.shadowColor = m.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        if (m.progress >= 1) {
          spawnLocal(cx, cy);
          meteors[idx] = newMeteor();
        }
      });

      localParticles = localParticles.filter(p => p.life > 0);
      localParticles.forEach(p => {
        ctx.globalAlpha = p.life;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 4;
        ctx.shadowColor = p.color;
        ctx.fill();
        p.x += p.vx; p.y += p.vy;
        p.vy += 0.05;
        p.life -= p.decay;
      });
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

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
    <div id="trajectory-panel" className="panel" ref={panelRef}>
      <div className="panel-title">TRAJECTORY VISUALIZATION</div>
      <canvas id="trajectory-canvas" ref={canvasRef} />
    </div>
  );
}
