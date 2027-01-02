'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/joyally/ui/button';
import { Slider } from '@/components/joyally/ui/slider';

type Body = { x: number; y: number; vx: number; vy: number; r: number; angle: number; kind: number };
type World = { bodies: Body[]; width: number; height: number; held: Body | null; pointer: { x: number; y: number } };
const shapeColors = ['#f47b25', '#e9404b', '#8b55ee', '#f4a12f', '#e94898', '#397af0', '#55bfa7', '#9b7754', '#57c976'];

// Decorative silhouettes use approximate circular contacts, independent of their outline.
function step(w: World, dt: number) {
  for (const b of w.bodies) {
    if (b === w.held) continue;
    b.vy += 850 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
    b.angle += b.vx * dt / 140; b.vx *= Math.exp(-0.7 * dt);
    if (b.x < b.r || b.x > w.width - b.r) b.vx *= -0.6;
    if (b.y > w.height - b.r) {
      b.vy = Math.abs(b.vy) < 25 ? 0 : -Math.abs(b.vy) * 0.4;
      b.vx *= 0.93;
    }
  }
  for (let pass = 0; pass < 4; pass++) {
    for (let i = 0; i < w.bodies.length; i++) for (let j = i + 1; j < w.bodies.length; j++) {
      const a = w.bodies[i], b = w.bodies[j], dx = b.x - a.x, dy = b.y - a.y;
      const d = Math.hypot(dx, dy), overlap = a.r + b.r - d;
      if (overlap <= 0) continue;
      const nx = d > 0.001 ? dx / d : 1, ny = d > 0.001 ? dy / d : 0;
      const wa = a === w.held ? 0 : b === w.held ? 1 : 0.5, wb = b === w.held ? 0 : a === w.held ? 1 : 0.5;
      a.x -= nx * overlap * wa; a.y -= ny * overlap * wa;
      b.x += nx * overlap * wb; b.y += ny * overlap * wb;
      const speed = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      if (speed < 0) {
        a.vx += nx * speed * 1.3 * wa; a.vy += ny * speed * 1.3 * wa;
        b.vx -= nx * speed * 1.3 * wb; b.vy -= ny * speed * 1.3 * wb;
      }
    }
    for (const b of w.bodies) if (b !== w.held) {
      b.x = Math.max(b.r, Math.min(w.width - b.r, b.x));
      b.y = Math.min(w.height - b.r, b.y);
    }
  }
}

