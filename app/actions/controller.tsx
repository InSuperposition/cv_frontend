import { createController } from 'remix/router'

import { assetServer } from '../assets.ts'
import { routes } from '../routes.ts'
import { HomePage } from './home-page.tsx'

export default createController(routes, {
  actions: {
    async assets(context) {
      return (
        (await assetServer.fetch(context.request)) ?? new Response('Not Found', { status: 404 })
      )
    },
    // Liveness probe for the cv_oci pipeline (smoke + deploy Tasks). Plain 200,
    // no SSR and no asset work — only reachable once server.ts has finished
    // importing, so the asset graph is already warm (see cv_oci
    // docs/frontend-contract.md).
    healthz() {
      return new Response('ok\n', {
        status: 200,
        headers: { 'content-type': 'text/plain; charset=utf-8' },
      })
    },
    home(context) {
      return context.render(<HomePage />)
    },
  },
})
