import { reactRouter } from '@react-router/dev/vite'
import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'
import unoCss from 'unocss/vite'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
  plugins: [
    cloudflare({ viteEnvironment: { name: 'ssr' } }),
    reactRouter(),
    tsconfigPaths(),
    // Per-module mode is required for React Router 7's Vite Environment API.
    // Global mode (default) fails to find vite:css-post plugin in multi-environment
    // setups, causing CSS generation to be silently skipped in production builds.
    unoCss({
      // mode: 'per-module', // COMMENTED OUT TO REPRODUCE BUG
    }),
  ],
})
