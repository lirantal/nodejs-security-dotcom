import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

test('Cloudflare clean install preserves generated images only', { skip: process.platform === 'win32' }, (t) => {
	const cwd = mkdtempSync(join(tmpdir(), 'worker-build-'));
	t.after(() => rmSync(cwd, { recursive: true, force: true }));
	mkdirSync(join(cwd, 'scripts'));
	copyFileSync(new URL('../scripts/cloudflare-build.sh', import.meta.url), join(cwd, 'scripts/cloudflare-build.sh'));

	// Run a real, offline npm ci against a dependency-free fixture.
	const scripts = { 'cf:install': 'echo tooling-ready', 'build:cloudflare': 'echo site-built' };
	writeFileSync(join(cwd, 'package.json'), JSON.stringify({ name: 'fixture', scripts }));
	writeFileSync(
		join(cwd, 'package-lock.json'),
		JSON.stringify({ lockfileVersion: 3, packages: { '': { name: 'fixture' } } })
	);
	const build = () =>
		execFileSync('bash', ['scripts/cloudflare-build.sh'], {
			cwd,
			encoding: 'utf8',
			env: { ...process.env, npm_config_offline: 'true' },
		});
	assert.match(build(), /tooling-ready[\s\S]*site-built/);

	const astro = join(cwd, 'node_modules/.astro');
	for (const dir of ['assets', 'og-canvas', 'unrelated']) {
		mkdirSync(join(astro, dir), { recursive: true });
		writeFileSync(join(astro, dir, 'image.png'), dir);
	}
	build();
	for (const dir of ['assets', 'og-canvas']) {
		assert.equal(readFileSync(join(astro, dir, 'image.png'), 'utf8'), dir);
	}
	assert.equal(existsSync(join(astro, 'unrelated')), false);
});
