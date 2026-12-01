import { isCategoryId, type CategoryId } from './categories'

export const ALLOWED_IMAGE_VIEWS = ['front', 'back', 'side', 'detail', 'diagram'] as const
export type ImageView = (typeof ALLOWED_IMAGE_VIEWS)[number]

export const ALLOWED_DIAGRAMS = [
  'straight-vs-tapered',
  'oxford-vs-derby',
  'knit-vs-weave',
  'fit-spectrum',
] as const
export type DiagramKind = (typeof ALLOWED_DIAGRAMS)[number]

export interface EntryImage {
  src: string
  alt: string
  caption?: string
  view?: ImageView
}

export interface DontConfuseItem {
  slug: string
  reason: string
}

export interface ProductExample {
  brand: string
  product: string
  note?: string
  image?: string
}

export interface GlossaryFrontmatter {
  title: string
  slug: string
  category: CategoryId
  subcategory: string
  aliases: string[]
  summary: string
  addedAt: string
  featured: boolean
  images: EntryImage[]
  diagram?: DiagramKind
  related: string[]
  dontConfuseWith: DontConfuseItem[]
  examples: ProductExample[]
  specs: Record<string, string>
}

export interface ComparisonDifference {
  aspect: string
  left: string
  right: string
}

export interface ComparisonFrontmatter {
  title: string
  slug: string
  summary: string
  leftSlug: string
  rightSlug: string
  leftLabel: string
  rightLabel: string
  featured: boolean
  differences: ComparisonDifference[]
}

const GLOSSARY_ALLOWED_KEYS = new Set([
  'title',
  'slug',
  'category',
  'subcategory',
  'aliases',
  'summary',
  'addedAt',
  'featured',
  'images',
  'diagram',
  'related',
  'dontConfuseWith',
  'examples',
  'specs',
])

const COMPARISON_ALLOWED_KEYS = new Set([
  'title',
  'slug',
  'summary',
  'leftSlug',
  'rightSlug',
  'leftLabel',
  'rightLabel',
  'featured',
  'differences',
])

const KEBAB_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

function requireNonEmptyString(
  data: Record<string, unknown>,
  key: string,
  errors: string[],
): string {
  const val = data[key]
  if (typeof val !== 'string' || !val.trim()) {
    errors.push(`"${key}" must be a non-empty string`)
    return ''
  }
  return val.trim()
}

function validateStringArray(
  val: unknown,
  key: string,
  errors: string[],
): string[] {
  if (val === undefined) return []
  if (!Array.isArray(val) || val.some((v) => typeof v !== 'string' || !v.trim())) {
    errors.push(`"${key}" must be an array of non-empty strings`)
    return []
  }
  return val.map((v) => v.trim())
}

