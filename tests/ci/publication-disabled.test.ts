import assert from 'node:assert/strict'
import {readdir, readFile} from 'node:fs/promises'
import test from 'node:test'

function assertDisabledPublication(workflows: Map<string, string>) {
  assert.deepEqual([...workflows.keys()].sort(), ['package-candidate.yml', 'product-policy.yml', 'validation.yml'])
  for (const [name, source] of workflows) {
    assert.doesNotMatch(source, /\bid-token\s*:\s*write\b|\bnpm\s+publish\b|\bNODE_AUTH_TOKEN\b|\bNPM_TOKEN\b/, `${name} must not publish`)
    assert.doesNotMatch(source, /\.bijux\/shared|github\.com\/bijux\/bijux-(?:std|iac)/, `${name} must not require a foundation checkout`)
  }
}

test('product workflows have no publisher or required foundation checkout', async () => {
  const directory = new URL('../../.github/workflows/', import.meta.url)
  const names = (await readdir(directory)).filter(name => /\.ya?ml$/.test(name))
  const workflows = new Map(await Promise.all(names.map(async name => [name, await readFile(new URL(name, directory), 'utf8')] as const)))
  assertDisabledPublication(workflows)
  const withPublisher = new Map(workflows)
  withPublisher.set('product-policy.yml', workflows.get('product-policy.yml') + '\n    run: npm publish\n')
  assert.throws(() => assertDisabledPublication(withPublisher), /must not publish/)
  const withFoundation = new Map(workflows)
  withFoundation.set('product-policy.yml', workflows.get('product-policy.yml') + '\n    run: .bijux/shared/check.sh\n')
  assert.throws(() => assertDisabledPublication(withFoundation), /must not require/)
})
