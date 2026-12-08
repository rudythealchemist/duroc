import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import type { IncomingMessage } from 'node:http'
import { POST as handleQuote } from './api/quote.js'
import { defineConfig, type Plugin } from 'vite'

function quoteApiPlugin(): Plugin {
  return {
    name: 'quote-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url?.split('?')[0] !== '/api/quote') {
          next()
          return
        }

        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Allow', 'POST')
          res.end()
          return
        }

        try {
          const chunks: Buffer[] = []
          for await (const chunk of req as IncomingMessage) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
          }

          const headers = new Headers()
          for (const [name, value] of Object.entries(req.headers)) {
            if (value !== undefined) headers.set(name, Array.isArray(value) ? value.join(', ') : value)
          }

          const response = await handleQuote(new Request(new URL(req.url, 'http://localhost'), {
            method: 'POST',
            headers,
            body: Buffer.concat(chunks).toString('utf8'),
          }))

          res.statusCode = response.status
          response.headers.forEach((value, name) => res.setHeader(name, value))
          res.end(await response.text())
        } catch (error) {
          next(error)
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), quoteApiPlugin()],
})