export function validateGlossaryFrontmatter(
  data: Record<string, unknown>,
  folder: string,
  filenameSlug: string,
): { value: GlossaryFrontmatter; errors: string[] } {
  const errors: string[] = []

  for (const key of Object.keys(data)) {
    if (!GLOSSARY_ALLOWED_KEYS.has(key)) {
      errors.push(`Unknown frontmatter field "${key}"`)
    }
  }

  const title = requireNonEmptyString(data, 'title', errors)
  const slug = requireNonEmptyString(data, 'slug', errors)
  if (slug && !KEBAB_SLUG_RE.test(slug)) {
    errors.push(`"slug" ("${slug}") must be lower-kebab-case`)
  }
  if (slug && slug !== filenameSlug) {
    errors.push(`"slug" ("${slug}") does not match filename "${filenameSlug}.md"`)
  }

  const rawCategory = requireNonEmptyString(data, 'category', errors)
  let category: CategoryId = 'upperwear'
  if (rawCategory && !isCategoryId(rawCategory)) {
    errors.push(`Invalid "category" ("${rawCategory}")`)
  } else if (rawCategory) {
    category = rawCategory as CategoryId
    if (category !== folder) {
      errors.push(`"category" ("${category}") does not match folder "${folder}/"`)
    }
  }

  const subcategory = requireNonEmptyString(data, 'subcategory', errors)
  const summary = requireNonEmptyString(data, 'summary', errors)
  const addedAt = requireNonEmptyString(data, 'addedAt', errors)
  if (addedAt && !DATE_RE.test(addedAt)) {
    errors.push(`"addedAt" ("${addedAt}") must use YYYY-MM-DD format`)
  }

  let featured = false
  if (data.featured !== undefined) {
    if (typeof data.featured !== 'boolean') {
      errors.push('"featured" must be a boolean')
    } else {
      featured = data.featured
    }
  }

  const aliases = validateStringArray(data.aliases, 'aliases', errors)
  const related = validateStringArray(data.related, 'related', errors)

  let diagram: DiagramKind | undefined
  if (data.diagram !== undefined) {
    if (
      typeof data.diagram !== 'string' ||
      !ALLOWED_DIAGRAMS.includes(data.diagram as DiagramKind)
    ) {
      errors.push(`"diagram" must be one of: ${ALLOWED_DIAGRAMS.join(', ')}`)
    } else {
      diagram = data.diagram as DiagramKind
    }
  }

  const images: EntryImage[] = []
  if (data.images !== undefined) {
    if (!Array.isArray(data.images)) {
      errors.push('"images" must be an array')
    } else {
      data.images.forEach((item, idx) => {
        if (!item || typeof item !== 'object' || Array.isArray(item)) {
          errors.push(`"images[${idx}]" must be an object`)
          return
        }
        const rec = item as Record<string, unknown>
        if (typeof rec.src !== 'string' || !rec.src.trim()) {
          errors.push(`"images[${idx}].src" must be a non-empty string`)
        }
        if (typeof rec.alt !== 'string' || !rec.alt.trim()) {
          errors.push(`"images[${idx}].alt" must be a non-empty string`)
        }
        if (
          rec.view !== undefined &&
          (typeof rec.view !== 'string' ||
            !ALLOWED_IMAGE_VIEWS.includes(rec.view as ImageView))
        ) {
          errors.push(
            `"images[${idx}].view" must be one of: ${ALLOWED_IMAGE_VIEWS.join(', ')}`,
          )
        }
        images.push({
          src: String(rec.src || '').trim(),
          alt: String(rec.alt || '').trim(),
          caption: typeof rec.caption === 'string' ? rec.caption.trim() : undefined,
          view: typeof rec.view === 'string' ? (rec.view as ImageView) : undefined,
        })
      })
    }
  }

  const dontConfuseWith: DontConfuseItem[] = []
  if (data.dontConfuseWith !== undefined) {
    if (!Array.isArray(data.dontConfuseWith)) {
      errors.push('"dontConfuseWith" must be an array')
    } else {
      data.dontConfuseWith.forEach((item, idx) => {
        if (!item || typeof item !== 'object' || Array.isArray(item)) {
          errors.push(`"dontConfuseWith[${idx}]" must be an object`)
          return
        }
        const rec = item as Record<string, unknown>
        if (typeof rec.slug !== 'string' || !rec.slug.trim()) {
          errors.push(`"dontConfuseWith[${idx}].slug" must be a non-empty string`)
        }
        if (typeof rec.reason !== 'string' || !rec.reason.trim()) {
          errors.push(`"dontConfuseWith[${idx}].reason" must be a non-empty string`)
        }
        dontConfuseWith.push({
          slug: String(rec.slug || '').trim(),
          reason: String(rec.reason || '').trim(),
        })
      })
    }
  }

  const examples: ProductExample[] = []
  if (data.examples !== undefined) {
    if (!Array.isArray(data.examples)) {
      errors.push('"examples" must be an array')
    } else {
      data.examples.forEach((item, idx) => {
        if (!item || typeof item !== 'object' || Array.isArray(item)) {
          errors.push(`"examples[${idx}]" must be an object`)
          return
        }
        const rec = item as Record<string, unknown>
        if (typeof rec.brand !== 'string' || !rec.brand.trim()) {
          errors.push(`"examples[${idx}].brand" must be a non-empty string`)
        }
        if (typeof rec.product !== 'string' || !rec.product.trim()) {
          errors.push(`"examples[${idx}].product" must be a non-empty string`)
        }
        examples.push({
          brand: String(rec.brand || '').trim(),
          product: String(rec.product || '').trim(),
          note: typeof rec.note === 'string' && rec.note.trim() ? rec.note.trim() : undefined,
          image:
            typeof rec.image === 'string' && rec.image.trim() ? rec.image.trim() : undefined,
        })
      })
    }
  }

  const specs: Record<string, string> = {}
  if (data.specs !== undefined) {
    if (!data.specs || typeof data.specs !== 'object' || Array.isArray(data.specs)) {
      errors.push('"specs" must be a key-value map')
    } else {
      for (const [k, v] of Object.entries(data.specs)) {
        if (v === null || v === undefined || !String(v).trim()) {
          errors.push(`"specs.${k}" must be a non-empty value`)
        } else {
          specs[k] = String(v).trim()
        }
      }
    }
  }

  return {
    value: {
      title,
      slug,
      category,
      subcategory,
      aliases,
      summary,
      addedAt,
      featured,
      images,
      diagram,
      related,
      dontConfuseWith,
      examples,
      specs,
    },
    errors,
  }
}

