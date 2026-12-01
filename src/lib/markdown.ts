import { marked } from 'marked'

marked.setOptions({
  gfm: true,
  breaks: false,
})

export interface ParsedMarkdown {
  data: Record<string, unknown>
  body: string
  sections: Array<{ heading: string; content: string; html: string }>
}

function unquote(value: string): string {
  const trimmed = value.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1)
  }
  return trimmed
}

function parseScalar(value: string): unknown {
  const trimmed = value.trim()
  if (trimmed === 'true') return true
  if (trimmed === 'false') return false
  if (trimmed === 'null' || trimmed === '~') return null
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed)
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    const inner = trimmed.slice(1, -1).trim()
    if (!inner) return []
    return inner.split(',').map((item) => unquote(item))
  }
  return unquote(trimmed)
}

/**
 * Lightweight YAML frontmatter parser supporting scalars, string lists,
 * lists of flat objects, and flat key-value maps without Node Buffer dependencies.
 */
export function parseFrontmatter(raw: string): {
  data: Record<string, unknown>
  body: string
} {
  const normalized = raw.replace(/\r\n/g, '\n')
  if (!normalized.startsWith('---\n')) {
    return { data: {}, body: normalized }
  }

  const endIdx = normalized.indexOf('\n---\n', 4)
  if (endIdx === -1) {
    return { data: {}, body: normalized }
  }

  const yamlBlock = normalized.slice(4, endIdx)
  const body = normalized.slice(endIdx + 5).trim()
  const lines = yamlBlock.split('\n')

  const data: Record<string, unknown> = {}
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim() || line.trim().startsWith('#')) {
      i++
      continue
    }

    const topMatch = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/)
    if (!topMatch) {
      i++
      continue
    }

    const key = topMatch[1]
    const inlineVal = topMatch[2].trim()

    if (inlineVal) {
      data[key] = parseScalar(inlineVal)
      i++
      continue
    }

    // Nested list or object
    i++
    const childLines: string[] = []
    while (i < lines.length && (lines[i].startsWith('  ') || !lines[i].trim())) {
      if (lines[i].trim()) childLines.push(lines[i])
      i++
    }

    if (childLines.length === 0) {
      data[key] = []
      continue
    }

    const firstTrimmed = childLines[0].trim()
    if (firstTrimmed.startsWith('- ')) {
      // Array of scalars or objects
      const items: unknown[] = []
      let currentObj: Record<string, unknown> | null = null

      for (const cl of childLines) {
        const trimmed = cl.trim()
        if (trimmed.startsWith('- ')) {
          const rest = trimmed.slice(2).trim()
          const kvMatch = rest.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/)
          if (kvMatch) {
            if (currentObj) items.push(currentObj)
            currentObj = { [kvMatch[1]]: parseScalar(kvMatch[2]) }
          } else {
            if (currentObj) {
              items.push(currentObj)
              currentObj = null
            }
            items.push(parseScalar(rest))
          }
        } else {
          const kvMatch = trimmed.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/)
          if (kvMatch && currentObj) {
            currentObj[kvMatch[1]] = parseScalar(kvMatch[2])
          }
        }
      }
      if (currentObj) items.push(currentObj)
      data[key] = items
    } else {
      // Flat object map
      const obj: Record<string, unknown> = {}
      for (const cl of childLines) {
        const kvMatch = cl.trim().match(/^([a-zA-Z0-9_-]+):\s*(.*)$/)
        if (kvMatch) {
          obj[kvMatch[1]] = parseScalar(kvMatch[2])
        }
      }
      data[key] = obj
    }
  }

  return { data, body }
}

export function splitMarkdownSections(body: string): Array<{
  heading: string
  content: string
  html: string
}> {
  const lines = body.split('\n')
  const sections: Array<{ heading: string; lines: string[] }> = []
  let current: { heading: string; lines: string[] } | null = null

  for (const line of lines) {
    const h2Match = line.match(/^##\s+(.+)$/)
    if (h2Match) {
      if (current) sections.push(current)
      current = { heading: h2Match[1].trim(), lines: [] }
    } else if (current) {
      current.lines.push(line)
    } else if (line.trim()) {
      current = { heading: 'Overview', lines: [line] }
    }
  }
  if (current) sections.push(current)

  return sections.map((sec) => {
    const content = sec.lines.join('\n').trim()
    const html = marked.parse(content, { async: false }) as string
    return {
      heading: sec.heading,
      content,
      html,
    }
  })
}

export function parseMarkdownDocument(raw: string): ParsedMarkdown {
  const { data, body } = parseFrontmatter(raw)
  const sections = splitMarkdownSections(body)
  return { data, body, sections }
}
