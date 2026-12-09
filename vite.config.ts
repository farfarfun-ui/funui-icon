import { resolve } from "node:path";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vue()],
  publicDir: false,
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      name: "FarfarfunUiIcon",
      fileName: format => `index.${format}.js`,
      cssFileName: "style"
    },
    rollupOptions: {
      treeshake: true,
      external: [
        "vue",
        "element-plus",
        "@farfarfun-ui/utils",
        "@iconify/vue",
        "@iconify/vue/dist/offline"
      ],
      output: {
        globals: {
          vue: "Vue",
          "element-plus": "ElementPlus",
          "@farfarfun-ui/utils": "FarfarfunUiUtils",
          "@iconify/vue": "IconifyVue",
          "@iconify/vue/dist/offline": "IconifyVueOffline"
        },
        exports: "named"
      }
    }
  }
});
