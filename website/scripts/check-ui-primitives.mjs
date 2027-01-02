import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const violations = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (/\.(tsx?|jsx?)$/.test(entry.name)) {
      const source = fs.readFileSync(file, 'utf8');
      const relative = path.relative(root, file);
      if (/<\s*select(?:\s|>)/.test(source) || /\bNativeSelect[A-Za-z0-9_]*/.test(source)) violations.push(`${relative}: native select controls are forbidden`);
      if (/@radix-ui\//.test(source)) violations.push(`${relative}: direct Radix imports are forbidden`);
    }
  }
}
walk(path.join(root, 'app'));
walk(path.join(root, 'components'));
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
for (const name of Object.keys({ ...pkg.dependencies, ...pkg.devDependencies })) if (name.startsWith('@radix-ui/')) violations.push(`package.json: Radix dependency ${name} is forbidden`);
if (violations.length) { console.error(violations.join('\n')); process.exitCode = 1; }
else console.log('UI primitive guard passed: Base UI wrappers only.');
