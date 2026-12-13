'use client';

import { useEffect, useRef } from 'react';

export default function HeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    let inView = false;
    function updateMotion() {
      scene?.toggleAttribute('data-motion', inView && document.visibilityState === 'visible');
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateMotion();
    });
    observer.observe(scene);
    document.addEventListener('visibilitychange', updateMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updateMotion);
    };
  }, []);

  return (
    <div ref={sceneRef} className="jyd-hero-aura" aria-hidden="true">
      <div className="jyd-sky-light">
        <span className="jyd-hero-glow" /><span className="jyd-sun-disc" />
        <svg className="jyd-hero-clouds" viewBox="0 0 520 240" preserveAspectRatio="xMidYMid meet">
          <path d="M18 132h156c23 0 36-12 36-29 0-18-14-31-32-31-7-29-31-47-60-47-31 0-55 19-63 46-22 1-38 17-38 37 0 9 2 17 1 24Z" />
          <path d="M243 183h231c20 0 30-13 30-28 0-16-12-27-28-28-7-22-27-38-52-38-24 0-44 14-52 34-17-9-36-3-46 13-23-2-43 14-43 35 0 4 0 8 1 12Z" />
        </svg>
      </div>
      <div className="jyd-sky-dark">
        <svg className="jyd-night-sky" viewBox="0 0 420 320" preserveAspectRatio="xMidYMid meet">
          <path className="jyd-moon" d="M262 54a61 61 0 1 0 67 98 68 68 0 1 1-67-98Z" />
          <path className="jyd-star jyd-star-one" d="M93 46v19m-9.5-9.5h19" />
          <path className="jyd-star jyd-star-two" d="M362 82v13m-6.5-6.5h13" />
          <path className="jyd-star jyd-star-three" d="M168 177v15m-7.5-7.5h15" />
          <circle className="jyd-star-dot" cx="139" cy="96" r="2" /><circle className="jyd-star-dot" cx="368" cy="178" r="2.5" /><circle className="jyd-star-dot" cx="67" cy="204" r="2" /><circle className="jyd-star-dot" cx="308" cy="232" r="1.5" />
        </svg>
      </div>
      <svg viewBox="0 0 1100 460" preserveAspectRatio="none">
        <defs>
          <linearGradient id="jyd-foreground-water">
            <stop className="jyd-water-stop-start" stopColor="#8cbab2" />
            <stop className="jyd-water-stop-end" offset="100%" stopColor="#326f6d" />
          </linearGradient>
        </defs>
        <path className="jyd-hero-ridge" d="M0 348 C132 313 213 328 336 327 C506 325 582 278 677 223 C802 151 879 199 953 267 C1011 319 1055 302 1100 278 V460 H0Z" fill="#dce9e4" />
        <path className="jyd-hero-shore" d="M0 382 C172 353 254 361 389 354 C581 344 701 302 835 287 C949 274 1031 292 1100 321 V460 H0Z" fill="#b5d1cb" />
        <path className="jyd-hero-water" d="M0 414 C178 394 295 411 446 401 C629 387 799 391 937 375 C999 368 1059 365 1100 365 V460 H0Z" fill="#7aaea8" />
        <path className="jyd-hero-foreground" d="M0 440 C230 430 362 436 543 430 C763 422 911 429 1100 416 V460 H0Z" fill="url(#jyd-foreground-water)" />
      </svg>
    </div>
  );
}
