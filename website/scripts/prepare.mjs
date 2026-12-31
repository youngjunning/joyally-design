import { cp, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const assets = fileURLToPath(new URL('../../assets/', import.meta.url));
const publicDir = fileURLToPath(new URL('../public/', import.meta.url));
const fontLicenses = join(publicDir, 'licenses');
await mkdir(fontLicenses, { recursive: true });
await cp(new URL('../node_modules/@fontsource-variable/noto-sans-sc/LICENSE', import.meta.url), join(fontLicenses, 'noto-sans-sc.txt'));
await cp(join(assets, 'references'), join(publicDir, 'references'), {
  recursive: true, filter: path => !path.split('/').some(part => part.startsWith('.')),
});
const samples = join(publicDir, 'samples');
await mkdir(samples, { recursive: true });
for (const [source, target] of [
  ['report-demo.html', 'report.html'], ['report-base.css', 'report-base.css'],
  ['joyally-report-theme.css', 'joyally-report-theme.css'],
]) await cp(join(assets, source), join(samples, target));
const engine = resolve(assets, '../scripts/design-engine.mjs');
const scratch = await mkdtemp(join(tmpdir(), 'joyally-design-deck-'));
try {
  const deck = join(scratch, 'deck');
  execFileSync(process.execPath, [engine, 'deck', deck, '--source', join(assets, 'presentation/examples/team-review.json')]);
  execFileSync(process.execPath, [engine, 'deck-bundle', join(deck, 'index.html'), '--out', join(scratch, 'deck.html')]);
  await cp(join(scratch, 'deck.html'), join(samples, 'deck.html'));
} finally {
  await rm(scratch, { recursive: true, force: true });
}
