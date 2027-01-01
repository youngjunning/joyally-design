'use client';

import { useEffect, useState } from 'react';
import { defaultLakeFinish, lakeFinishes } from './scene-theme';

export type LakeFinish = keyof typeof lakeFinishes;
const finishKey = 'joyally-design-qingshan-finish';

export function isLakeFinish(value: string | null): value is LakeFinish {
  return !!value && Object.hasOwn(lakeFinishes, value);
}

export function restoreLakeFinish() {
  try {
    const saved = localStorage.getItem(finishKey);
    if (isLakeFinish(saved)) document.querySelector('.jyd-site')?.setAttribute('data-finish', saved);
  } catch { /* The default finish works without storage. */ }
}

export function applyLakeFinish(finish: LakeFinish) {
  document.querySelector('.jyd-site')?.setAttribute('data-finish', finish);
  try { localStorage.setItem(finishKey, finish); } catch { /* Session only. */ }
}

// A portal or nested sample is its own material host. Read the site's current
// attributes, including changes made from another picker on the same page.
export function useLakeAppearance() {
  const [appearance, setAppearance] = useState<{mode: 'light' | 'dark'; finish: LakeFinish; active: boolean}>({
    mode: 'light', finish: defaultLakeFinish, active: true,
  });
  useEffect(() => {
    const site = document.querySelector('.jyd-site');
    if (!site) return;
    const sync = () => {
      const finish = site.getAttribute('data-finish');
      setAppearance({
        active: site.getAttribute('data-scene') === 'sparse-grove',
        mode: site.getAttribute('data-mode') === 'dark' ? 'dark' : 'light',
        finish: isLakeFinish(finish) ? finish : defaultLakeFinish,
      });
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(site, { attributes: true, attributeFilter: ['data-mode', 'data-finish', 'data-scene'] });
    return () => observer.disconnect();
  }, []);
  return appearance;
}
