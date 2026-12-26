import { SITE } from '@/data/site'

export default function sitemap() {
  const now = new Date()
  return [
    { url: SITE, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE}/resume`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/libreguitar`, lastModified: new Date('2026-12-26'), changeFrequency: 'monthly', priority: 0.8 },
  ]
}
