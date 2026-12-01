import { defineConfig, loadEnv } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

import { metadata } from './src/app/data/site-content.json'
import { resolveContactBuildConfig } from './src/app/lib/contact-build-config'

const escapeHtml = (text: string) => text
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')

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
          .replaceAll('%SITE_PERSON%', () => JSON.stringify(metadata.person).replaceAll('<', '\\u003c')),
      },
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
