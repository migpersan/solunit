import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const projectRoot = fileURLToPath(new URL('.', import.meta.url))

function prerenderLanding(): Plugin {
  let building = false
  let indexFile = path.join(projectRoot, 'dist', 'index.html')

  return {
    name: 'solunit-prerender',
    // Vercel sirve el index de cada directorio desde la URL sin barra final.
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = new URL(req.url ?? '/', 'http://localhost')
        if (/^\/(?:(?:servicios|proyectos|conocimiento)\/[a-z-]+|aviso-legal|privacidad)$/.test(url.pathname)) {
          req.url = url.pathname + '/index.html' + url.search
        }
        next()
      })
    },
    configResolved(config) {
      building = config.command === 'build'
      indexFile = path.join(config.build.outDir, 'index.html')
    },
    closeBundle() {
      if (!building) return
      if (!existsSync(indexFile)) return

      const result = spawnSync(
        process.execPath,
        [path.join(projectRoot, 'scripts', 'prerender.mjs'), indexFile],
        { cwd: projectRoot, stdio: 'inherit', env: process.env },
      )

      if (result.status !== 0) {
        throw new Error('El prerender de la landing falló.')
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), prerenderLanding()],
})
