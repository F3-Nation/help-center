import { defineConfig } from 'astro/config';
import externalLinks from './scripts/external-links.mjs';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
export default defineConfig({
  site: 'https://help.f3nation.com',
  redirects: { '/admin/change-workout-weekday/': '/admin/edit-recurring-event/' },
  markdown: { rehypePlugins: [externalLinks] },
  integrations: [sitemap({
    filter: (url) => !new URL(url).pathname.startsWith('/preview/'),
  }), starlight({
    title: 'F3 Tech Help',
    logo: { src: './src/assets-f3-logo.svg', alt: 'F3 Nation', replacesTitle: false },
    description: 'Practical guidance for F3 Nation technology.',
    customCss: ['./src/styles/custom.css'],
    components: { EditLink: './src/components/ArticleFooterLinks.astro', Search: './src/components/Search.astro', MarkdownContent: './src/components/ArticleContent.astro', SiteTitle: './src/components/SiteBrand.astro', ThemeSelect: './src/components/ThemePicker.astro' },
    sidebar: [
      { label: 'Help center', link: '/' },
      { label: 'About this help center', slug: 'overview' },
      { label: 'Troubleshooting', items: [{ autogenerate: { directory: 'troubleshooting' } }] },
      { label: 'For PAX', items: [{ autogenerate: { directory: 'pax' } }] },
      { label: 'For admins', items: [{ autogenerate: { directory: 'admin' } }] },
      { label: 'Contributor guide', slug: 'contributing' },
    ],
  })],
});
