import { readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'

const { layers, examples } = JSON.parse(readFileSync(new URL('../assets/ui-layers.json', import.meta.url), 'utf8'))
const usage = 'node scripts/design-engine.mjs layers [' + examples.map(x => x.id).join('|') + '] [--json]'
let options
try {
  options = parseArgs({
    allowPositionals: true,
    options: { json: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } },
  })
} catch (error) {
  console.error(error.message + '\n' + usage)
  process.exit(2)
}
const { values, positionals } = options
const selected = positionals.length ? examples.filter(x => x.id === positionals[0]) : examples
if (values.help) {
  console.log(usage)
} else if (positionals.length > 1 || !selected.length) {
  console.error(usage)
  process.exitCode = 2
} else if (values.json) {
  console.log(JSON.stringify({ layers, examples: selected }, null, 2))
} else {
  console.log('UI 技术与设计分层 · references/ui-layers.md')
  const example = positionals.length ? selected[0] : null
  if (example) console.log(example.label + ' · ' + example.goal)
  for (const layer of layers) {
    console.log(layer.label + ' · ' + layer.basis + '\n  ' + (example ? example.decisions[layer.id] : layer.rule))
  }
  if (!example) console.log(usage)
}
