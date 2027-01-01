import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const run = (...args) => spawnSync(process.execPath, [
  fileURLToPath(new URL('scripts/design-engine.mjs', root)), 'apps', ...args,
], {cwd: tmpdir(), encoding: 'utf8'})
const query = (...args) => {
  const result = run(...args, '--json')
  assert.equal(result.status, 0, result.stderr)
  return JSON.parse(result.stdout)
}

test('the installed Skill lists five types with two complete examples each', () => {
  const {groups} = query()
  assert.deepEqual(groups.map(g => g.id), ['app','landing','desktop','extension','enterprise'])
  const slugs = new Set()
  for (const group of groups) {
    assert.ok(existsSync(new URL(group.guide, root)))
    assert.equal(group.works.length, 2)
    for (const app of group.works) {
      assert.ok(app.url.endsWith('/apps/' + app.slug + '/'))
      assert.ok(app.prompt.includes(app.goal) && app.prompt.includes(group.brief))
      assert.ok(existsSync(new URL('website/public/previews/apps/'+app.slug+'.webp', root)))
      slugs.add(app.slug)
    }
  }
  assert.equal(slugs.size, 10)
})
test('narrow the task by type or example without changing the requested mode', () => {
  const [group] = query('enterprise', '--mode', 'redesign').groups
  assert.equal(group.works.length, 2)
  assert.match(group.works[1].prompt, /改进现有企业中后台/)
  const {groups} = query('margin', '--mode', 'review')
  assert.equal(groups.length, 1)
  assert.equal(groups[0].works.length, 1)
  assert.match(groups[0].works[0].prompt, /只评审现有Chrome 扩展/)
  assert.equal(run('not-an-app').status, 2)
  assert.equal(run('--mode', 'unknown').status, 2)
})
test('Qingshan entries are distinct photographs with credit and season evidence', () => {
  const photos = JSON.parse(readFileSync(new URL('website/app/(site)/reference-photos.json', root)))['qingshan-lake']
  const counts = {spring: 0, summer: 0, autumn: 0, winter: 0}
  const seen = new Set(), sources = new Set()
  const attribution = readFileSync(new URL('assets/references/qingshan-lake/README.md', root), 'utf8')
  for (const p of photos) {
    assert.ok(p.credit && p.license && p.source.startsWith('https://'))
    assert.ok(attribution.includes(p.src.split('/').at(-1)))
    assert.match(p.note, p.seasonEvidence === 'visual' ? /画面推定/ : /年.*月.*日拍摄/)
    assert.ok(Object.hasOwn(counts, p.season) && ++counts[p.season] <= 8)
    const data = readFileSync(new URL('assets' + p.src, root))
    seen.add(createHash('sha256').update(data).digest('hex'))
    sources.add(p.source)
  }
  assert.equal(seen.size, photos.length)
  assert.equal(sources.size, photos.length)
  assert.ok(counts.spring >= 4 && counts.summer === 8 && counts.winter >= 1)
})
