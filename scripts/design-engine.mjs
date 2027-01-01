#!/usr/bin/env node

import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const skillDir = dirname(dirname(fileURLToPath(import.meta.url)));
const commands = {
  apps: 'apps.mjs',
  layers: 'ui-layers.mjs',
  themes: 'project-themes.py',
  explore: 'build_explorer.py',
  shoot: 'shoot.mjs',
  media: 'curate-media.mjs',
  'prep-image': 'prep-image.mjs',
  measure: 'measure_reference.py',
  'design-check': 'check_design_md.py',
  cards: 'build_cards.py',
  report: 'new-joyally-html.mjs',
  'social-card': 'build-social-card.mjs',
  'social-render': 'render-social-card.mjs',
  deck: 'build-joyally-deck.mjs',
  'deck-gallery': 'build-deck-gallery.mjs',
  'deck-render': 'render-joyally-deck.mjs',
  'deck-bundle': 'bundle-joyally-deck.mjs',
};
const [command, ...args] = process.argv.slice(2);
if (!command || command === '--help') {
  process.stdout.write(`Joyally Design
Usage: node scripts/design-engine.mjs <command> [arguments]

Plan an interface from the application catalog:
  apps [type|slug] [--mode new|redesign|review] [--json]
  node scripts/design-engine.mjs apps dispatch --mode review
  layers [scene|app-slug] [--layer id] [--check] [--json]  Explore eleven UI layers or check coverage

Create a first editable report (choose a new output directory):
  node scripts/design-engine.mjs report my-report --title "Weekly review"
  Open my-report/index.html in a browser, then replace the sample content.

Create a deliverable:
  report <output-dir>                  Scrolling HTML report
  deck <output-dir>                    HTML slides; use --source for your slide content
  social-card <output-dir> --title <text> --subtitle <text> --credit <source>

Preview and export:
  deck-gallery <output-dir>            Preview presentation themes and layouts
  deck-bundle <index.html> --out <standalone.html>
  deck-render <index.html> --format png|pdf
  social-render <index.html> [--out <image.png>]

Design tools:
  themes [project]                     Inspect theme bindings; --record, --check or --list
  explore, cards                       Build style comparisons or card previews
  shoot, measure                       Capture a page or measure a reference
  media, prep-image                    Curate or prepare image assets
  design-check                         Check a design specification
  path <relative-file>                 Locate a bundled reference, asset or script
  run <script-name> [...arguments]     Run a bundled script

For interfaces, open the target project in your Agent and describe the task to $joyally-design.
For command options, see references/capability-routing.md.
`);
  process.exit(command ? 0 : 2);
}
if (!Object.hasOwn(commands, command) && command !== 'path' && command !== 'run') {
  process.stderr.write(command === 'image'
    ? 'Image generation and editing now use joyally-image.\n'
    : `Unknown tool: ${command}. Run --help for available tools.\n`);
  process.exit(2);
}
const [name, ...scriptArgs] = command === 'path' || command === 'run'
  ? args : [commands[command], ...args];
if (!name) {
  process.stderr.write(`Missing ${command === 'run' ? 'script name' : 'relative file path'}.\n`);
  process.exit(2);
}
const base = command === 'run' || Object.hasOwn(commands, command)
  ? resolve(skillDir, 'scripts') : resolve(skillDir);
const target = resolve(base, name);
if (!target.startsWith(base + sep) || !existsSync(target)) {
  process.stderr.write('File is outside the Joyally Design directory or does not exist.\n');
  process.exit(2);
}
if (command === 'path') {
  process.stdout.write(`${target}\n`);
  process.exit(0);
}
const runtime = target.endsWith('.py') ? 'python3'
  : target.endsWith('.mjs') ? process.execPath
  : target.endsWith('.sh') ? 'sh' : null;
if (!runtime) {
  process.stderr.write('Only bundled Python, JavaScript and shell scripts can be run.\n');
  process.exit(2);
}
const forwardedArgs = command === 'report' ? [command, ...scriptArgs] : scriptArgs;
const result = spawnSync(runtime, [target, ...forwardedArgs], {
  cwd: process.cwd(), env: process.env, stdio: 'inherit',
});
if (result.error) {
  process.stderr.write(`${result.error.message}\n`);
  process.exit(1);
}
process.exit(result.status ?? 1);
