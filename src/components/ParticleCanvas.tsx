import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  baseR: number;
  color: string;
  alpha: number;
}

const COLORS = [
  { hex: '37, 99, 235', alpha: 0.25 },   // blue-600
  { hex: '16, 185, 129', alpha: 0.20 },   // emerald-500
  { hex: '245, 158, 11', alpha: 0.15 },   // amber-500
];

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = window.innerWidth;
    let h = window.innerHeight;

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.scale(dpr, dpr);
    }

    resize();

    const count = w < 768 ? 60 : w < 1024 ? 90 : 120;

    function initParticles() {
      const particles: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const c = COLORS[Math.floor(Math.random() * COLORS.length)];
        const r = 2.5 + Math.random() * 2.5;
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.7,
          vy: (Math.random() - 0.5) * 0.7,
          r,
          baseR: r,
          color: c.hex,
          alpha: c.alpha,
        });
      }
      particlesRef.current = particles;
    }

    initParticles();

    function handleMouseMove(e: MouseEvent) {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    }

    function handleResize() {
      resize();
      initParticles();
    }

    function handleVisibility() {
      isVisibleRef.current = document.visibilityState === 'visible';
    }

    function animate() {
      if (!isVisibleRef.current) {
        rafRef.current = requestAnimationFrame(animate);
        return;
      }

      ctx!.clearRect(0, 0, w, h);
      const particles = particlesRef.current;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const maxDist = 120;
      const maxDistSq = maxDist * maxDist;

      // Update particles
      for (const p of particles) {
        const dMouseX = p.x - mx;
        const dMouseY = p.y - my;
        const dMouseSq = dMouseX * dMouseX + dMouseY * dMouseY;

        let speedMultiplier = 1;
        let targetR = p.baseR;

        if (dMouseSq < maxDistSq) {
          const dMouse = Math.sqrt(dMouseSq);
          speedMultiplier = 0.3;
          if (dMouse < 60) {
            targetR = p.baseR * 2;
          }
        }

        p.x += p.vx * speedMultiplier;
        p.y += p.vy * speedMultiplier;
        p.r += (targetR - p.r) * 0.1;

        // Bounce off edges
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        p.x = Math.max(0, Math.min(w, p.x));
        p.y = Math.max(0, Math.min(h, p.y));
      }

      // Draw lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const lineAlpha = (1 - dist / maxDist) * 0.15;
            ctx!.beginPath();
            ctx!.moveTo(p1.x, p1.y);
            ctx!.lineTo(p2.x, p2.y);
            ctx!.strokeStyle = `rgba(150, 160, 180, ${lineAlpha})`;
            ctx!.lineWidth = 0.8;
            ctx!.stroke();
          }
        }
      }

      // Draw particles
      for (const p of particles) {
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx!.fill();
      }

      rafRef.current = requestAnimationFrame(animate);
    }

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
