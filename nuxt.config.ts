export default defineNuxtConfig({
  ssr: false,
  css: [
    "vuetify/lib/styles/main.sass",
    "@/assets/css/index.css",
    "@/assets/css/style.css",
    "@mdi/font/css/materialdesignicons.min.css",
  ],
  build: {
    transpile: ["vuetify"],
  },
  vite: {
    define: {
      "process.env.DEBUG": false,
    },
  },
  modules: ["@sidebase/nuxt-auth", "@pinia/nuxt", "nuxt-primevue"],
  auth: {
    provider: {
      type: "local",
    },
  },
  typescript: {
    strict: false,
  },
  telemetry: false,
  app: {
    head: {
      title: 'Salonnz App', // Default title for all pages
      titleTemplate: 'Salonnz App', // Prevents additional titles from appending
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { hid: 'description', name: 'description', content: 'Welcome to Salonnz' }
      ]
    }
  },
});
