// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { existsSync } from 'node:fs';

// Match the public game folder URLs that Pages and Astro preview serve.
// Vite otherwise treats /game/ as an Astro route and returns a 404.
const demoIndex = {
  name: 'local-demo-index',
  /** @param {import('vite').ViteDevServer} server */
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const path = req.url?.split('?')[0];
      if (
        path &&
        /^\/[a-z0-9-]+\/$/i.test(path) &&
        existsSync(new URL('./public' + path + 'index.html', import.meta.url))
      ) {
        req.url = req.url?.replace(path, path + 'index.html');
      }
      next();
    });
  },
};

/**
 * Astro 5's setup hook exposes the command, but not the Vite mode. Read the
 * CLI flag used by build:lab before injecting any review page into the graph.
 * Keeping these entrypoints outside pages also excludes their hoisted scripts
 * from an ordinary production build.
 * @returns {import('astro').AstroIntegration}
 */
function reviewRoutes() {
  const modeFlag = process.argv.findIndex((arg) => arg === '--mode');
  const mode =
    process.argv.find((arg) => arg.startsWith('--mode='))?.slice(7) ??
    (modeFlag >= 0 ? process.argv[modeFlag + 1] : undefined);
  return {
    name: 'portfolio-review-routes',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command !== 'dev' && mode !== 'lab' && mode !== 'palettes') return;
        for (const name of ['editorial', 'studio', 'field-notes', 'observatory'])
          injectRoute({
            pattern: `/portfolio/${name}/`,
            entrypoint: new URL(`./src/review/portfolio/${name}.astro`, import.meta.url),
          });
        for (const name of ['directions', 'alternate'])
          injectRoute({
            pattern: `/${name}/`,
            entrypoint: new URL(`./src/review/${name}.astro`, import.meta.url),
          });
      },
    },
  };
}

/**
 * Resolve the design lab to an empty component unless the build asked for it.
 *
 * Base.astro already gates whether the panel renders, and a plain build has no
 * lab markup and no lab styles in it. Its client script is the exception:
 * Astro hoists the `<script>` of every `.astro` file in the module graph and
 * writes it into `_astro` as its own chunk, and a dead branch around the
 * import does not take the file out of the graph. That chunk is unreachable -
 * nothing on the page loads it - but it is still a file on the site, and
 * "review furniture ships nowhere near production" should be true of the
 * bytes and not only of the page.
 *
 * A dev server always resolves the real one - the plugin only applies to
 * builds - and `--mode lab` (or the older `palettes`) reaches it as Vite's own
 * mode, which is the same string `import.meta.env.MODE` gets.
 */
function labOnlyInLabBuilds() {
  let wanted = false;
  return {
    name: 'lab-only-in-lab-builds',
    apply: /** @type {const} */ ('build'),
    enforce: /** @type {const} */ ('pre'),
    config(/** @type {unknown} */ _config, /** @type {{ mode: string }} */ env) {
      wanted = env.mode === 'lab' || env.mode === 'palettes';
    },
    resolveId(/** @type {string} */ id) {
      if (wanted || !id.endsWith('components/Lab.astro')) return null;
      return '\0empty-lab';
    },
    load(/** @type {string} */ id) {
      return id === '\0empty-lab' ? 'export default () => null;' : null;
    },
  };
}

// GitHub Pages user site: served from the repository root, so no `base` path.
// Everything under public/ is copied to dist/ verbatim, which is what keeps the
// legacy demo URLs (/grinchjump.html, /pewpew/public/index.html, ...) alive.
export default defineConfig({
  site: 'https://aj8uppal.github.io',
  integrations: [react(), reviewRoutes()],
  build: { inlineStylesheets: 'auto' },
  image: {
    // Sharp emits the responsive AVIF/WebP variants for the project imagery.
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
  devToolbar: { enabled: false },
  vite: { plugins: [demoIndex, labOnlyInLabBuilds()] },
});
