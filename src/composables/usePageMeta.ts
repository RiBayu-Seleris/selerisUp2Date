import { useEffect, useRef } from 'react'

const SITE_ORIGIN = 'https://seleris.ai'

const TAGS = [
  { key: 'description', attr: 'name', name: 'description' },
  { key: 'title', attr: 'property', name: 'og:title' },
  { key: 'description', attr: 'property', name: 'og:description' },
  { key: 'url', attr: 'property', name: 'og:url' },
  { key: 'image', attr: 'property', name: 'og:image' },
  { key: 'type', attr: 'property', name: 'og:type' },
  { key: 'title', attr: 'name', name: 'twitter:title' },
  { key: 'description', attr: 'name', name: 'twitter:description' },
  { key: 'image', attr: 'name', name: 'twitter:image' },
] as const

export interface PageMeta {
  title?: string | null
  description?: string | null
  path?: string | null
  image?: string | null
  type?: string | null
}

interface TrackedTags {
  previous: Map<HTMLMetaElement, string | null>
  created: HTMLMetaElement[]
  canonical: HTMLLinkElement | null
  previousCanonical: string | null
  canonicalCreated: boolean
}

export function usePageMeta({ title, description, path, image, type }: PageMeta): void {
  const trackedTags = useRef<TrackedTags | null>(null)

  useEffect(() => {
    const tags: TrackedTags = {
      previous: new Map(),
      created: [],
      canonical: null,
      previousCanonical: null,
      canonicalCreated: false,
    }
    trackedTags.current = tags

    return () => {
      tags.previous.forEach((content, element) => {
        if (content === null) element.removeAttribute('content')
        else element.setAttribute('content', content)
      })
      tags.created.forEach((element) => element.remove())
      if (tags.canonical) {
        if (tags.canonicalCreated) tags.canonical.remove()
        else if (tags.previousCanonical !== null) tags.canonical.setAttribute('href', tags.previousCanonical)
      }
      trackedTags.current = null
    }
  }, [])

  useEffect(() => {
    const tags = trackedTags.current
    if (!tags) return

    const values = {
      title,
      description,
      url: path ? SITE_ORIGIN + path : undefined,
      image: image ? new URL(image, SITE_ORIGIN).href : undefined,
      type: type || 'website',
    }

    for (const { key, attr, name } of TAGS) {
      const value = values[key]
      if (!value) continue

      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attr, name)
        document.head.appendChild(element)
        tags.created.push(element)
      } else if (!tags.previous.has(element)) {
        tags.previous.set(element, element.getAttribute('content'))
      }
      element.setAttribute('content', value)
    }

    if (values.url) {
      tags.canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
      if (!tags.canonical) {
        tags.canonical = document.createElement('link')
        tags.canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(tags.canonical)
        tags.canonicalCreated = true
      } else if (tags.previousCanonical === null && !tags.canonicalCreated) {
        tags.previousCanonical = tags.canonical.getAttribute('href')
      }
      tags.canonical.setAttribute('href', values.url)
    }
  }, [title, description, path, image, type])
}
