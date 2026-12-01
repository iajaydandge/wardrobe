import { type CategoryId } from './categories'
import {
  type ComparisonDifference,
  type DontConfuseItem,
  type EntryImage,
  type ProductExample,
  validateComparisonFrontmatter,
  validateGlossaryFrontmatter,
} from './content-schema'
import { parseMarkdownDocument } from './markdown'

export type { ComparisonDifference, DontConfuseItem, EntryImage, ProductExample }

export interface GlossaryEntry {
  slug: string
  title: string
  category: CategoryId
  subcategory: string
  aliases: string[]
  summary: string
  addedAt: string
  featured: boolean
  images: EntryImage[]
  diagram?: string
  related: string[]
  dontConfuseWith: DontConfuseItem[]
  examples: ProductExample[]
  specs: Record<string, string>
  sections: Array<{ heading: string; content: string; html: string }>
  plainText: string
}

export interface ComparisonEntry {
  slug: string
  title: string
  summary: string
  leftSlug: string
  rightSlug: string
  leftLabel: string
  rightLabel: string
  featured: boolean
  differences: ComparisonDifference[]
  sections: Array<{ heading: string; content: string; html: string }>
  plainText: string
}

const rawGlossaryModules = import.meta.glob('../../content/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#*_~>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const glossaryList: GlossaryEntry[] = []
const comparisonList: ComparisonEntry[] = []

for (const [filePath, raw] of Object.entries(rawGlossaryModules)) {
  const match = filePath.match(/content\/([^/]+)\/([^/]+)\.md$/)
  if (!match) continue

  const folder = match[1]
  const fallbackSlug = match[2]
  const parsed = parseMarkdownDocument(raw)

  if (folder === 'comparisons') {
    const { value } = validateComparisonFrontmatter(parsed.data, fallbackSlug)
    comparisonList.push({
      ...value,
      slug: value.slug || fallbackSlug,
      title: value.title || fallbackSlug,
      sections: parsed.sections,
      plainText: stripMarkdown(parsed.body),
    })
    continue
  }

  const { value } = validateGlossaryFrontmatter(parsed.data, folder, fallbackSlug)
  glossaryList.push({
    ...value,
    slug: value.slug || fallbackSlug,
    title: value.title || fallbackSlug,
    sections: parsed.sections,
    plainText: stripMarkdown(parsed.body),
  })
}

glossaryList.sort((a, b) => a.title.localeCompare(b.title))
comparisonList.sort((a, b) => a.title.localeCompare(b.title))

export const ALL_ENTRIES: GlossaryEntry[] = glossaryList
export const ALL_COMPARISONS: ComparisonEntry[] = comparisonList

const entryBySlugMap = new Map<string, GlossaryEntry>(
  ALL_ENTRIES.map((e) => [e.slug, e]),
)

const comparisonBySlugMap = new Map<string, ComparisonEntry>(
  ALL_COMPARISONS.map((c) => [c.slug, c]),
)

export function getEntryBySlug(slug: string): GlossaryEntry | undefined {
  return entryBySlugMap.get(slug)
}

export function getComparisonBySlug(slug: string): ComparisonEntry | undefined {
  return comparisonBySlugMap.get(slug)
}

export function getEntriesByCategory(category: CategoryId): GlossaryEntry[] {
  return ALL_ENTRIES.filter((e) => e.category === category)
}

export function getRecentEntries(limit = 6): GlossaryEntry[] {
  return [...ALL_ENTRIES]
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt) || a.title.localeCompare(b.title))
    .slice(0, limit)
}

export function getFeaturedEntries(limit = 6): GlossaryEntry[] {
  const featured = ALL_ENTRIES.filter((e) => e.featured)
  return (featured.length > 0 ? featured : ALL_ENTRIES).slice(0, limit)
}

export function getRelatedComparisonsForSlug(slug: string): ComparisonEntry[] {
  return ALL_COMPARISONS.filter((c) => c.leftSlug === slug || c.rightSlug === slug)
}
