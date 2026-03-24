'use client';
import { useEffect, useRef, useState } from 'react';

export default function DangerRing() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pct, setPct] = useState(97);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let ringPct = 0.97;
    let animId: number;

    function draw() {
      if (!canvas || !ctx) return;
      const w = canvas.width, h = canvas.height;
      const cx = w / 2, cy = h / 2, r = Math.min(w, h) / 2 - 10;
      ctx.clearRect(0, 0, w, h);

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = '#1a0000';
      ctx.lineWidth = 10;
      ctx.stroke();

      const start = -Math.PI / 2;
      const end = start + Math.PI * 2 * ringPct;
      const grad = ctx.createLinearGradient(cx - r, cy, cx + r, cy);
      grad.addColorStop(0, '#ff6600');
      grad.addColorStop(1, '#ff0000');
      ctx.beginPath();
      ctx.arc(cx, cy, r, start, end);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.shadowBlur = 16;
      ctx.shadowColor = '#ff2200';
      ctx.stroke();
      ctx.shadowBlur = 0;

      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2 - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6));
        ctx.lineTo(cx + Math.cos(a) * (r + 2), cy + Math.sin(a) * (r + 2));
        ctx.strokeStyle = 'rgba(255,100,0,0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      animId = requestAnimationFrame(draw);
    }

    draw();

    const intervalId = setInterval(() => {
      ringPct = 0.93 + Math.random() * 0.06;
      setPct(Math.round(ringPct * 100));
    }, 2000);

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div id="danger-ring">
      <canvas id="ring-canvas" ref={canvasRef} width={140} height={140} />
      <div id="danger-ring-text">
        <div id="danger-pct">{pct}%</div>
        <div id="danger-label">IMPACT PROB.</div>
      </div>
    </div>
  );
}
