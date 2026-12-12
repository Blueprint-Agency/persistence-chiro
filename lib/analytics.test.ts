/**
 * The analytics gate. Run: `npm test`
 *
 * Only Vercel's production deployment may load the GTM container. A preview build once
 * shipped the live container because the gate read `NODE_ENV`, which is "production" on every
 * `next build`. Each case imports lib/analytics.ts in a fresh process, because the gate is
 * read once at module load, the way a build reads it.
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'

function tagManagerIdWith(env: Record<string, string>): string | null {
  const childEnv: NodeJS.ProcessEnv = { ...process.env, ...env }
  // Must not leak in from the shell running the tests.
  if (!('VERCEL_ENV' in env)) delete childEnv.VERCEL_ENV
  delete childEnv.NEXT_PUBLIC_GTM_ID
  const out = execFileSync(
    process.execPath,
    [
      '--disable-warning=ExperimentalWarning',
      '--input-type=module',
      '-e',
      "const m = await import('./lib/analytics.ts'); console.log(JSON.stringify(m.TAG_MANAGER_ID))",
    ],
    { env: childEnv, encoding: 'utf8' },
  )
  return JSON.parse(out.trim())
}

test('a preview build ships no GTM, even though NODE_ENV is production', () => {
  assert.equal(tagManagerIdWith({ VERCEL_ENV: 'preview', NODE_ENV: 'production' }), null)
})

test('a local build and the dev server ship no GTM', () => {
  assert.equal(tagManagerIdWith({ NODE_ENV: 'production' }), null)
  assert.equal(tagManagerIdWith({ VERCEL_ENV: 'development', NODE_ENV: 'development' }), null)
})

test('the production deployment loads the clinic container', () => {
  assert.equal(tagManagerIdWith({ VERCEL_ENV: 'production' }), 'GTM-5SNV5K3J')
})
