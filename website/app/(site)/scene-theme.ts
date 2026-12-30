export const sceneThemeKey = 'joyally-design-scene';

export const lakeFinishes = {
  'clear-glass': '清玻璃',
  glass: '磨砂玻璃',
  'celadon-glaze': '青瓷釉',
  'matte-stone': '哑光青石',
} as const;
export const defaultLakeFinish = 'clear-glass';

export const sceneThemes = [
  { id: 'sparse-grove', label: '青山湖', description: '四季树列 · 湖面与雾', tags: Object.values(lakeFinishes) },
  { id: 'long-bridge', label: '西湖', description: '长堤远山 · 开阔湖面', tags: ['水平长轴', '纤维纸面'] },
  { id: 'framed-court', label: '苏州园林', description: '拙政园 · 留园', tags: ['框景曲廊', '瓦灰石面'] },
  { id: 'coral-atoll', label: '马尔代夫', description: '环礁浅海 · 白沙岛缘', tags: ['弧形岛缘', '白沙颗粒'] },
  { id: 'alpine-snow', label: '阿尔卑斯雪山', description: '少女峰 · 阿莱奇冰川', tags: ['斜向山脊', '雪白哑光'] },
  { id: 'fashion-tweed', label: '香奈儿精致风', description: '山茶白 · 珍珠灰与花呢', tags: ['杂志排版', '细密织纹'] },
  { id: 'orbital-horizon', label: '太空', description: '轨道弧线 · 行星地平线', tags: ['轨道弧线', '实色观测面'] },
  { id: 'paper-notebook', label: '手绘', description: 'Looseleaf · 纸笔工作台', tags: ['完整 shadcn', '123 组件'] },
  { id: 'pencil-draft', label: '铅笔稿', description: 'Sketchbook UI 灵感 · 设计校样', tags: ['方格纸', '石墨描边'] },
  { id: 'quiet-plain', label: '素境', description: '疏密有序 · 留白成景', tags: ['纸木石', '虚实相生'] },
  { id: 'british-heritage', label: '英伦老钱风', description: '乡间书房 · 书布与皮革', tags: ['藏书扉页', '墨绿酒红'] },
] as const;

export type SceneTheme = (typeof sceneThemes)[number]['id'];

export function isSceneTheme(value: string | null): value is SceneTheme {
  return sceneThemes.some(theme => theme.id === value);
}

export function restoreSceneTheme(saved: string | null) {
  if (saved === 'xiaoke-style') return 'fashion-tweed';
  if (saved === 'layered-corridor') return 'framed-court';
  return isSceneTheme(saved) ? saved : null;
}

export function applySceneTheme(theme: SceneTheme) {
  document.querySelector('.jyd-site')?.setAttribute('data-scene', theme);
  try {
    window.localStorage.setItem(sceneThemeKey, theme);
  } catch {
    // Keep the switch usable when storage is unavailable.
  }
}
