// astro.config.mjs
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import svelte from "@astrojs/svelte";
// import solid from "@astrojs/solid-js"; // Assuming not used for now

export default defineConfig({
  integrations: [
    react({
      include: ['**/react/*.jsx']
    }),
    svelte({
      include: ['**/*.svelte']
    }),
    // solid({ // If you don't plan to use SolidJS, you can remove this and the dependency.
    //   include: ['**/solid/*.{jsx,tsx}']
    // })
  ],
  site: "https://safepassage4ukraine.org",
  server: {
    port: 3000,
  },
  vite: {
    ssr: {
      noExternal: ["@mui/material", "@emotion/react", "@emotion/styled"],
    },
    resolve: {
      alias: {
        '@donation': '/src/components/donation'
      }
    }
  },
});
