import { readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'
import { checkLayerCoverage } from './layer-check.mjs'

const asset = name => JSON.parse(readFileSync(new URL('../assets/' + name + '.json', import.meta.url), 'utf8'))
const { layers, examples } = asset('ui-layers')
const applications = asset('applications')
const decisions = asset('app-layer-decisions')
const appScenes = applications.flatMap(group => group.works.map(({ slug, name, goal }) => ({
  id: slug, label: name, goal, decisions: decisions[slug],
})))
const ids = entries => entries.map(x => x.id).join('|')
const usage = [
  'node scripts/design-engine.mjs layers [scene] [--layer ' + ids(layers) + '] [--json]',
  'node scripts/design-engine.mjs layers --check [--json]',
  '场景  ' + ids(examples) + '  应用  ' + ids(appScenes),
].join('\n')
let options
try {
  options = parseArgs({
    allowPositionals: true,
    options: { check: { type: 'boolean' }, layer: { type: 'string', multiple: true }, json: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } },
  })
} catch (error) {
  console.error(error.message + '\n' + usage)
  process.exit(2)
}
const { values, positionals } = options
const [layerId, ...extraLayers] = values.layer ?? []
const selected = positionals.length ? [...examples, ...appScenes].filter(x => x.id === positionals[0]) : examples
const visible = layers.filter(x => layerId === undefined || x.id === layerId)
if (values.help) {
  console.log(usage)
} else if (positionals.length > 1 || extraLayers.length || (values.check && (positionals.length || layerId)) || !selected.length || !visible.length) {
  console.error(usage)
  process.exitCode = 2
} else if (values.check) {
  const report = checkLayerCoverage({ layers, examples }, applications, decisions)
  if (values.json) console.log(JSON.stringify(report, null, 2))
  else if (report.issues.length) console.error(report.issues.join('\n'))
  else console.log(report.sceneCount + ' 个场景 × ' + report.layerCount + ' 层的选择已填写。实际操作与结果仍需验证。')
  if (report.issues.length) process.exitCode = 1
} else if (values.json) {
  const scenes = layerId ? selected.map(({ decisions, ...item }) => ({
    ...item, decisions: { [layerId]: decisions[layerId] },
  })) : selected
  console.log(JSON.stringify({ layers: visible, examples: scenes }, null, 2))
} else {
  console.log('UI 设计十一层 · references/ui-layers.md')
  const example = positionals.length ? selected[0] : null
  if (example) console.log(example.label + ' · ' + example.goal)
  for (const layer of visible) {
    const number = String(layers.indexOf(layer) + 1).padStart(2, '0')
    console.log('\n' + number + ' ' + layer.label + ' · ' + layer.basis)
    console.log('  ' + layer.question)
    console.log('  ' + layer.rule)
    if (layerId) {
      for (const item of layer.options ?? []) {
        console.log('  选型参考  ' + item.name + ' · ' + item.use + (item.url ? ' ' + item.url : ''))
      }
      console.log('  依据  ' + layer.input)
      console.log('  产出  ' + layer.output)
    }
    if (example) console.log('  ' + example.label + '  ' + example.decisions[layer.id])
    if (layerId && !example) {
      for (const scene of selected) console.log('  ' + scene.label + '  ' + scene.decisions[layer.id])
    }
    console.log('  验收  ' + layer.check)
  }
  if (!example) console.log('\n' + usage)
}