function outline(c: CanvasRenderingContext2D, kind: number, r: number) {
  c.beginPath();
  if (kind === 0) c.arc(0, 0, r * 0.9, 0, Math.PI * 2);
  else if (kind === 1) c.roundRect(-r * 0.8, -r * 0.8, r * 1.6, r * 1.6, r * 0.35);
  else if (kind === 2) c.ellipse(0, 0, r * 0.65, r * 0.95, -0.3, 0, Math.PI * 2);
  else if (kind === 3) {
    c.moveTo(0, -r * 0.95);
    c.bezierCurveTo(r * 1.2, r * 0.25, r * 0.7, r * 0.85, 0, r * 0.85);
    c.bezierCurveTo(-r * 0.7, r * 0.85, -r * 1.2, r * 0.25, 0, -r * 0.95);
  } else {
    for (let i = 0; i <= 80; i++) {
      const t = i / 80 * Math.PI * 2, radius = r * (0.76 + 0.16 * Math.cos(t * (kind === 4 ? 5 : 3)));
      const x = Math.cos(t) * radius, y = Math.sin(t) * radius;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.closePath();
  }
}

export default function ShapePhysics() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const worldRef = useRef<World | null>(null);
  const startRef = useRef<(() => void) | null>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [count, setCount] = useState([18]);
  const [generation, setGeneration] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current, c = canvas?.getContext('2d');
    if (!canvas || !c) return;
    const w: World = { bodies: [], width: 0, height: 0, held: null, pointer: { x: 0, y: 0 } };
    worldRef.current = w;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let still = preference.matches;
    setReduced(still);
    const reset = () => {
      const r = Math.min(34, Math.max(18, w.width / 12));
      const columns = Math.max(2, Math.floor(w.width / (r * 2.3)));
      w.held = null;
      w.bodies = Array.from({ length: count[0] }, (_, i) => ({
        x: r * 1.2 + (i % columns) * (w.width - r * 2.4) / (columns - 1),
        y: -r - Math.floor(i / columns) * r * 2.6,
        vx: Math.sin(i * 2.4) * 35, vy: 0, r, angle: Math.sin(i) * 0.3, kind: i % 6,
      }));
      if (still || pausedRef.current) for (let i = 0; i < 600; i++) step(w, 1 / 120);
    };
    let frame = 0, previous = 0, inView = false;
    const start = () => {
      if (inView && !document.hidden && !frame) frame = requestAnimationFrame(draw);
    };
    startRef.current = start;
    const resize = () => {
      w.width = canvas.clientWidth; w.height = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(w.width * ratio); canvas.height = Math.round(w.height * ratio);
      c.setTransform(ratio, 0, 0, ratio, 0, 0); reset(); start();
    };
    const motion = () => { still = preference.matches; setReduced(still); reset(); start(); };
    const observer = new ResizeObserver(resize); observer.observe(canvas);
    preference.addEventListener('change', motion);
    const visibility = () => {
      if (document.hidden) { cancelAnimationFrame(frame); frame = 0; }
      else { previous = 0; start(); }
    };
    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) { cancelAnimationFrame(frame); frame = 0; }
      else { previous = 0; start(); }
    }, { rootMargin: '200px' });
    intersection.observe(canvas);
    document.addEventListener('visibilitychange', visibility);
    const draw = (time: number) => {
      frame = 0;
      const dt = Math.min((time - (previous || time)) / 1000, 1 / 30); previous = time;
      if (!pausedRef.current && !still) { step(w, dt / 2); step(w, dt / 2); }
      c.clearRect(0, 0, w.width, w.height);
      for (const [i, b] of w.bodies.entries()) {
        c.save(); c.translate(b.x, b.y); c.rotate(b.angle); outline(c, b.kind, b.r);
        c.fillStyle = shapeColors[i % shapeColors.length];
        c.shadowColor = 'rgba(0,0,0,0.14)'; c.shadowBlur = 9; c.shadowOffsetY = 4;
        c.fill(); c.shadowColor = 'transparent';
        for (const side of [-1, 1]) {
          c.beginPath(); c.ellipse(side * b.r * 0.23, -2, 4.5, 6, 0, 0, Math.PI * 2);
          c.fillStyle = '#fff'; c.fill();
          c.beginPath(); c.arc(side * b.r * 0.23 + Math.max(-2, Math.min(2, (w.pointer.x - b.x) / 100)), -2 + Math.max(-2, Math.min(2, (w.pointer.y - b.y) / 100)), 2, 0, Math.PI * 2);
          c.fillStyle = '#283b39'; c.fill();
        }
        c.restore();
      }
      if (!pausedRef.current && !still) start();
    };
    return () => { cancelAnimationFrame(frame); observer.disconnect(); intersection.disconnect(); document.removeEventListener('visibilitychange', visibility); preference.removeEventListener('change', motion); startRef.current = null; worldRef.current = null; };
  }, [count, generation]);

  return <section id="shape-physics" className="jyd-shape-physics" aria-labelledby="shape-physics-title">
    <div className="jyd-shape-physics-heading"><div><span className="jyd-overline">JOYALLY MOTION / 物理动效</span><h2 id="shape-physics-title">Shape Physics · 灵动小物</h2><p>圆石、软方、花瓣与水滴轻轻落入画面。拖住一个，再松手，看它们碰撞、聚拢；彩色小物为画面增添活力。</p></div></div>
    <div className="jyd-shape-physics-controls">
      <Button variant="outline" disabled={reduced} onClick={() => { pausedRef.current = !paused; setPaused(!paused); startRef.current?.(); }}>{paused ? <Play /> : <Pause />}{paused ? '继续' : '暂停'}</Button>
      <Button variant="outline" onClick={() => setGeneration(value => value + 1)}><RotateCcw />重新摆放</Button>
      <div className="jyd-shape-physics-count"><label id="shape-count-label">小物数量 <output>{count[0]}</output></label><Slider aria-labelledby="shape-count-label" min={6} max={30} step={6} value={count} onValueChange={value => setCount(Array.isArray(value) ? [...value] : [value])} /></div>
    </div>
    <canvas ref={canvasRef} className="jyd-shape-physics-canvas" role="img" aria-label="Joyally 小物物理画布；鼠标或触控可拖拽，数量与重新摆放支持键盘操作。"
      onPointerDown={event => {
        const w = worldRef.current; if (!w || pausedRef.current) return;
        const box = event.currentTarget.getBoundingClientRect(), x = event.clientX - box.left, y = event.clientY - box.top;
        w.held = [...w.bodies].reverse().find(b => Math.hypot(x - b.x, y - b.y) < b.r) || null;
        if (w.held) { w.held.vx = 0; w.held.vy = 0; event.currentTarget.setPointerCapture(event.pointerId); }
      }}
      onPointerMove={event => {
        const w = worldRef.current; if (!w) return;
        const box = event.currentTarget.getBoundingClientRect(), x = event.clientX - box.left, y = event.clientY - box.top;
        w.pointer = { x, y };
        if (w.held && !pausedRef.current) {
          const b = w.held, nx = Math.max(b.r, Math.min(w.width - b.r, x)), ny = Math.max(b.r, Math.min(w.height - b.r, y));
          b.vx = Math.max(-800, Math.min(800, (nx - b.x) * 30)); b.vy = Math.max(-800, Math.min(800, (ny - b.y) * 30));
          b.x = nx; b.y = ny;
        }
      }}
      onPointerUp={event => { if (worldRef.current) worldRef.current.held = null; if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId); }}
      onLostPointerCapture={() => { if (worldRef.current) worldRef.current.held = null; }}
      onPointerCancel={() => { if (worldRef.current) worldRef.current.held = null; }}
    />
    <p className="jyd-shape-physics-credit">{reduced ? '已遵循减少动态效果偏好，展示静态摆放。' : '拖拽抛掷 · 暂停可停住画面。'} 创意参考 <a href="https://reactdrops.dev/components/background/shape-physics" target="_blank" rel="noopener noreferrer">ReactDrops Shape Physics ↗</a>；Joyally 独立实现，使用二维近似碰撞。</p>
  </section>;
}
