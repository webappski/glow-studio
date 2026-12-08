export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  app: {
    head: {
      // title, description and <html lang> are set per language in pages/index.vue (locales/*.ts)
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#1A1715' },
        // Fictional example business — keep it out of search and AI answers
        { name: 'robots', content: 'noindex, nofollow' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap',
        },
      ],
    },
  },
  vue: {
    compilerOptions: {
      isCustomElement: (tag) => tag === 'typeless-form',
    }
  },
  css: ['~/assets/css/main.css'],
  routeRules: { '/**': { headers: { 'X-Robots-Tag': 'noindex' } } },
});
