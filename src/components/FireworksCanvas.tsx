import {useEffect, useRef} from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  gravity: number;
  trail: Array<{x: number; y: number}>;
}

interface Rocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
}

const COLORS = ['#FF5C39', '#FFD23F', '#38BDF8', '#2DD4BF', '#FFFFFF', '#FB7185', '#A78BFA'];

export function FireworksCanvas({active}: {active: boolean}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const measure = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width || window.innerWidth));
      const h = Math.max(1, Math.round(rect.height || window.innerHeight));
      canvas.width = w;
      canvas.height = h;
      return {w, h};
    };

    let {w: width, h: height} = measure();

    const handleResize = () => {
      ({w: width, h: height} = measure());
    };
    window.addEventListener('resize', handleResize);

    const particles: Particle[] = [];
    const rockets: Rocket[] = [];

    const explode = (x: number, y: number, primaryColor: string) => {
      const count = prefersReduced ? 18 : 48;
      const secondaryColor = COLORS[Math.floor(Math.random() * COLORS.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = prefersReduced ? 1.8 + Math.random() * 1.5 : 2.2 + Math.random() * 5.2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.012,
          color: i % 3 === 0 ? '#FFFFFF' : i % 2 === 0 ? primaryColor : secondaryColor,
          size: 2.2 + Math.random() * 2.6,
          gravity: 0.065,
          trail: [],
        });
      }
    };

    const launchRocket = (customX?: number) => {
      const x = customX ?? width * (0.15 + Math.random() * 0.7);
      const targetY = height * (0.14 + Math.random() * 0.34);
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      if (prefersReduced) {
        explode(x, targetY, color);
        return;
      }
      rockets.push({
        x,
        y: height + 10,
        vy: -(11 + Math.random() * 4.5),
        targetY,
        color,
      });
    };

    // Immediate opening bursts for instant delight
    explode(width * 0.28, height * 0.3, '#FFD23F');
    explode(width * 0.72, height * 0.26, '#FF5C39');
    launchRocket(width * 0.5);

    const intervalId = window.setInterval(() => {
      launchRocket();
      if (Math.random() > 0.4) {
        window.setTimeout(() => launchRocket(), 180);
      }
    }, 520);

    let rafId = 0;

    const tick = () => {
      ctx.fillStyle = 'rgba(23, 20, 44, 0.22)';
      ctx.fillRect(0, 0, width, height);

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;
        r.vy += 0.14;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -1) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.trail.push({x: p.x, y: p.y});
        if (p.trail.length > 5) p.trail.shift();

        p.vx *= 0.985;
        p.vy *= 0.985;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let t = 1; t < p.trail.length; t++) {
            ctx.lineTo(p.trail[t].x, p.trail[t].y);
          }
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = p.alpha * 0.55;
          ctx.lineWidth = p.size * 0.8;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    ctx.fillStyle = '#17142C';
    ctx.fillRect(0, 0, width, height);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.clearInterval(intervalId);
      window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full pointer-events-none"
    />
  );
}
