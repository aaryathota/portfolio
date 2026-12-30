import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * The public URL of the site, used for canonical, Open Graph and the sitemap.
 * Set SITE_URL once a domain exists; on Render it falls back to RENDER_EXTERNAL_URL and on Vercel to the production URL
 * Vercel exposes at build time. With neither, absolute-URL tags are left out.
 */
const siteUrl = (
  process.env.SITE_URL ||
  process.env.RENDER_EXTERNAL_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
).replace(/\/$/, '')

const TITLE = 'Aarya Thota — Websites that turn visitors into customers'
const DESCRIPTION =
  'Freelance web developer in Breach Candy, Mumbai. Custom websites, web apps and AI tools for businesses. Get a free website mockup on WhatsApp in 24–48 hours.'

/** Case-study slugs, read from the project data so the sitemap never drifts from the site. */
const slugs = [...readFileSync('src/data/projects.ts', 'utf8').matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])

function seo(): Plugin {
  return {
    name: 'portfolio-seo',
    transformIndexHtml() {
      const abs = (p: string) => (siteUrl ? `${siteUrl}${p}` : p)
      const tags = [
        { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
        { tag: 'meta', attrs: { property: 'og:site_name', content: 'Aarya Thota' } },
        { tag: 'meta', attrs: { property: 'og:title', content: TITLE } },
        { tag: 'meta', attrs: { property: 'og:description', content: DESCRIPTION } },
        { tag: 'meta', attrs: { property: 'og:locale', content: 'en_IN' } },
        { tag: 'meta', attrs: { property: 'og:image', content: abs('/og-image.jpg?v=2') } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Aarya Thota, web developer in Mumbai: get a free website mockup on WhatsApp.' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:title', content: TITLE } },
        { tag: 'meta', attrs: { name: 'twitter:description', content: DESCRIPTION } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: abs('/og-image.jpg?v=2') } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
        { tag: 'link', attrs: { rel: 'manifest', href: '/site.webmanifest' } },
        ...(siteUrl
          ? [
              { tag: 'link', attrs: { rel: 'canonical', href: `${siteUrl}/` } },
              { tag: 'meta', attrs: { property: 'og:url', content: `${siteUrl}/` } },
            ]
          : []),
        { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(structuredData()) },
      ]
      return tags.map((t) => ({ ...t, injectTo: 'head' as const }))
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', ...(siteUrl ? [`Sitemap: ${siteUrl}/sitemap.xml`] : [])].join('\n')
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots + '\n' })
      if (!siteUrl) return
      const urls = ['/', ...slugs.map((s) => `/work/${s}`)]
      const sitemap =
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        urls.map((u) => `  <url><loc>${siteUrl}${u}</loc></url>`).join('\n') +
        '\n</urlset>\n'
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
    },
    /** A real page per case study, so opening or refreshing its link works on any static host, with no rewrite rule. */
    writeBundle({ dir = 'dist' }) {
      const home = readFileSync(join(dir, 'index.html'), 'utf8')
      for (const slug of slugs) {
        const html = siteUrl
          ? home
              .replace(`rel="canonical" href="${siteUrl}/"`, `rel="canonical" href="${siteUrl}/work/${slug}"`)
              .replace(`property="og:url" content="${siteUrl}/"`, `property="og:url" content="${siteUrl}/work/${slug}"`)
          : home
        mkdirSync(join(dir, 'work', slug), { recursive: true })
        writeFileSync(join(dir, 'work', slug, 'index.html'), html)
      }
    },
  }
}

/** Person + ProfessionalService. Only facts that are on the site: no ratings, reviews or prices. */
function structuredData() {
  const url = siteUrl ? `${siteUrl}/` : undefined
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': '#person',
        name: 'Aarya Thota',
        jobTitle: 'Freelance Web Developer',
        url,
        email: 'mailto:aaryathota2@gmail.com',
        telephone: '+91 98205 87087',
        address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', addressCountry: 'IN' },
        sameAs: ['https://github.com/aaryathota', 'https://www.instagram.com/tho_aarya_46/'],
      },
      {
        '@type': 'ProfessionalService',
        name: 'Aarya Thota — Web Development',
        description: DESCRIPTION,
        url,
        image: siteUrl ? `${siteUrl}/og-image.jpg` : undefined,
        telephone: '+91 98205 87087',
        areaServed: ['Mumbai', 'India'],
        address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', addressCountry: 'IN' },
        founder: { '@id': '#person' },
        knowsAbout: ['Website design', 'Web development', 'Landing pages', 'E-commerce', 'Web apps', 'AI automation'],
      },
    ],
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
  build: {
    rolldownOptions: {
      output: {
        // Libraries change far less often than site code, so split them into
        // separately cached chunks and keep the entry file small.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/, priority: 30 },
            { name: 'motion', test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/, priority: 20 },
            { name: 'gsap', test: /node_modules[\\/](gsap|lenis)[\\/]/, priority: 20 },
          ],
        },
      },
    },
  },
})
