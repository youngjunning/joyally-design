import { readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'
import { applicationTask, modes } from './application-task.mjs'

const catalog = JSON.parse(readFileSync(new URL('../assets/applications.json', import.meta.url), 'utf8'))
const site = 'https://joyally-design.youngjunning.com/apps/'
const usage = [
  'node scripts/design-engine.mjs apps [type|slug] [--mode new|redesign|review] [--json]',
  '类型  ' + catalog.map(group => group.id).join(' · '),
  '应用  ' + catalog.flatMap(group => group.works.map(w => w.slug)).join(' · '),
].join('\n')
function fail(message) {
  process.stderr.write(message + '\n' + usage + '\n')
  process.exit(2)
}
let options
try {
  options = parseArgs({allowPositionals: true, options: {
    mode: {type: 'string', default: 'new'}, json: {type: 'boolean'}, help: {type: 'boolean', short: 'h'},
  }})
} catch (error) { fail(error.message) }
const {positionals, values} = options
if (values.help) {
  console.log(usage)
  process.exit(0)
}
const [filter] = positionals
if (positionals.length > 1 || !modes.some(mode => mode.id === values.mode)) fail('请指定一种工作方式和至多一个类型或应用。')
const groups = catalog.map(({works, ...group}) => ({
  ...group,
  guide: 'references/' + group.guide,
  works: works.filter(work => filter === undefined || group.id === filter || work.slug === filter)
    .map(work => ({...work, url: site + work.slug + '/', prompt: applicationTask(group, work, values.mode)})),
})).filter(group => group.works.length)
if (!groups.length) fail('没有找到应用或类型 ' + filter)
if (values.json) {
  console.log(JSON.stringify({mode: values.mode, groups}, null, 2))
} else {
  for (const group of groups) {
    console.log(group.label + ' [' + group.id + ']  ' + group.platform + '  ' + group.guide)
    console.log(group.brief)
    for (const work of group.works) {
      console.log('  ' + work.name + ' [' + work.slug + ']  ' + work.description + '  ' + work.url)
      if (values.mode === 'review') console.log('  分层验收  node scripts/design-engine.mjs layers ' + work.slug)
      if (filter !== undefined || values.mode !== 'new') console.log('  ' + work.prompt)
    }
    console.log()
  }
}
