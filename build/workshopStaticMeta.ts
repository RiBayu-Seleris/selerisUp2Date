import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'
import { WORKSHOP_LIST_PATH, workshopCatalog } from '../src/Data/workshops/index.ts'

const SITE_ORIGIN = 'https://seleris.ai'
const LOCALE = 'id'

type SeoText = {
  title: string
  description: string
}

type StaticPage = {
  seo: SeoText
  path: string
  image: string | null
}

type WorkshopMessages = {
  workshop: Record<string, { seo: SeoText }> & { list: { seo: SeoText } }
}

const MANAGED_META_TAGS =
  /\s*<meta\s+(?:name|property)="(?:description|og:title|og:description|og:url|og:type|og:image|og:locale|twitter:title|twitter:description|twitter:image)"[\s\S]*?\/?>/g

const PAGES = workshopCatalog.map((entry) => ({
  workshop: entry.workshop,
  key: entry.i18nKey,
}))

function escapeHtml(value: unknown): string {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function readMessages(): WorkshopMessages {
  const localeFile = fileURLToPath(new URL(`../src/locales/${LOCALE}.json`, import.meta.url))
  return JSON.parse(fs.readFileSync(localeFile, 'utf8')) as WorkshopMessages
}

function buildSeoTags(page: StaticPage): string {
  const seo = page.seo
  const url = SITE_ORIGIN + page.path
  const image = page.image ? new URL(page.image, SITE_ORIGIN).href : null
  const imageTags = image
    ? [`<meta property="og:image" content="${image}" />`, `<meta name="twitter:image" content="${image}" />`]
    : []

  return [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="id_ID" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    ...imageTags,
  ]
    .map((tag) => `    ${tag}`)
    .join('\n')
}

export function workshopStaticMeta(): Plugin {
  return {
    name: 'workshop-static-meta',
    apply: 'build',
    writeBundle(options) {
      const outDir = options.dir
      if (!outDir) return
      const baseHtml = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      const messages = readMessages()

      const pages: StaticPage[] = PAGES.map((page) => ({
        seo: messages.workshop[page.key].seo,
        path: page.workshop.path,
        image: page.workshop.seo.ogImage,
      }))
      pages.push({
        seo: messages.workshop.list.seo,
        path: WORKSHOP_LIST_PATH,
        image: null,
      })

      for (const page of pages) {
        const html = baseHtml.replace(MANAGED_META_TAGS, '').replace('</head>', `${buildSeoTags(page)}\n  </head>`)
        const target = path.join(outDir, page.path, 'index.html')
        fs.mkdirSync(path.dirname(target), { recursive: true })
        fs.writeFileSync(target, html)
      }
    },
  }
}
