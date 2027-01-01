import { readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'

const { layers, examples } = JSON.parse(readFileSync(new URL('../assets/ui-layers.json', import.meta.url), 'utf8'))
const ids = entries => entries.map(x => x.id).join('|')
const usage = 'node scripts/design-engine.mjs layers [' + ids(examples) + '] [--layer ' + ids(layers) + '] [--json]'
let options
try {
  options = parseArgs({
    allowPositionals: true,
    options: { layer: { type: 'string', multiple: true }, json: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } },
  })
} catch (error) {
  console.error(error.message + '\n' + usage)
  process.exit(2)
}
const { values, positionals } = options
const [layerId, ...extraLayers] = values.layer ?? []
const selected = positionals.length ? examples.filter(x => x.id === positionals[0]) : examples
const visible = layers.filter(x => layerId === undefined || x.id === layerId)
if (values.help) {
  console.log(usage)
} else if (positionals.length > 1 || extraLayers.length || !selected.length || !visible.length) {
  console.error(usage)
  process.exitCode = 2
} else if (values.json) {
  const scenes = layerId ? selected.map(({ decisions, ...item }) => ({
    ...item, decisions: { [layerId]: decisions[layerId] },
  })) : selected
  console.log(JSON.stringify({ layers: visible, examples: scenes }, null, 2))
} else {
  console.log('UI 设计六层 · references/ui-layers.md')
  const example = positionals.length ? selected[0] : null
  if (example) console.log(example.label + ' · ' + example.goal)
  for (const layer of visible) {
    const number = String(layers.indexOf(layer) + 1).padStart(2, '0')
    console.log('\n' + number + ' ' + layer.label + ' · ' + layer.basis)
    console.log('  ' + layer.question)
    console.log('  ' + layer.rule)
    if (layerId) {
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
