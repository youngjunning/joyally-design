'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { isSceneTheme, lakeFinishes, defaultLakeFinish, sceneThemes, type SceneTheme } from '../scene-theme';
import { isLakeFinish, type LakeFinish } from '../lake-appearance';
import { colorScale, photoPalettes } from './photo-palettes';

type ColorRole = { name: string; role: string; variable: `--${string}`; scope?: 'component' };
type RoleGroup = { name: string; detail: string; roles: readonly ColorRole[] };

const roleGroups: readonly RoleGroup[] = [
  { name: '页面与阅读', detail: '画布、文字与基础分隔', roles: [
    { name: '页面背景', role: '画布与留白', variable: '--jyd-bg' },
    { name: '内容表面', role: '阅读区域', variable: '--jyd-surface' },
    { name: '正文文字', role: '标题与主要信息', variable: '--jyd-ink' },
    { name: '辅助文字', role: '说明与次级信息', variable: '--jyd-muted' },
    { name: '页面边界', role: '分隔与轮廓', variable: '--jyd-line' },
    { name: '弱化表面', role: '低强调内容区', variable: '--muted' },
    { name: '弱化文字', role: '组件次级信息', variable: '--muted-foreground' },
  ] },
  { name: '操作与输入', detail: '主次按钮、选中、焦点与输入', roles: [
    { name: '页面强调色', role: '标题强调与文字链接', variable: '--jyd-lake' },
    { name: '页面强调色悬停', role: '文字链接反馈', variable: '--jyd-lake-dark' },
    { name: '主色表面', role: '组件基础色 primary', variable: '--primary' },
    { name: '主色文字', role: '主色表面上的前景', variable: '--primary-foreground' },
    { name: '次操作', role: '次按钮背景', variable: '--secondary' },
    { name: '次操作文字', role: '次按钮前景', variable: '--secondary-foreground' },
    { name: '强调表面', role: '选中与悬停', variable: '--accent' },
    { name: '强调文字', role: '强调表面前景', variable: '--accent-foreground' },
    { name: '焦点环', role: '键盘定位', variable: '--ring' },
    { name: '输入边界', role: '输入框轮廓', variable: '--input' },
  ] },
  { name: '容器与浮层', detail: '卡片、菜单和弹出内容', roles: [
    { name: '卡片表面', role: '组件内容容器', variable: '--card' },
    { name: '卡片文字', role: '卡片内主要信息', variable: '--card-foreground' },
    { name: '浮层表面', role: '菜单与弹出层', variable: '--popover' },
    { name: '浮层文字', role: '弹出层前景', variable: '--popover-foreground' },
    { name: '组件边界', role: '卡片与控件轮廓', variable: '--border' },
  ] },
  { name: '侧栏与导航', detail: '侧栏底色、选中项和焦点', roles: [
    { name: '侧栏表面', role: '导航容器', variable: '--sidebar' },
    { name: '侧栏文字', role: '导航内容', variable: '--sidebar-foreground' },
    { name: '侧栏主操作', role: '主要导航动作', variable: '--sidebar-primary' },
    { name: '侧栏主操作文字', role: '主要导航前景', variable: '--sidebar-primary-foreground' },
    { name: '侧栏强调', role: '选中与悬停', variable: '--sidebar-accent' },
    { name: '侧栏强调文字', role: '选中项前景', variable: '--sidebar-accent-foreground' },
    { name: '侧栏边界', role: '导航分隔', variable: '--sidebar-border' },
    { name: '侧栏焦点环', role: '键盘定位', variable: '--sidebar-ring' },
  ] },
  { name: '数据与反馈', detail: '组件画廊中的危险操作与图表系列', roles: [
    { name: '危险操作', role: '删除与破坏性动作', variable: '--destructive', scope: 'component' },
    { name: '图表 1', role: '第一数据系列', variable: '--chart-1', scope: 'component' },
    { name: '图表 2', role: '第二数据系列', variable: '--chart-2', scope: 'component' },
    { name: '图表 3', role: '第三数据系列', variable: '--chart-3', scope: 'component' },
    { name: '图表 4', role: '第四数据系列', variable: '--chart-4', scope: 'component' },
    { name: '图表 5', role: '第五数据系列', variable: '--chart-5', scope: 'component' },
  ] },
  { name: '功能状态', detail: '提示组件实际使用的成功、警告、错误与信息角色', roles: [
    { name: '成功文字', role: '成功反馈前景', variable: '--jyd-alias-success', scope: 'component' },
    { name: '成功表面', role: '成功反馈背景', variable: '--jyd-map-success-bg', scope: 'component' },
    { name: '警告文字', role: '警告反馈前景', variable: '--jyd-alias-warning', scope: 'component' },
    { name: '警告表面', role: '警告反馈背景', variable: '--jyd-map-warning-bg', scope: 'component' },
    { name: '错误文字', role: '错误反馈前景', variable: '--jyd-alias-error', scope: 'component' },
    { name: '错误表面', role: '错误反馈背景', variable: '--jyd-map-error-bg', scope: 'component' },
    { name: '信息文字', role: '信息反馈前景', variable: '--jyd-alias-info', scope: 'component' },
    { name: '信息表面', role: '信息反馈背景', variable: '--jyd-map-info-bg', scope: 'component' },
  ] },
  { name: '组件状态', detail: '按钮、输入、表格与弹窗消费的组件取值', roles: [
    { name: '按钮默认', role: 'Button 主操作背景', variable: '--jyd-button-bg', scope: 'component' },
    { name: '按钮文字', role: 'Button 主操作前景', variable: '--jyd-button-fg', scope: 'component' },
    { name: '按钮悬停', role: 'Button hover 背景', variable: '--jyd-button-bg-hover', scope: 'component' },
    { name: '按钮按下', role: 'Button active 背景', variable: '--jyd-button-bg-active', scope: 'component' },
    { name: '输入焦点', role: 'Input focus 边界', variable: '--jyd-input-focus', scope: 'component' },
    { name: '输入错误', role: 'Input error 边界', variable: '--jyd-input-error', scope: 'component' },
    { name: '表格悬停', role: 'Table hover 背景', variable: '--jyd-table-hover', scope: 'component' },
    { name: '弹窗表面', role: 'Dialog 内容背景', variable: '--jyd-dialog-bg', scope: 'component' },
  ] },
];

