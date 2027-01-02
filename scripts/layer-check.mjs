// Validate coverage, never infer that the UI has passed a business test.
export function checkLayerCoverage({ layers, examples }, applications, decisions) {
  const issues = []
  const hasText = value => typeof value === 'string' && value.trim().length > 0
  const ids = new Set(layers.map(layer => layer.id))
  const works = applications.flatMap(group => group.works)
  const slugs = new Set(works.map(work => work.slug))
  if (ids.size !== 11 || layers.length !== ids.size) issues.push('层级数量或标识异常')
  for (const layer of layers) {
    for (const key of ['id', 'label', 'question', 'rule', 'basis', 'input', 'output', 'check', 'href', 'link']) {
      if (!hasText(layer[key])) issues.push(layer.id + ' 缺少 ' + key)
    }
    if (!hasText(layer.demo?.title) || !hasText(layer.demo?.hint)) issues.push(layer.id + ' 缺少演示说明')
    if (!Array.isArray(layer.options) || layer.options.length < 2 ||
        layer.options.some(item => !hasText(item?.name) || !hasText(item?.use)) ||
        new Set(layer.options.map(item => item.name)).size !== layer.options.length) {
      issues.push(layer.id + ' 需要可区分的选项及适用条件')
    }
  }
  const seen = new Set()
  function checkScene(name, choices) {
    if (!hasText(name) || seen.has(name)) issues.push('场景标识缺失或重复 ' + name)
    seen.add(name)
    for (const id of ids) {
      if (!hasText(choices?.[id])) issues.push(name + ' 缺少 ' + id)
    }
    for (const id of Object.keys(choices ?? {})) {
      if (!ids.has(id)) issues.push(name + ' 未知层级 ' + id)
    }
  }
  for (const example of examples) checkScene(example.id, example.decisions)
  for (const id of ['order', 'answer', 'landing']) {
    if (!seen.has(id)) issues.push('缺少通用场景 ' + id)
  }
  for (const work of works) checkScene(work.slug, decisions[work.slug])
  for (const slug of Object.keys(decisions)) {
    if (!slugs.has(slug)) issues.push('未知应用 ' + slug)
  }
  return { layerCount: ids.size, sceneCount: seen.size, issues }
}
