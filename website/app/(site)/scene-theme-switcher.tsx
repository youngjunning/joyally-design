'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, Palette } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/joyally/ui/dropdown-menu';
import { applySceneTheme, isSceneTheme, lakeFinishes, restoreSceneTheme, sceneThemeKey, sceneThemes, type SceneTheme } from './scene-theme';
import { applyLakeFinish, isLakeFinish, restoreLakeFinish, useLakeAppearance } from './lake-appearance';
import { transitionAppearance } from './appearance-transition';

const themeImages: Partial<Record<SceneTheme, string>> = {
  'sparse-grove': '/references/qingshan-lake/research-06.jpg',
  'long-bridge': '/references/west-lake/west-lake-aerial.jpg',
  'framed-court': '/references/suzhou-gardens/garden-pavilion.jpg',
  'coral-atoll': '/references/maldives/island-aerial.jpg',
  'alpine-snow': '/references/alpine-snow-mountains/eiger-moench-jungfrau-distant.jpg',
  'fashion-tweed': '/illustrations/chanel-camellia.webp',
  'british-heritage': '/illustrations/british-library.webp',
  'orbital-horizon': '/references/space/research-03.jpg',
};

export default function SceneThemeSwitcher() {
  const { mode, finish } = useLakeAppearance();
  const [theme, setTheme] = useState<SceneTheme>('sparse-grove');
  const currentTheme = sceneThemes.find(item => item.id === theme) ?? sceneThemes[0];

  useEffect(() => {
    const site = document.querySelector('.jyd-site');
    if (!site) return;
    restoreLakeFinish();
    try {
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
    <DropdownMenuContent align="end" sideOffset={10} collisionPadding={12} className="jyd-theme-menu"
      data-joyally-theme={theme === 'sparse-grove' ? 'qingshan-lake' : undefined}
      data-mode={mode} data-finish={theme === 'sparse-grove' ? finish : undefined}>
      {theme === 'sparse-grove' && <>
        <div className="jyd-theme-menu-head">青山湖材质</div>
        <DropdownMenuRadioGroup aria-label="青山湖材质" className="jyd-finishes" value={finish} onValueChange={value => {
          if (isLakeFinish(value)) applyLakeFinish(value);
        }}>
          {Object.entries(lakeFinishes).map(([value, label]) =>
            <DropdownMenuRadioItem key={value} value={value}>
              <span className="jyd-finish-swatch" data-joyally-theme="qingshan-lake" data-mode={mode} data-finish={value} aria-hidden="true" />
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

          </DropdownMenuRadioItem>;
        })}
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>;
}
