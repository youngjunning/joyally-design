import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
test('interactive examples use shared choices or inline options', () => {
  for (const path of [
    'website/app/(site)/task-builder.tsx', 'website/app/(site)/layouts/review-workbench.tsx',
    'website/app/(site)/ui-layers/studio.tsx', 'website/app/(exhibit)/apps/[slug]/landing.tsx',
    'website/components/joyally/choice.tsx', 'website/public/samples/templates/proof-plan.html',
    'assets/resource-rows.html', 'assets/cards/gallery.template.html', 'assets/cards/gallery.html',
  ]) {
    assert.doesNotMatch(readFileSync(new URL(path, root), 'utf8'), /<(?:select|NativeSelect)\b/, path)
  }
})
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
  assert.match(groups[0].works[0].prompt, /十一层/)
  assert.match(run('margin', '--mode', 'review').stdout, /layers margin/)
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
    const row = attribution.split('\n').find(line => line.includes(p.src.split('/').at(-1)))
    assert.ok(row?.includes(p.source) && row.includes(p.credit), p.src)
    if (p.seasonEvidence === 'visual') {
      assert.match(p.note, /画面推定/)
    } else {
      const date = p.note.match(/^(\d{4}) 年 (\d+) 月 (\d+) 日(观察记录|拍摄)/)
      assert.ok(date, p.note)
      assert.equal(['winter','spring','summer','autumn'][Math.floor(Number(date[2]) % 12 / 3)], p.season)
      assert.ok(row.includes(date.slice(1,4).map(part => part.padStart(2,'0')).join('-')), p.note)
      if (p.seasonEvidence === 'observation') {
        assert.equal(date[4], '观察记录')
        assert.match(p.source, /^https:\/\/www\.inaturalist\.org\/photos\/\d+$/)
        assert.match(row, /inaturalist\.org\/observations\/\d+/)
        assert.equal(p.license, 'CC BY-NC 4.0')
      } else {
        assert.equal(date[4], '拍摄')
      }
    }
    assert.ok(Object.hasOwn(counts, p.season) && ++counts[p.season] <= 8)
    const data = readFileSync(new URL('assets' + p.src, root))
    seen.add(createHash('sha256').update(data).digest('hex'))
    sources.add(p.source)
  }
  assert.equal(seen.size, photos.length)
  assert.equal(sources.size, photos.length)
  assert.deepEqual(counts, {spring: 8, summer: 8, autumn: 8, winter: 8})
})
