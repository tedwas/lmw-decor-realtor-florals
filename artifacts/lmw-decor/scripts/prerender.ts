import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import react from '@vitejs/plugin-react';
import { build, type Plugin } from 'vite';

interface PrerenderOptions {
  root: string;
  base: string;
}

export function prerenderHomepage({
  root,
  base,
}: PrerenderOptions): Plugin {
  return {
    name: 'lmw-prerender-homepage',
    apply: 'build',
    async closeBundle() {
      const temporaryDirectory = path.join(root, 'dist', '.prerender');
      const outputDirectory = path.join(root, 'dist', 'public');
      const outputHtmlPath = path.join(outputDirectory, 'index.html');

      await rm(temporaryDirectory, { recursive: true, force: true });
      await mkdir(temporaryDirectory, { recursive: true });

      try {
        await build({
          configFile: false,
          root,
          base,
          plugins: [react()],
          resolve: {
            alias: {
              '@': path.join(root, 'src'),
            },
            dedupe: ['react', 'react-dom'],
          },
          build: {
            ssr: path.join(root, 'scripts', 'prerender-entry.tsx'),
            outDir: temporaryDirectory,
            emptyOutDir: true,
            rollupOptions: {
              output: {
                entryFileNames: 'entry.mjs',
              },
            },
          },
        });

        const entryUrl = `${pathToFileURL(
          path.join(temporaryDirectory, 'entry.mjs'),
        ).href}?build=${Date.now()}`;
        const { renderHomepage } = (await import(entryUrl)) as {
          renderHomepage: () => string;
        };
        const appHtml = renderHomepage();
        const documentHtml = await readFile(outputHtmlPath, 'utf8');
        const emptyRoot = '<div id="root"></div>';

        if (!documentHtml.includes(emptyRoot)) {
          throw new Error(
            `Unable to prerender: ${outputHtmlPath} does not contain ${emptyRoot}`,
          );
        }

        await writeFile(
          outputHtmlPath,
          documentHtml.replace(
            emptyRoot,
            `<div id="root">${appHtml}</div>`,
          ),
        );
      } finally {
        await rm(temporaryDirectory, { recursive: true, force: true });
      }
    },
  };
}