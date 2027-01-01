import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8')
const catalog = JSON.parse(read('assets/ui-layers.json'))
const engine = fileURLToPath(new URL('scripts/design-engine.mjs', root))
const run = (...args) => spawnSync(process.execPath, [engine, ...args], { cwd: tmpdir(), encoding: 'utf8' })
const layers = (...args) => {
  const result = run('layers', ...args)
  assert.equal(result.status, 0, result.stderr)
  return result.stdout
}

test('the installed entry exposes the shared layer catalog from a different working directory', () => {
  assert.match(run('--help').stdout, /\blayers\b/)
  assert.deepEqual(JSON.parse(layers('--json')), catalog)
  const guide = read('references/ui-layers.md')
  const overview = layers()
  assert.ok(read('SKILL.md').includes('references/ui-layers.md'))
  assert.ok(overview.includes('references/ui-layers.md'))
  const bases = Object.fromEntries(catalog.layers.map(layer => [layer.id, layer.basis]))
  assert.deepEqual(catalog.layers.map(layer => layer.id), ['base', 'ai', 'motion', 'sources', 'system', 'page'])
  assert.match(bases.base, /shadcn\/ui/i)
  assert.match(bases.ai, /AI Elements/i)
  assert.match(bases.motion, /CSS/i)
  assert.match(bases.motion, /Motion/i)
  assert.match(bases.sources, /Magic UI/i)
  assert.match(bases.sources, /Lucian/i)
  for (const { id, label, basis, rule, href } of catalog.layers) {
    assert.ok(label.trim() && basis.trim() && rule.trim(), id)
    assert.ok(guide.includes(label), id)
    for (const field of [label, basis, rule]) assert.ok(overview.includes(field), id)
    assert.ok(existsSync(new URL('website/app/(site)' + href + '/page.tsx', root)), href)
  }
})

test('each layer has a design brief, demo and acceptance criteria independent of the Web baseline', () => {
  const guide = read('references/ui-layers.md')
  assert.match(guide.split('## 01')[0], /Next\.js App Router/)
  assert.doesNotMatch(JSON.stringify(catalog.layers), /Next\.js/i)
  const titles = new Set()
  for (const [index, layer] of catalog.layers.entries()) {
    const { id, label, input, question, output, check, demo } = layer
    assert.match(label, /层$/)
    assert.ok(guide.includes('## 0' + (index + 1) + ' ' + label + ' · ' + id))
    assert.ok(demo.title.trim() && demo.hint.trim())
    titles.add(demo.title)
    const text = layers('--layer', id)
    assert.ok(layers('--help').includes(id))
    for (const part of [input, question, output, check]) assert.ok(part.trim() && text.includes(part), id)
    const filtered = JSON.parse(layers('--layer', id, '--json'))
    assert.deepEqual(filtered.layers, [layer])
    const expected = catalog.examples.map(({ decisions, ...item }) => ({
      ...item, decisions: { [id]: decisions[id] },
    }))
    assert.deepEqual(filtered.examples, expected)
    for (const scene of expected) assert.ok(text.includes(scene.decisions[id]))
    assert.deepEqual(JSON.parse(layers('order', '--layer', id, '--json')), {
      layers: [layer], examples: expected.filter(scene => scene.id === 'order'),
    })
    const order = layers('--layer', id, 'order')
    assert.ok(order.includes(catalog.examples.find(scene => scene.id === 'order').decisions[id]))
    for (const other of catalog.layers.filter(l => l.id !== id)) assert.ok(!order.includes(other.check))
  }
  assert.equal(titles.size, 6)
})

test('each scenario addresses every layer in both text and filtered JSON output', () => {
  const ids = catalog.examples.map(example => example.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const id of ['order', 'answer', 'landing']) assert.ok(ids.includes(id), id)
  const usage = layers('--help')
  assert.equal(layers('-h'), usage)
  for (const example of catalog.examples) {
    const { id, label, goal, decisions } = example
    assert.ok(usage.includes(id), id)
    assert.deepEqual(JSON.parse(layers(id, '--json')), { layers: catalog.layers, examples: [example] })
    assert.deepEqual(Object.keys(decisions).sort(), catalog.layers.map(layer => layer.id).sort(), id)
    const text = layers(id)
    for (const field of [label, goal, ...Object.values(decisions)]) {
      assert.ok(field.trim() && text.includes(field), id)
    }
  }
})

test('invalid selectors and options cannot silently yield a different design brief', () => {
  for (const args of [['unknown'], ['order', 'answer'], ['--unknown'], ['--layer'], ['--layer', 'next'],
    ['--layer', 'ai', '--layer', 'page']]) {
    const result = run('layers', ...args, '--json')
    assert.equal(result.status, 2)
    assert.equal(result.stdout, '')
    assert.match(result.stderr, /design-engine\.mjs layers/)
  }
})

test('admin and landing guides do not reinstate a Magic UI adoption requirement', () => {
  const docs = readdirSync(new URL('references/', root))
    .filter(name => name.endsWith('.md')).map(name => 'references/' + name)
  const mandates = [
    /(?:组合使用|必须|都须|优先选|同时接入|实际渲染的)[^。；\n]{0,38}Magic UI/i,
    /Magic UI[^。；\n]{0,28}(?:组合使用|都须|必须渲染|缺少时接入)/i,
    /\bpair shadcn\/ui\b[^.\n]*\bwith\b[^.\n]*\bMagic UI\b/i,
  ]
  for (const file of ['SKILL.md', 'README.md', 'DESIGN_PROCESS.md', ...docs]) {
    for (const line of read(file).split('\n').filter(line => /Magic UI/i.test(line))) {
      for (const mandate of mandates) assert.doesNotMatch(line, mandate, file + ': ' + line)
    }
  }
  const { architecture } = JSON.parse(read('assets/joyally-design.tokens.json'))
  assert.doesNotMatch(architecture.motionEnhancement, /magic-ui/i)
})
