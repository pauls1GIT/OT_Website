import { cp, copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const stage = path.resolve(root, '.deploy');
if (!stage.startsWith(`${root}${path.sep}`)) throw new Error('Invalid deployment directory');

await rm(stage, { recursive: true, force: true });
await mkdir(stage, { recursive: true });
await cp(path.join(root, 'dist'), path.join(stage, 'dist'), { recursive: true });
await copyFile(path.join(root, 'server.js'), path.join(stage, 'server.js'));
await copyFile(path.join(root, 'app.yaml'), path.join(stage, 'app.yaml'));
const project = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
await writeFile(path.join(stage, 'package.json'), JSON.stringify({
  name: project.name,
  version: project.version,
  private: true,
  type: 'module',
  scripts: { start: 'node server.js' },
  dependencies: { nodemailer: project.dependencies.nodemailer },
}, null, 2));

console.log(`Prepared deployment in ${stage}`);
