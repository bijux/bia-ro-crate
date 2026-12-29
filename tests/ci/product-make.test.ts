import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {copyFile, mkdir, mkdtemp, rm, writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import test from 'node:test'

test('product Make targets work without the shared framework and propagate failures', async () => {
  const root = fileURLToPath(new URL('../../', import.meta.url))
  const parent = join(root, 'artifacts', 'work')
  await mkdir(parent, {recursive: true})
  const fixture = await mkdtemp(join(parent, 'product-make-'))
  try {
    await mkdir(join(fixture, 'makes'))
    await mkdir(join(fixture, 'bin'))
    await copyFile(join(root, 'Makefile'), join(fixture, 'Makefile'))
    await copyFile(join(root, 'makes', 'product.mk'), join(fixture, 'makes', 'product.mk'))
    await writeFile(join(fixture, 'bin', 'npm'), '#!/bin/sh\n[ "$*" != "${BIJUX_FAIL_COMMAND:-}" ]\n', {mode: 0o755})
    await writeFile(join(fixture, 'bin', 'node'), '#!/bin/sh\nexit 0\n', {mode: 0o755})
    const env = {...process.env, PATH: `${join(fixture, 'bin')}:${process.env.PATH ?? ''}`}
    const build = spawnSync('make', ['product-build'], {cwd: fixture, env, encoding: 'utf8'})
    assert.equal(build.status, 0, build.stderr)
    const types = spawnSync('make', ['product-types'], {cwd: fixture, env: {...env, BIJUX_FAIL_COMMAND: 'run check:types'}, encoding: 'utf8'})
    assert.notEqual(types.status, 0, 'a failed typecheck must fail Make')
    const check = spawnSync('make', ['product-check'], {cwd: fixture, env: {...env, BIJUX_FAIL_COMMAND: 'run check:types'}, encoding: 'utf8'})
    assert.notEqual(check.status, 0, 'a failed typecheck must fail product checks')
    assert.match(check.stdout, /npm run build/)
    assert.match(check.stdout, /npm run check:workspace/)
    assert.match(check.stdout, /npm run check:types/)
    const workspace = spawnSync('make', ['product-check'], {cwd: fixture, env: {...env, BIJUX_FAIL_COMMAND: 'run check:workspace'}, encoding: 'utf8'})
    assert.notEqual(workspace.status, 0, 'a failed workspace check must fail product checks')
    assert.doesNotMatch(workspace.stdout, /npm run check:types/)
    const failedBuild = spawnSync('make', ['product-check'], {cwd: fixture, env: {...env, BIJUX_FAIL_COMMAND: 'run build'}, encoding: 'utf8'})
    assert.notEqual(failedBuild.status, 0, 'a failed build must fail product checks')
    assert.doesNotMatch(failedBuild.stdout, /npm run check:workspace/)
    const productTest = spawnSync('make', ['product-test'], {cwd: fixture, env, encoding: 'utf8'})
    assert.equal(productTest.status, 0, productTest.stderr)
    assert.match(productTest.stdout, /npm test/)
    const failedTest = spawnSync('make', ['product-test'], {cwd: fixture, env: {...env, BIJUX_FAIL_COMMAND: 'test'}, encoding: 'utf8'})
    assert.notEqual(failedTest.status, 0, 'a failed test suite must fail product tests')
    const browser = spawnSync('make', ['app-test-browser'], {cwd: fixture, env, encoding: 'utf8'})
    assert.equal(browser.status, 0, browser.stderr)
    assert.match(browser.stdout, /test:e2e --workspace @bijux\/ro-crate-web/)
    assert.match(browser.stdout, /artifacts\/playwright/)
    const browserInstall = spawnSync('make', ['app-browser-install'], {cwd: fixture, env, encoding: 'utf8'})
    assert.equal(browserInstall.status, 0, browserInstall.stderr)
    assert.match(browserInstall.stdout, /playwright install chromium/)
    const backup = spawnSync('make', ['app-reference-backup-check'], {cwd: fixture, env, encoding: 'utf8'})
    assert.equal(backup.status, 0, backup.stderr)
    assert.match(backup.stdout, /test:local-backup --workspace @bijux\/ro-crate-web/)
    const config = spawnSync('make', ['app-dev-config-check'], {cwd: fixture, env, encoding: 'utf8'})
    assert.equal(config.status, 0, config.stderr)
    assert.match(config.stdout, /config-check\.mts --development/)
    const mixed = spawnSync('make', ['product-build', 'bijux-standard-check'], {cwd: fixture, env, encoding: 'utf8'})
    assert.notEqual(mixed.status, 0, 'standards goals must still require their framework')
  } finally {
    await rm(fixture, {recursive: true, force: true})
  }
})
