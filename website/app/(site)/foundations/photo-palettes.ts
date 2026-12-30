import type { SceneTheme } from '../scene-theme';

type ColorFamily = { name: string; anchor: `#${string}` };

// Representative seeds from visual references, concept art, or a theme's stated rules.
// The anchor is the sixth step; the other steps are derived for design exploration.
export const photoPalettes: Record<SceneTheme, readonly ColorFamily[]> = {
  'sparse-grove': [
    { name: '春芽绿', anchor: '#9EBC8B' },
    { name: '夏杉绿', anchor: '#397B61' },
    { name: '秋杉铜', anchor: '#A66A48' },
    { name: '冬雾蓝灰', anchor: '#82999A' },
    { name: '湖面青', anchor: '#79AFA5' },
  ],
  'long-bridge': [
    { name: '湖水', anchor: '#7E9598' },
    { name: '堤柳', anchor: '#43533F' },
    { name: '远山', anchor: '#A9BFD2' },
    { name: '石岸', anchor: '#9A9690' },
    { name: '暮色', anchor: '#68665E' },
  ],
  'framed-court': [
    { name: '园林绿', anchor: '#505C43' },
    { name: '苔影', anchor: '#8B9881' },
    { name: '太湖石', anchor: '#9E9481' },
    { name: '木窗', anchor: '#463E35' },
    { name: '粉墙', anchor: '#BFBEB4' },
  ],
  'coral-atoll': [
    { name: '深海', anchor: '#23456F' },
    { name: '礁湖', anchor: '#3378A9' },
    { name: '浅海', anchor: '#399BB9' },
    { name: '浪花', anchor: '#6EC1CD' },
    { name: '沙影', anchor: '#9BA8B0' },
  ],
  'alpine-snow': [
    { name: '冰川蓝', anchor: '#668EB9' },
    { name: '山影', anchor: '#61737F' },
    { name: '雪光', anchor: '#A5B6CA' },
    { name: '岩层', anchor: '#B28D76' },
    { name: '深谷', anchor: '#374951' },
  ],
  'fashion-tweed': [
    { name: '山茶白', anchor: '#FAF7F7' },
    { name: '珍珠灰', anchor: '#C6C3C9' },
    { name: '淡玫瑰', anchor: '#BC9AA8' },
    { name: '织纹灰', anchor: '#807C87' },
    { name: '石墨', anchor: '#37343B' },
  ],
  'british-heritage': [
    { name: '墨绿书布', anchor: '#294638' },
    { name: '酒红皮革', anchor: '#733D4A' },
    { name: '羊皮纸', anchor: '#E9E2D2' },
    { name: '胡桃木', anchor: '#644D43' },
    { name: '鼠尾草', anchor: '#899582' },
  ],
  'orbital-horizon': [
    { name: '深空', anchor: '#202327' },
    { name: '地球蓝', anchor: '#3374C3' },
    { name: '土星金', anchor: '#AE7A44' },
    { name: '星环', anchor: '#B9A47F' },
    { name: '行星影', anchor: '#735131' },
  ],
  'paper-notebook': [
    { name: '马克橙', anchor: '#DF6B3C' },
    { name: '纸面', anchor: '#F8F5EE' },
    { name: '墨迹', anchor: '#2A2420' },
    { name: '荧光黄', anchor: '#F8DC4C' },
    { name: '桌面绿', anchor: '#A8C8BB' },
  ],
  'pencil-draft': [
    { name: '方格底纸', anchor: '#F1EDE3' },
    { name: '石墨', anchor: '#292923' },
    { name: '墨蓝', anchor: '#28476C' },
    { name: '校样朱红', anchor: '#A14638' },
    { name: '铅灰', anchor: '#8B8275' },
  ],
  'quiet-plain': [
    { name: '素纸', anchor: '#F1EDE3' },
    { name: '木褐', anchor: '#8D745E' },
    { name: '石灰', anchor: '#B9B5AA' },
    { name: '墨色', anchor: '#343A35' },
    { name: '苔绿', anchor: '#536B5C' },
  ],
};

function blend(hex: string, target: number, amount: number) {
  const channels = [1, 3, 5].map(start => {
    const value = parseInt(hex.slice(start, start + 2), 16);
    return Math.round(value * (1 - amount) + target * amount).toString(16).padStart(2, '0');
  });
  return `#${channels.join('')}`.toUpperCase();
}

export function colorScale(anchor: string) {
  return [
    blend(anchor, 255, .93),
    blend(anchor, 255, .81),
    blend(anchor, 255, .66),
    blend(anchor, 255, .47),
    blend(anchor, 255, .24),
    anchor,
    blend(anchor, 0, .15),
    blend(anchor, 0, .31),
    blend(anchor, 0, .48),
    blend(anchor, 0, .65),
  ];
}
