import type { lakeFinishes, SceneTheme } from '../scene-theme';

type Adoption = { theme: SceneTheme; role: 'primary' | 'supporting' };

export const materials: {
  id: string;
  name: string;
  en: string;
  lakeFinish?: keyof typeof lakeFinishes;
  description: string;
  detail: string;
  adoptions: Adoption[];
}[] = [
  {
    id: 'clear-glass', lakeFinish: 'clear-glass', name: '清玻璃', en: 'CLEAR GLASS',
    description: '树影穿过淡青色的玻璃，轮廓只留一道柔和的落影。',
    detail: '用在景观上的导航与定位浮层。文字下方压暗，阅读区留实底。',
    adoptions: [{ theme: 'sparse-grove', role: 'primary' }],
  },
  {
    id: 'glass', lakeFinish: 'glass', name: '磨砂玻璃', en: 'FROSTED GLASS',
    description: '杉林和船影融成柔和色块，文字清楚地浮在前面。',
    detail: '用于画面较杂的导航和定位浮层。正文与输入区保持实色。',
    adoptions: [{ theme: 'sparse-grove', role: 'supporting' }, { theme: 'fashion-tweed', role: 'supporting' }],
  },
  {
    id: 'matte-stone', lakeFinish: 'matte-stone', name: '哑光青石', en: 'MATTE BLUESTONE',
    description: '细小的矿物颗粒散在青灰石面，切边平直，落影很短。',
    detail: '用在工具栏与操作面板。实色块和底线标出选中项。',
    adoptions: [{ theme: 'sparse-grove', role: 'supporting' }],
  },
  {
    id: 'celadon', lakeFinish: 'celadon-glaze', name: '青瓷釉', en: 'CELADON GLAZE',
    description: '温青底色上浮着一片柔光，釉色在下缘渐深。',
    detail: '用于主操作和近景面板。按下按钮时，柔光退去，釉色加深。',
    adoptions: [{ theme: 'sparse-grove', role: 'supporting' }, { theme: 'framed-court', role: 'supporting' }],
  },
  {
    id: 'paper', name: '纤维纸面', en: 'FIBROUS PAPER',
    description: '柔和的暖白底色，隐约可见纸纤维。',
    detail: '同一种纸面可随主题调整冷暖和留白比例。',
    adoptions: [{ theme: 'british-heritage', role: 'supporting' }, { theme: 'long-bridge', role: 'primary' }, { theme: 'framed-court', role: 'supporting' }, { theme: 'paper-notebook', role: 'primary' }, { theme: 'quiet-plain', role: 'primary' }, { theme: 'fashion-tweed', role: 'supporting' }],
  },
  {
    id: 'draft-grid', name: '方格校样纸', en: 'DRAFT GRAPH PAPER',
    description: '细方格提供对齐参照，朱红页边区分批注与工作区。',
    detail: '铅笔稿把方格用于样张与组件预览的外缘，正文、输入区和弹窗使用不透明表面。',
    adoptions: [{ theme: 'pencil-draft', role: 'primary' }],
  },
  {
    id: 'stone', name: '瓦灰石面', en: 'STONE & TILE',
    description: '细密的灰色石纹与明确的框景边界。',
    detail: '苏州园林取瓦与山石，西湖取桥与岸。',
    adoptions: [{ theme: 'framed-court', role: 'primary' }, { theme: 'long-bridge', role: 'supporting' }, { theme: 'quiet-plain', role: 'supporting' }],
  },
  {
    id: 'wood', name: '素木', en: 'NATURAL WOOD',
    description: '低对比木纹用于边缘与分区，保留天然色差。',
    detail: '素境以木色承接导航与局部边界，正文和表单仍使用不透明纸面。',
    adoptions: [{ theme: 'quiet-plain', role: 'supporting' }],
  },
  {
    id: 'sand', name: '白沙颗粒', en: 'WHITE SAND',
    description: '细颗粒、低反光，保留明亮的浅海留白。',
    detail: '来自岛缘与海滩的触感线索。',
    adoptions: [{ theme: 'coral-atoll', role: 'primary' }],
  },
  {
    id: 'matte', name: '雪白哑光', en: 'SNOW MATTE',
    description: '漫反射的冷白表面，削弱高光。',
    detail: '与雪原、冰川的开阔亮度相连。',
    adoptions: [{ theme: 'alpine-snow', role: 'primary' }],
  },
  {
    id: 'textile', name: '细密织纹', en: 'WOVEN TEXTILE',
    description: '交错的细线与轻微起伏，只用于局部。',
    detail: '从服装与包袋细节提炼，不铺满阅读面。',
    adoptions: [{ theme: 'british-heritage', role: 'primary' }, { theme: 'fashion-tweed', role: 'primary' }],
  },
  {
    id: 'metal', name: '金属细边', en: 'METAL EDGE',
    description: '窄幅反光与清晰收边，作为局部强调。',
    detail: '暖金和冷银由主题分别决定。',
    adoptions: [{ theme: 'fashion-tweed', role: 'supporting' }, { theme: 'orbital-horizon', role: 'supporting' }],
  },
  {
    id: 'solid', name: '实色观测面', en: 'SOLID SURFACE',
    description: '不透光的深色面，承载文字与操作。',
    detail: '以清晰对比组织深空信息。',
    adoptions: [{ theme: 'orbital-horizon', role: 'primary' }],
  },
];

export function materialsForTheme(theme: SceneTheme) {
  return materials.flatMap(material => {
    const adoption = material.adoptions.find(item => item.theme === theme);
    return adoption ? [{ material, role: adoption.role }] : [];
  }).sort((a, b) => Number(b.role === 'primary') - Number(a.role === 'primary'));
}
