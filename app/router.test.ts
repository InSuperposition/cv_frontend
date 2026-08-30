import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { router } from './router.ts'
import { routes } from './routes.ts'

// The cv_oci pipeline's smoke and deploy Tasks probe GET /healthz and expect
// 200. GET / must also stay a 200 (SSR + asset graph). These run under
// `npm test` (NODE_ENV=test node --import remix/node-tsx --test).

describe('router', () => {
  it('GET /healthz -> 200 text/plain', async () => {
    const res = await router.fetch(new Request('http://localhost' + routes.healthz.href()))
    assert.equal(res.status, 200)
    assert.match(res.headers.get('content-type') ?? '', /text\/plain/)
    assert.equal((await res.text()).trim(), 'ok')
  })

  it('GET / -> 200', async () => {
    const res = await router.fetch(new Request('http://localhost' + routes.home.href()))
    assert.equal(res.status, 200)
    assert.match(await res.text(), /Welcome to/)
  })

  it('unknown route -> 404', async () => {
    const res = await router.fetch(new Request('http://localhost/nope'))
    assert.equal(res.status, 404)
  })
})
