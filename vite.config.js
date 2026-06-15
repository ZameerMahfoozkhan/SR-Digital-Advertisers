import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
        portfolio: resolve(__dirname, 'portfolio.html'),
        blog: resolve(__dirname, 'blog.html'),
        careers: resolve(__dirname, 'careers.html'),
        services: resolve(__dirname, 'services.html'),
        seo: resolve(__dirname, 'services/seo.html'),
        googleAds: resolve(__dirname, 'services/google-ads.html'),
        socialMedia: resolve(__dirname, 'services/social-media.html'),
        webDevelopment: resolve(__dirname, 'services/web-development.html'),
        branding: resolve(__dirname, 'services/branding.html'),
        privacyPolicy: resolve(__dirname, 'legal/privacy-policy.html'),
        terms: resolve(__dirname, 'legal/terms.html'),
        refundPolicy: resolve(__dirname, 'legal/refund-policy.html'),
        cookiePolicy: resolve(__dirname, 'legal/cookie-policy.html'),
        disclaimer: resolve(__dirname, 'legal/disclaimer.html'),
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
