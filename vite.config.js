import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  // vue : compile les .vue ; tailwindcss : génère seulement les classes utilisées ;
  // vueDevTools : outils de développement (pas inclus dans le build)
  plugins: [vue(), tailwindcss(), vueDevTools()],
  resolve: {
    // "@" est un raccourci vers le dossier src
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
