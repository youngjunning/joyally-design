'use client';

import { applySceneTheme, lakeFinishes } from '../scene-theme';
import { applyLakeFinish, useLakeAppearance, type LakeFinish } from '../lake-appearance';
import { transitionAppearance } from '../appearance-transition';

export default function LakeSample({ finish, caption }: { finish: LakeFinish; caption: string }) {
  const appearance = useLakeAppearance();
  const current = appearance.active && appearance.finish === finish;
  const action = current ? '正在使用' : '在本站试用';
  function apply() {
    if (current) return;
    transitionAppearance(() => {
      applyLakeFinish(finish);
      if (!appearance.active) applySceneTheme('sparse-grove');
    });
  }
  return <div className="jyd-material-stage" data-joyally-theme="qingshan-lake" data-mode={appearance.mode} data-finish={finish}>
    <span className="jyd-material-stage-number">{caption}</span>
    <div className="lake-sample" data-lake="chrome">
      <span>青山湖 · {lakeFinishes[finish]}</span>
      <button type="button" data-lake="action" aria-pressed={current} onClick={apply}
        aria-label={action + '，青山湖' + lakeFinishes[finish]}>{action}</button>
    </div>
  </div>;
}
