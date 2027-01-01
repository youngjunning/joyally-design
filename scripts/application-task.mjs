// Shared by the website, the exhibit notes and the offline Skill command.
export const modes = [
  {id: 'new', label: '新建', start: '用虚构数据做一个可交互的', end: '原型。'},
  {id: 'redesign', label: '改版', start: '改进现有', end: '，保留原有数据、权限和已完成的功能。'},
  {id: 'review', label: '评审', start: '只评审现有', end: '，保留代码和数据，按 UI 十一层核对本场景的选型和跳过理由，按影响列出问题和复现方法。'},
]

export function applicationTask(category, work, mode = 'new', custom = '') {
  const intent = modes.find(m => m.id === mode)
  if (!intent) throw new Error('Unknown mode: ' + mode)
  const goal = custom.trim()
  const text = goal ? goal + (/[。！？.!?]$/.test(goal) ? '' : '。') : work.goal + work.design
  return '$joyally-design ' + intent.start + category.label + intent.end + text +
    category.brief + '请从实际入口验证，并说明未验证的部分。'
}
