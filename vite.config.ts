import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { GET as getContributions } from './api/contributions'

// Vercel runs the files in /api by itself. This does the same for dev and preview.
function apiRoutes(): Plugin {
  const serveContributions: Connect.NextHandleFunction = async (_req, res) => {
    const response = await getContributions()
    res.statusCode = response.status
    response.headers.forEach((value, name) => res.setHeader(name, value))
    res.end(await response.text())
  }

  return {
    name: 'api-routes',
    configureServer: server => {
      server.middlewares.use('/api/contributions', serveContributions)
    },
    configurePreviewServer: server => {
      server.middlewares.use('/api/contributions', serveContributions)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const port = Number(env.PORT) || 5173

  return {
    plugins: [
      react(),
      tailwindcss(),
      apiRoutes()
    ],
    server: { port },
    preview: { port, allowedHosts: true },
  }
})
