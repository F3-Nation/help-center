import { defineConfig } from 'astro/config';
import externalLinks from './scripts/external-links.mjs';
import starlight from '@astrojs/starlight';
export default defineConfig({
  site: 'https://F3-Nation.github.io',
  base: '/help-center',
  markdown: { rehypePlugins: [externalLinks] },
  integrations: [starlight({
    title: 'F3 Tech Help',
    logo: { src: './src/assets-f3-logo.svg', alt: 'F3 Nation', replacesTitle: false },
    description: 'An unofficial proof of concept for practical F3 tech guidance.',
    customCss: ['./src/styles/custom.css'],
    sidebar: [
      { label: 'Help center', link: '/' },
      { label: 'About the POC', slug: 'overview' },
      { label: 'Troubleshooting', items: [{ autogenerate: { directory: 'troubleshooting' } }] },
      { label: 'For PAX', items: [{ autogenerate: { directory: 'pax' } }] },
      { label: 'For admins', items: [{ autogenerate: { directory: 'admin' } }] },
      { label: 'Contributor guide', slug: 'contributing' },
    ],
  })],
});
