import { createServer, defineConfig, loadEnv, type Plugin } from 'vite'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

import { metadata } from './src/app/data/site-content.json'
import { resolveContactBuildConfig } from './src/app/lib/contact-build-config'
import { escapeHtml } from './src/app/lib/page-html'

// What the site is and who it is about, for search engines: the site's name,
// and a profile page whose subject is the person.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: metadata.person.name, alternateName: 'Howe Creative', url: metadata.person.url },
    { '@type': 'ProfilePage', url: metadata.person.url, mainEntity: metadata.person },
  ],
}

/** After the build, writes the finished HTML for each page into the output. */
const prerender = (): Plugin => {
  let outDir = 'dist'
  return {
    name: 'portfolio-prerender',
    apply: 'build',
    configResolved: config => { outDir = path.resolve(config.root, config.build.outDir) },
    closeBundle: async () => {
      const server = await createServer({
        server: { middlewareMode: true, hmr: false, ws: false, watch: null },
        appType: 'custom',
        logLevel: 'error',
      })
      try {
        const { prerenderPages } = await server.ssrLoadModule('/src/app/prerender.tsx') as typeof import('./src/app/prerender')
        const pages = await prerenderPages(await readFile(path.join(outDir, 'index.html'), 'utf8'))
        await Promise.all(Object.entries(pages).map(([file, html]) => writeFile(path.join(outDir, file), html)))
      } finally {
        await server.close()
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const { contactTransport, publicEmailAccessKey } = resolveContactBuildConfig({
    ...env,
    ...process.env,
  })

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'portfolio-metadata',
        transformIndexHtml: html => html
          .replaceAll('%SITE_TITLE%', () => escapeHtml(metadata.title))
          .replaceAll('%SITE_DESCRIPTION%', () => escapeHtml(metadata.description))
          .replaceAll('%SOCIAL_TITLE%', () => escapeHtml(metadata.socialTitle))
          .replaceAll('%SITE_NAME%', () => escapeHtml(metadata.siteName))
          .replaceAll('%SITE_SCHEMA%', () => JSON.stringify(schema).replaceAll('<', '\\u003c')),
      },
      prerender(),
    ],
    define: {
      // Free-plan Web3Forms keys are public form identifiers. Server transport
      // deliberately omits the key and uses WEB3FORMS_SERVER_ACCESS_KEY in API.
      'import.meta.env.VITE_CONTACT_TRANSPORT': JSON.stringify(contactTransport),
      'import.meta.env.VITE_EMAIL_ACCESS_KEY': JSON.stringify(publicEmailAccessKey),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    assetsInclude: ['**/*.svg', '**/*.csv'],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            icons: ['lucide-react'],
          },
        },
      },
    },
  }
})
