import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: '行程管家',
        short_name: '行程管家',
        description: '个人待办与黄历',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/icons/app-icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/app-icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
        skipWaiting: true,
        clientsClaim: true,
        // 这个 Service Worker 的 scope 是根路径 "/"，默认会把同域名下所有路径的导航请求
        // 都兜底回自己的 index.html（比如后来在同一个 github.io 域名下用子路径部署的
        // "chef" 项目站点，否则会被这里拦截显示成行程管家的界面）。
        // 以后在这个域名下加新的子路径项目站点，记得把路径加进这个名单
        navigateFallbackDenylist: [/^\/chef\//],
      },
    }),
  ],
})