export function validateComparisonFrontmatter(
  data: Record<string, unknown>,
  filenameSlug: string,
): { value: ComparisonFrontmatter; errors: string[] } {
  const errors: string[] = []

  for (const key of Object.keys(data)) {
    if (!COMPARISON_ALLOWED_KEYS.has(key)) {
      errors.push(`Unknown frontmatter field "${key}"`)
    }
  }

  const title = requireNonEmptyString(data, 'title', errors)
  const slug = requireNonEmptyString(data, 'slug', errors)
  if (slug && !KEBAB_SLUG_RE.test(slug)) {
    errors.push(`"slug" ("${slug}") must be lower-kebab-case`)
  }
  if (slug && slug !== filenameSlug) {
    errors.push(`"slug" ("${slug}") does not match filename "${filenameSlug}.md"`)
  }

  const summary = requireNonEmptyString(data, 'summary', errors)
  const leftSlug = requireNonEmptyString(data, 'leftSlug', errors)
  const rightSlug = requireNonEmptyString(data, 'rightSlug', errors)
  const leftLabel = requireNonEmptyString(data, 'leftLabel', errors)
  const rightLabel = requireNonEmptyString(data, 'rightLabel', errors)

  let featured = false
  if (data.featured !== undefined) {
    if (typeof data.featured !== 'boolean') {
      errors.push('"featured" must be a boolean')
    } else {
      featured = data.featured
    }
  }

  const differences: ComparisonDifference[] = []
  if (!Array.isArray(data.differences) || data.differences.length === 0) {
    errors.push('"differences" must be a non-empty array')
  } else {
    data.differences.forEach((item, idx) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        errors.push(`"differences[${idx}]" must be an object`)
        return
      }
      const rec = item as Record<string, unknown>
      if (typeof rec.aspect !== 'string' || !rec.aspect.trim()) {
        errors.push(`"differences[${idx}].aspect" must be a non-empty string`)
      }
      if (typeof rec.left !== 'string' || !rec.left.trim()) {
        errors.push(`"differences[${idx}].left" must be a non-empty string`)
      }
      if (typeof rec.right !== 'string' || !rec.right.trim()) {
        errors.push(`"differences[${idx}].right" must be a non-empty string`)
      }
      differences.push({
        aspect: String(rec.aspect || '').trim(),
        left: String(rec.left || '').trim(),
        right: String(rec.right || '').trim(),
      })
    })
  }

  return {
    value: {
      title,
      slug,
      summary,
      leftSlug,
      rightSlug,
      leftLabel,
      rightLabel,
      featured,
      differences,
    },
    errors,
  }
}
