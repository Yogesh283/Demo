import { cpSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const here = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.resolve(here, '..');
const repoRoot = path.resolve(frontendRoot, '..');
const outDir = path.join(frontendRoot, 'dist');
const built = path.join(repoRoot, 'public', 'one-demo');

function run(cmd, args, cwd) {
    const r = spawnSync(cmd, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' });
    if (r.status !== 0) {
        process.exit(r.status ?? 1);
    }
}

run('npm', ['ci'], repoRoot);
run('npm', ['run', 'build:one-demo'], repoRoot);

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
cpSync(built, outDir, { recursive: true });

console.log(`Copied static build to ${outDir}`);