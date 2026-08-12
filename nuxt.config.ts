import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxt/image', '@nuxt/icon'],

  components: [{ path: '~/components', pathPrefix: false }],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()]
  },

  image: {
    domains: ['images.unsplash.com'],
    ipx: {
      maxAge: 60 * 60 * 24 * 7
    },
    providers: {
      none: {
        provider: 'none'
      }
    }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [{ rel: 'icon', type: 'image/png', href: '/sapphire%20Addis%20Hotel.png' }]
    }
  },

  icon: {
    mode: 'svg'
  }
})
