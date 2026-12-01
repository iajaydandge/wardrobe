import { CATEGORY_MAP, getEntryUrl } from './categories'
import { ALL_COMPARISONS, ALL_ENTRIES } from './content'
import { SHOPPING_GUIDE_TERMS } from '../data/shopping-guide'

export interface SearchResult {
  id: string
  kind: 'entry' | 'fabric' | 'comparison' | 'guide'
  title: string
  subtitle: string
  url: string
  matchedAlias?: string
  score: number
}

function normalize(text: string): string {
  return text.toLowerCase().replace(/[-_]/g, ' ').replace(/\s+/g, ' ').trim()
}

export function searchEncyclopedia(rawQuery: string, limit = 16): SearchResult[] {
  const query = normalize(rawQuery)
  if (!query) return []

  const tokens = query.split(' ').filter(Boolean)
  const results: SearchResult[] = []

  for (const entry of ALL_ENTRIES) {
    const titleNorm = normalize(entry.title)
    const catLabel = normalize(CATEGORY_MAP[entry.category]?.label || entry.category)
    const subcatNorm = normalize(entry.subcategory)
    const summaryNorm = normalize(entry.summary)
    const relatedNorm = normalize(entry.related.join(' '))
    const bodyNorm = normalize(entry.plainText)

    let score = 0
    let matchedAlias: string | undefined

    if (titleNorm === query) {
      score += 120
    } else if (titleNorm.startsWith(query)) {
      score += 85
    } else if (titleNorm.includes(query)) {
      score += 60
    }

    for (const alias of entry.aliases) {
      const aliasNorm = normalize(alias)
      if (aliasNorm === query) {
        score += 110
        matchedAlias = alias
        break
      } else if (aliasNorm.startsWith(query)) {
        score += 80
        matchedAlias = alias
        break
      } else if (aliasNorm.includes(query)) {
        score += 55
        matchedAlias = alias
        break
      }
    }

    if (catLabel.includes(query) || subcatNorm.includes(query)) {
      score += 32
    }
    if (summaryNorm.includes(query)) {
      score += 24
    }
    if (relatedNorm.includes(query)) {
      score += 18
    }
    if (bodyNorm.includes(query)) {
      score += 10
    }

    // Multi-word token fallback
    if (score === 0 && tokens.length > 1) {
      const haystack = `${titleNorm} ${entry.aliases.map(normalize).join(' ')} ${catLabel} ${subcatNorm} ${summaryNorm}`
      if (tokens.every((t) => haystack.includes(t))) {
        score += 25
      }
    }

    if (score > 0) {
      results.push({
        id: `entry-${entry.slug}`,
        kind: entry.category === 'fabrics' ? 'fabric' : 'entry',
        title: entry.title,
        subtitle: `${CATEGORY_MAP[entry.category]?.shortLabel || entry.category} · ${entry.subcategory}`,
        url: getEntryUrl(entry),
        matchedAlias,
        score,
      })
    }
  }

  for (const comp of ALL_COMPARISONS) {
    const titleNorm = normalize(comp.title)
    const summaryNorm = normalize(comp.summary)
    let score = 0
    if (titleNorm.includes(query)) score += 70
    else if (summaryNorm.includes(query)) score += 22
    else if (tokens.every((t) => `${titleNorm} ${summaryNorm}`.includes(t))) score += 25

    if (score > 0) {
      results.push({
        id: `comp-${comp.slug}`,
        kind: 'comparison',
        title: comp.title,
        subtitle: 'Comparison',
        url: `/compare/${comp.slug}`,
        score,
      })
    }
  }

  for (const term of SHOPPING_GUIDE_TERMS) {
    const titleNorm = normalize(term.term)
    const summaryNorm = normalize(term.shortAnswer)
    let score = 0
    if (titleNorm === query) score += 95
    else if (titleNorm.includes(query)) score += 55
    else if (summaryNorm.includes(query)) score += 18

    if (score > 0) {
      results.push({
        id: `guide-${term.id}`,
        kind: 'guide',
        title: term.term,
        subtitle: 'Shopping Terminology Guide',
        url: `/shopping-guide#${term.id}`,
        score,
      })
    }
  }

  return results
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
    .slice(0, limit)
}
