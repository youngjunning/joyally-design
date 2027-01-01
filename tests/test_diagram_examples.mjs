import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const examples = new URL('../website/app/(site)/examples/', import.meta.url)
const read = name => readFileSync(new URL(name, examples), 'utf8')

test('structure diagram examples install and invoke the same specialist', () => {
  const page = read('page.tsx')
  assert.ok(page.includes('npx skills add youngjunning/joyally-images --skill joyally-diagrams -g'))
  assert.ok(page.includes('安装 Joyally Diagrams'))
  for (const file of ['page.tsx', 'system-map-examples.tsx']) {
    const prompts = read(file).split('\n').filter(line => line.includes('$joyally-')
      && /思维导图|架构图|架构关系图|流程图/.test(line))
    assert.ok(prompts.length > 0, file)
    for (const prompt of prompts) assert.match(prompt, /'\$joyally-diagrams\s/)
  }
})
