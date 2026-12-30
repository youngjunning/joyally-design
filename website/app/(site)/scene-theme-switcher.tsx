'use client';

import { useEffect, useState } from 'react';
import { Check, ChevronDown, Palette } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/joyally/ui/dropdown-menu';
import { applySceneTheme, defaultLakeFinish, isSceneTheme, lakeFinishes, restoreSceneTheme, sceneThemeKey, sceneThemes, type SceneTheme } from './scene-theme';
import { transitionAppearance } from './appearance-transition';

const themeImages: Partial<Record<SceneTheme, string>> = {
  'sparse-grove': '/references/qingshan-lake/research-03.jpg',
  'long-bridge': '/references/west-lake/west-lake-aerial.jpg',
  'framed-court': '/references/suzhou-gardens/garden-pavilion.jpg',
  'coral-atoll': '/references/maldives/island-aerial.jpg',
  'alpine-snow': '/references/alpine-snow-mountains/eiger-moench-jungfrau-distant.jpg',
  'fashion-tweed': '/illustrations/chanel-camellia.webp',
  'british-heritage': '/illustrations/british-library.webp',
  'orbital-horizon': '/references/space/research-03.jpg',
};

const finishKey = 'joyally-design-qingshan-finish';

export default function SceneThemeSwitcher() {
  const [finish, setFinish] = useState<string>(defaultLakeFinish);
  const [theme, setTheme] = useState<SceneTheme>('sparse-grove');
  const currentTheme = sceneThemes.find(item => item.id === theme) ?? sceneThemes[0];

  useEffect(() => {
    const site = document.querySelector('.jyd-site');
    if (!site) return;
    try {
      const savedFinish = window.localStorage.getItem(finishKey);
      if (savedFinish && Object.hasOwn(lakeFinishes, savedFinish)) {
        setFinish(savedFinish);
        site.setAttribute('data-finish', savedFinish);
      }
      const restored = restoreSceneTheme(window.localStorage.getItem(sceneThemeKey));
      if (restored) applySceneTheme(restored);
    } catch {
      // The default scene remains available.
    }
    const sync = () => {
      const next = site.getAttribute('data-scene');
      if (isSceneTheme(next)) setTheme(next);
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(site, { attributes: true, attributeFilter: ['data-scene'] });
    return () => observer.disconnect();
  }, []);

  return <DropdownMenu>
    <DropdownMenuTrigger className="jyd-scene-trigger" aria-label={`选择视觉主题，当前为${currentTheme.label}`}>
      <span className={`jyd-scene-trigger-mark jyd-scene-art-${theme}`} aria-hidden="true" />
      <span className="jyd-scene-trigger-copy"><small>视觉主题</small><strong>{currentTheme.label}</strong></span>
      <ChevronDown className="jyd-scene-trigger-chevron" size={15} aria-hidden="true" />
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" sideOffset={10} collisionPadding={12} className="jyd-theme-menu">
      {theme === 'sparse-grove' && <>
        <div className="jyd-theme-menu-head">青山湖材质</div>
        <DropdownMenuRadioGroup aria-label="青山湖材质" className="jyd-finishes" value={finish} onValueChange={value => {
          setFinish(value);
          document.querySelector('.jyd-site')?.setAttribute('data-finish', value);
          try { window.localStorage.setItem(finishKey, value); } catch { /* Session only. */ }
        }}>
          {Object.entries(lakeFinishes).map(([value, label]) =>
            <DropdownMenuRadioItem key={value} value={value}>
              <span className="jyd-finish-swatch" data-joyally-theme="qingshan-lake" data-finish={value} aria-hidden="true" />
              {label}
            </DropdownMenuRadioItem>
          )}
        </DropdownMenuRadioGroup>
      </>}
      <div className="jyd-theme-menu-head"><span><Palette size={15} aria-hidden="true" /> 视觉主题</span></div>
      <DropdownMenuRadioGroup value={theme} onValueChange={value => { if (isSceneTheme(value) && value !== theme) transitionAppearance(() => applySceneTheme(value)); }}>
        {sceneThemes.map(item => {
          const image = themeImages[item.id];
          return <DropdownMenuRadioItem key={item.id} value={item.id} className="jyd-theme-option">
            <span className={`jyd-theme-option-image jyd-scene-art-${item.id}`} style={image ? { backgroundImage: `url(${image})` } : undefined} aria-hidden="true" />
            <span className="jyd-theme-option-copy"><strong>{item.label}</strong><small>{item.description}</small><span className="jyd-theme-option-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</span></span>
            <Check className="jyd-theme-option-check" size={16} aria-hidden="true" />
          </DropdownMenuRadioItem>;
        })}
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>;
}
