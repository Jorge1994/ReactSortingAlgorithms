import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { algorithmInfoRegistry } from "./src/algorithms/infoRegistry";

// Emit a physical entry for every public route so static hosts can serve deep links.
function staticRouteEntries(): Plugin {
  const paths = ['comparison', 'glossary'];
  for (const algorithm of Object.keys(algorithmInfoRegistry)) {
    paths.push(`algorithm/${algorithm}`, `visualize/${algorithm}`);
  }
  return {
    name: 'sortviz-static-routes',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const index = bundle['index.html'];
        if (index?.type !== 'asset') this.error('The build did not generate index.html.');
        for (const path of paths) {
          this.emitFile({ type: 'asset', fileName: `${path}/index.html`, source: index.source });
        }
        this.emitFile({ type: 'asset', fileName: '404.html', source: index.source });
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticRouteEntries()],
});