const roles = roleGroups.flatMap(group => group.roles);

type Palette = { theme: SceneTheme; finish: LakeFinish; mode: 'light' | 'dark'; values: Record<string, string> };

const initialPalette: Palette = {
  theme: 'sparse-grove',
  mode: 'light',
  finish: defaultLakeFinish,
  values: {},
};

export default function ThemeTokens() {
  const [palette, setPalette] = useState(initialPalette);
  const themeName = sceneThemes.find(theme => theme.id === palette.theme)?.label ?? sceneThemes[0].label;

  useEffect(() => {
    const site = document.querySelector('.jyd-site');
    if (!site) return;
    const sync = () => {
      const scene = site.getAttribute('data-scene');
      const theme = isSceneTheme(scene) ? scene : 'sparse-grove';
      const mode = site.getAttribute('data-mode') === 'dark' ? 'dark' : 'light';
      const savedFinish = site.getAttribute('data-finish');
      const finish = isLakeFinish(savedFinish) ? savedFinish : defaultLakeFinish;
      const probe = document.querySelector<HTMLElement>('.jyd-token-probe');
      probe?.setAttribute('data-scene', theme);
      probe?.setAttribute('data-mode', mode);
      if (theme === 'sparse-grove') probe?.setAttribute('data-finish', finish);
      else probe?.removeAttribute('data-finish');
      const siteStyles = getComputedStyle(site);
      const componentStyles = probe ? getComputedStyle(probe) : siteStyles;
      setPalette({
        theme,
        mode,
        finish,
        values: Object.fromEntries(roles.map(role => {
          const styles = role.scope === 'component' ? componentStyles : siteStyles;
          const color = styles.getPropertyValue(role.variable).trim();
          return [role.variable, color.startsWith('#') ? color.toUpperCase() : color];
        })),
      });
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(site, { attributes: true, attributeFilter: ['data-scene', 'data-mode', 'data-finish'] });
    return () => observer.disconnect();
  }, []);

  return <>
    <section className="jyd-doc-section jyd-layer-section jyd-themed-layer"><div><span className="jyd-overline">TOKEN ARCHITECTURE</span><h2>从主题取值到语义</h2><p>参照 <a href="https://ant.design/docs/react/customize-theme/" target="_blank" rel="noreferrer">Ant Design 的分层体系</a>，青山湖组件画廊已用明确的浅深色 Seed，经状态 Map、通用 Alias 到 Button、Input、Alert、Table、Dialog 的实际取值。其余主题继续沿用现有色值接入同一组件角色；参考色阶尚未逐项映射为运行时 Seed。</p></div><div className="jyd-layer-diagram"><div><b>Seed</b><span>青山湖浅深色基础值</span></div><div><b>Map</b><span>悬停、按下与功能状态表面</span></div><div><b>Alias</b><span>操作、文字、边界与反馈</span></div><div><b>Component</b><span>按钮、输入、提示、表格、弹窗</span></div></div></section>
    <section className="jyd-doc-section jyd-photo-palette"><div className="jyd-section-head"><div><span className="jyd-overline">THEME PALETTE / 主题色阶</span><h2>{themeName}的五组参考色</h2></div><p>{palette.theme === 'sparse-grove' ? <>从<Link href="/themes/#jyd-album">青山湖四季实拍</Link>提炼新叶、树冠、秋杉和冬雾，再用湖青串起操作与选中态。</> : <>每组颜色对应一条<Link href="/themes/">主题线索</Link>。</>}各组以第 06 阶为基准，组件用色见下方的实际取值。</p></div><div className="jyd-palette-families">{photoPalettes[palette.theme].map(family => <div className="jyd-palette-family" key={family.name}><div className="jyd-palette-family-head"><strong>{family.name}</strong><code>{family.anchor}</code></div><div className="jyd-palette-steps">{colorScale(family.anchor).map((hex, index) => <div className="jyd-palette-step" key={index}><span className="jyd-palette-chip" style={{ backgroundColor: hex }} /><span className="jyd-palette-step-index">{String(index + 1).padStart(2, '0')}</span><code>{hex}</code></div>)}</div></div>)}</div></section>
    <section className="jyd-doc-section jyd-themed-tokens"><div className="jyd-section-head"><div><span className="jyd-overline">LIVE TOKENS / 当前主题取值</span><h2>颜色进入页面之后。</h2></div><p>正在显示{themeName} · {palette.mode === 'dark' ? '深色' : '浅色'}{palette.theme === 'sparse-grove' && ' · ' + lakeFinishes[palette.finish]}的 {roles.length} 个已接入取值，按使用场景分组。它们包含不同层级的别名和重复色值；切换主题、明暗或材质后同步更新。</p></div><div className="jyd-token-probe jyd-gallery" data-scene={palette.theme} data-mode={palette.mode} data-finish={palette.theme === 'sparse-grove' ? palette.finish : undefined} aria-hidden="true" /><div className="jyd-token-groups">{roleGroups.map(group => <div className="jyd-token-group" key={group.name}><div className="jyd-token-group-head"><h3>{group.name}</h3><p>{group.detail}</p></div><div className="jyd-color-grid">{group.roles.map(role => <div className="jyd-color-card" key={role.variable} data-token={role.variable}><div className="jyd-color-swatch" style={{ background: role.scope === 'component' ? palette.values[role.variable] : `var(${role.variable})` }} /><div><strong>{role.name}</strong><span>{role.role}</span><code>{palette.values[role.variable] || '…'}</code></div></div>)}</div></div>)}</div></section>
  </>;
}
