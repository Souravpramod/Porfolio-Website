import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

const NODE_COUNT_MOBILE = 22;
const NODE_COUNT_DESKTOP = 34;
const CONNECT_DIST = 130;
const BOX = { x: 0.18, y: 0.26, w: 0.52, h: 0.42 }; // bounding box in fractional coords
const COLORS = {
  dark: {
    node: '94, 234, 212',
    link: '148, 163, 184',
    drift: '100, 116, 139',
    box: '94, 234, 212',
    scan: '94, 234, 212',
  },
  light: {
    node: '13, 148, 136',
    link: '100, 116, 139',
    drift: '148, 163, 184',
    box: '13, 148, 136',
    scan: '13, 148, 136',
  },
};

/**
 * Subtle "detection" visualisation: drifting feature points connected by faint
 * lines, one highlighted bounding box with a corner-bracket treatment, and a
 * slow horizontal scanline. Fully static when prefers-reduced-motion is set.
 */
export default function HeroCanvas({ theme = 'dark', className = '' }) {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const nodes = [];
    const count = window.innerWidth < 720 ? NODE_COUNT_MOBILE : NODE_COUNT_DESKTOP;

    const rand = (a, b) => a + Math.random() * (b - a);

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seedNodes() {
      nodes.length = 0;
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: rand(-0.12, 0.12),
          vy: rand(-0.12, 0.12),
          r: rand(1.1, 2.4),
          inBox: Math.random() < 0.45,
        });
      }
    }

    function drawStatic(t) {
      // scanline parked at a calm position
      paint(t);
    }

    function paint(t) {
      const c = COLORS[themeRef.current] || COLORS.dark;
      ctx.clearRect(0, 0, width, height);

      // links
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.hypot(dx, dy);
          if (d < CONNECT_DIST) {
            const alpha = (1 - d / CONNECT_DIST) * (themeRef.current === 'light' ? 0.14 : 0.18);
            ctx.strokeStyle = `rgba(${c.link}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // nodes
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.inBox
          ? `rgba(${c.node}, 0.9)`
          : `rgba(${c.drift}, ${themeRef.current === 'light' ? 0.5 : 0.55})`;
        ctx.fill();
      }

      // bounding box
      const bx = BOX.x * width;
      const by = BOX.y * height;
      const bw = BOX.w * width;
      const bh = BOX.h * height;
      const L = Math.min(bw, bh) * 0.16;

      ctx.strokeStyle = `rgba(${c.box}, 0.85)`;
      ctx.lineWidth = 1.5;
      // full box faint
      ctx.strokeStyle = `rgba(${c.box}, 0.28)`;
      ctx.strokeRect(bx, by, bw, bh);
      // corner brackets strong
      ctx.strokeStyle = `rgba(${c.box}, 0.95)`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      // top-left
      ctx.moveTo(bx, by + L); ctx.lineTo(bx, by); ctx.lineTo(bx + L, by);
      // top-right
      ctx.moveTo(bx + bw - L, by); ctx.lineTo(bx + bw, by); ctx.lineTo(bx + bw, by + L);
      // bottom-right
      ctx.moveTo(bx + bw, by + bh - L); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw - L, by + bh);
      // bottom-left
      ctx.moveTo(bx + L, by + bh); ctx.lineTo(bx, by + bh); ctx.lineTo(bx, by + bh - L);
      ctx.stroke();

      // label
      ctx.font = '500 11px "JetBrains Mono", monospace';
      ctx.fillStyle = `rgba(${c.box}, 0.95)`;
      ctx.fillText('confidence 0.98', bx, Math.max(by - 8, 12));

      // scanline
      if (!reducedMotion) {
        const scanY = ((t / 60) % (height + 80)) - 40;
        const grad = ctx.createLinearGradient(0, scanY - 1, 0, scanY + 1);
        grad.addColorStop(0, `rgba(${c.scan}, 0)`);
        grad.addColorStop(0.5, `rgba(${c.scan}, 0.30)`);
        grad.addColorStop(1, `rgba(${c.scan}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, scanY - 1, width, 2.4);
      }
    }

    function tick(t) {
      // drift nodes
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }
      paint(t);
      raf = requestAnimationFrame(tick);
    }

    resize();
    seedNodes();

    if (reducedMotion) {
      paint(42000); // single static frame, scanline parked
    } else {
      raf = requestAnimationFrame(tick);
    }

    const ro = new ResizeObserver(() => {
      resize();
      seedNodes();
      if (reducedMotion) paint(42000);
    });
    ro.observe(canvas.parentElement);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className={`hero-canvas ${className}`} aria-hidden="true" />;
}
