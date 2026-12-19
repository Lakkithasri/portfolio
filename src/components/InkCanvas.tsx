import { useEffect, useRef } from 'react';

interface StrokePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  width: number;
  color: string;
}

/**
 * Interactive "paints itself" canvas overlay inside the Hero section.
 * Draws subtle ambient calligraphy arcs on load and responds softly to pointer motion
 * with vanishing crimson & charcoal dry-brush ink strokes.
 */
export function InkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointerTrail: StrokePoint[] = [];
    let lastX: number | null = null;
    let lastY: number | null = null;
    let startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const handlePointerMove = (e: PointerEvent) => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        lastX = null;
        lastY = null;
        return;
      }

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (lastX !== null && lastY !== null) {
        const dx = x - lastX;
        const dy = y - lastY;
        const dist = Math.hypot(dx, dy);

        if (dist > 3) {
          const speed = Math.min(dist, 42);
          const brushWidth = Math.max(1.2, 6.2 - speed * 0.11);
          pointerTrail.push({
            x,
            y,
            vx: dx * 0.04,
            vy: dy * 0.04,
            age: 0,
            maxAge: 34,
            width: brushWidth,
            color: pointerTrail.length % 5 === 0 ? '26, 26, 26' : '139, 30, 36',
          });
          if (pointerTrail.length > 70) {
            pointerTrail.shift();
          }
        }
      }

      lastX = x;
      lastY = y;
    };

    const drawAmbientArc = (progress: number) => {
      if (progress <= 0) return;
      const eased = 1 - Math.pow(1 - Math.min(progress, 1), 3);

      // Large architectural ink sweep across top-right paper space
      ctx.save();
      ctx.beginPath();
      const startAngle = Math.PI * 1.12;
      const endAngle = startAngle + Math.PI * 0.48 * eased;
      ctx.arc(width * 0.86, height * 0.44, Math.min(width * 0.44, 430), startAngle, endAngle);
      ctx.strokeStyle = 'rgba(139, 30, 36, 0.09)';
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Secondary delicate charcoal compass arc
      if (progress > 0.25) {
        const sub = 1 - Math.pow(1 - Math.min((progress - 0.25) / 0.75, 1), 3);
        ctx.beginPath();
        ctx.arc(
          width * 0.14,
          height * 0.78,
          Math.min(width * 0.26, 240),
          Math.PI * 1.52,
          Math.PI * 1.52 + Math.PI * 0.36 * sub
        );
        ctx.strokeStyle = 'rgba(26, 26, 26, 0.065)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
      ctx.restore();
    };

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      const elapsed = (now - startTime) / 1700;
      drawAmbientArc(elapsed);

      // Render vanishing pointer ink ribbon
      for (let i = 1; i < pointerTrail.length; i += 1) {
        const prev = pointerTrail[i - 1];
        const curr = pointerTrail[i];
        const dist = Math.hypot(curr.x - prev.x, curr.y - prev.y);
        if (dist > 90) continue;

        const life = 1 - curr.age / curr.maxAge;
        if (life <= 0) continue;

        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(curr.x, curr.y);
        ctx.strokeStyle = `rgba(${curr.color}, ${life * 0.24})`;
        ctx.lineWidth = curr.width * life;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      for (let i = pointerTrail.length - 1; i >= 0; i -= 1) {
        pointerTrail[i].age += 1;
        pointerTrail[i].x += pointerTrail[i].vx;
        pointerTrail[i].y += pointerTrail[i].vy;
        pointerTrail[i].vx *= 0.92;
        pointerTrail[i].vy *= 0.92;
        if (pointerTrail[i].age >= pointerTrail[i].maxAge) {
          pointerTrail.splice(i, 1);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
