'use client';
import { useEffect, useRef } from 'react';

export default function Background() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    const cx = cv.getContext('2d');
    let W, H, pts = [], raf;
    const rs = () => {
      W = cv.width = innerWidth; H = cv.height = innerHeight;
      pts = Array.from({ length: Math.min(60, W / 22) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4 }));
    };
    const draw = () => {
      cx.clearRect(0, 0, W, H);
      pts.forEach((p, i) => {
        p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
        cx.fillStyle = '#2563eb'; cx.beginPath(); cx.arc(p.x, p.y, 1.8, 0, 7); cx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 130) { cx.strokeStyle = 'rgba(37,99,235,' + (1 - d / 130) * 0.3 + ')'; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke(); }
        }
      });
      raf = requestAnimationFrame(draw);
    };
    rs(); addEventListener('resize', rs); draw();
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', rs); };
  }, []);
  return <canvas id="bg" ref={ref} aria-hidden="true" />;
}
