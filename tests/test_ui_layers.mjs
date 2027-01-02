import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import test from 'node:test'
import { checkLayerCoverage } from '../scripts/layer-check.mjs'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8')
const catalog = JSON.parse(read('assets/ui-layers.json'))
const applications = JSON.parse(read('assets/applications.json'))
const appDecisions = JSON.parse(read('assets/app-layer-decisions.json'))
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
  assert.deepEqual(catalog.layers.map(layer => layer.id), ['base', 'ai', 'motion', 'sources', 'system', 'page',
    'patterns', 'feedback', 'visual', 'acceptance', 'platform'])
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
    if (id === 'base') assert.equal(href, 'https://ui.shadcn.com/docs/components')
    else if (id === 'ai') assert.equal(href, 'https://ui.shadcn.com/docs/ai-elements')
    else if (id === 'feedback') assert.equal(href, 'https://ui.shadcn.com/docs/components/radix/sonner')
    else assert.ok(existsSync(new URL('website/app/(site)' + href + '/page.tsx', root)), href)
  }
})

test('Web foundation precedes the studio and selection guides distinguish references from dependencies', () => {
  const page = read('website/app/(site)/ui-layers/page.tsx')
  assert.match(page, /Web 技术基座[\s\S]*Next\.js[\s\S]*React[\s\S]*Radix[\s\S]*<LayerStudio/)
  const names = new Set()
  for (const file of ['website/package.json', 'website/package-lock.json']) {
    assert.doesNotMatch(read(file), /@base-ui\//)
  }
  for (const { id, options, rule } of catalog.layers.slice(0, 4)) {
    const text = layers('--layer', id)
    if (id === 'base') assert.match(rule, /统一使用 Radix/)
    for (const { name, use, url } of options) {
      assert.ok(use.trim() && text.includes(name) && text.includes(use) && text.includes(url))
      assert.equal(new URL(url).protocol, 'https:')
      assert.ok(!names.has(name))
      names.add(name)
      if (name === 'Ant Design') assert.equal(id, 'sources')
    }
  }
  for (const name of ['Ant Design', 'GSAP', 'Monaco Editor', 'assistant-ui']) assert.ok(names.has(name))
})

test('each layer has a design brief, demo and acceptance criteria independent of the Web baseline', () => {
  const guide = read('references/ui-layers.md')
  assert.match(guide.split('## 01')[0], /Next\.js App Router/)
  assert.doesNotMatch(JSON.stringify(catalog.layers), /Next\.js/i)
  const titles = new Set()
  for (const [index, layer] of catalog.layers.entries()) {
    const { id, label, input, question, output, check, demo } = layer
    assert.match(label, /层$/)
    assert.ok(guide.includes('## ' + String(index + 1).padStart(2, '0') + ' ' + label + ' · ' + id))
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
  assert.equal(titles.size, 11)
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
    ['--check', 'answer'], ['--check', '--layer', 'ai'], ['--layer', 'ai', '--layer', 'page']]) {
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

test('all ten app reviews use the same layers and are queryable by slug', () => {
  const works = applications.flatMap(g => g.works)
  assert.deepEqual(JSON.parse(layers('--check', '--json')), { layerCount: 11, sceneCount: 13, issues: [] })
  assert.match(layers('--check'), /实际操作与结果仍需验证/)
  for (const { slug, goal, name } of works) {
    const review = JSON.parse(layers(slug, '--json'))
    assert.deepEqual(review.layers, catalog.layers)
    assert.deepEqual(review.examples, [{ id: slug, goal, label: name, decisions: appDecisions[slug] }])
    assert.deepEqual(Object.keys(appDecisions[slug]).sort(), catalog.layers.map(l => l.id).sort())
  }
  const reply = JSON.parse(layers('dispatch', '--layer', 'feedback', '--json'))
  assert.deepEqual(reply.examples[0].decisions, { feedback: appDecisions.dispatch.feedback })
})

test('coverage checks reject missing, empty, obsolete and conflicting choices', () => {
  const broken = structuredClone(appDecisions)
  delete broken.dispatch.feedback
  broken.screen.visual = ' '
  broken.margin.unknown = 'unrecognized choice'
  broken.obsolete = broken.ridge
  const changed = structuredClone(catalog)
  changed.examples.pop()
  changed.layers[1].demo.hint = ''
  changed.layers[5].options[0].use = ''
  changed.examples.push(changed.examples[0])
  const result = checkLayerCoverage(changed, applications, broken)
  assert.ok(result.issues.some(issue => issue.startsWith('page 需要')))
  for (const word of ['landing', '重复 order', 'ai', 'dispatch 缺少 feedback', 'screen 缺少 visual',
    'margin 未知层级 unknown', '未知应用 obsolete']) assert.ok(result.issues.some(i => i.includes(word)), word)
})

test('the design brief separates interaction, business decisions, outcomes and expressions', () => {
  const entries = Object.fromEntries(catalog.layers.map(l => [l.id, l]))
  assert.match(entries.motion.output, /时间/)
  assert.match(entries.patterns.rule, /确认原文/)
  assert.match(entries.feedback.rule, /短回执/)
  assert.match(entries.visual.rule, /物理动画/)
  assert.match(entries.platform.check, /模拟器/)
  assert.match(entries.acceptance.check, /业务通过分别/)
  const guide = read('references/ui-layers.md')
  for (const part of ['CRUD', '批量处理', '复杂筛选', '工作台', '分步向导', '高风险操作',
    'SQL 成功回执', 'Loading', '青山湖', '原生移动端', '浏览器扩展']) assert.ok(guide.includes(part), part)
  for (const layer of catalog.layers) assert.ok(read('SKILL.md').includes(layer.label), layer.label)
})
