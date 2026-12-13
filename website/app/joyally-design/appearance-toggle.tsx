'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { MoonStar, Sun } from 'lucide-react';
import { transitionAppearance } from './appearance-transition';

const storageKey = 'joyally-design-mode';
type Mode = 'light' | 'dark';

function applyMode(next: Mode) {
  document.querySelector('.jyd-site')?.setAttribute('data-mode', next);
  document.documentElement.dataset.mode = next;
  document.documentElement.classList.toggle('dark', next === 'dark');
}

function subscribe(callback: () => void) {
  const site = document.querySelector('.jyd-site');
  if (!site) return () => {};
  const observer = new MutationObserver(callback);
  observer.observe(site, { attributes: true, attributeFilter: ['data-mode'] });
  return () => observer.disconnect();
}

function getMode(): Mode {
  return document.querySelector('.jyd-site')?.getAttribute('data-mode') === 'dark' ? 'dark' : 'light';
}

export default function AppearanceToggle() {
  const mode = useSyncExternalStore(subscribe, getMode, () => 'light' as Mode);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === 'dark' || saved === 'light') {
        applyMode(saved);
      }
    } catch {
      // The switch still works when browser storage is unavailable.
    }
  }, []);

  function toggleMode() {
    const next = mode === 'light' ? 'dark' : 'light';
    transitionAppearance(() => {
      applyMode(next);
      try {
        window.localStorage.setItem(storageKey, next);
      } catch {
        // Keep the current page interactive without persistence.
      }
    });
  }

  return <button className="jyd-mode-toggle" type="button" aria-label={mode === 'light' ? '切换到深色模式' : '切换到浅色模式'} aria-pressed={mode === 'dark'} onClick={toggleMode}>
    {mode === 'light' ? <MoonStar aria-hidden="true" size={17} /> : <Sun aria-hidden="true" size={17} />}
    <span>{mode === 'light' ? 'Dark' : 'Light'}</span>
  </button>;
}
