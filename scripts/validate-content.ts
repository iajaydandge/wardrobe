import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parseFrontmatter } from '../src/lib/markdown'
import {
  validateComparisonFrontmatter,
  validateGlossaryFrontmatter,
} from '../src/lib/content-schema'

const CONTENT_DIR = join(process.cwd(), 'content')

async function main() {
  const folders = await readdir(CONTENT_DIR, { withFileTypes: true })
  const glossarySlugs = new Set<string>()
  const allErrors: string[] = []
  const crossChecks: Array<{ file: string; refs: string[] }> = []

  let glossaryCount = 0
  let comparisonCount = 0

  for (const dirent of folders) {
    if (!dirent.isDirectory()) continue
    const folder = dirent.name
    const folderPath = join(CONTENT_DIR, folder)
    const files = await readdir(folderPath)

    for (const file of files) {
      if (!file.endsWith('.md')) continue
      const filenameSlug = file.slice(0, -3)
      const relPath = `content/${folder}/${file}`
      const raw = await readFile(join(folderPath, file), 'utf8')
      const { data } = parseFrontmatter(raw)

      if (folder === 'comparisons') {
        comparisonCount++
        const { value, errors } = validateComparisonFrontmatter(data, filenameSlug)
        for (const err of errors) {
          allErrors.push(`${relPath}: ${err}`)
        }
        crossChecks.push({
          file: relPath,
          refs: [value.leftSlug, value.rightSlug].filter(Boolean),
        })
      } else {
        glossaryCount++
        const { value, errors } = validateGlossaryFrontmatter(data, folder, filenameSlug)
        for (const err of errors) {
          allErrors.push(`${relPath}: ${err}`)
        }
        if (value.slug) {
          if (glossarySlugs.has(value.slug)) {
            allErrors.push(`${relPath}: Duplicate slug "${value.slug}"`)
          }
          glossarySlugs.add(value.slug)
        }
        crossChecks.push({
          file: relPath,
          refs: [
            ...value.related,
            ...value.dontConfuseWith.map((item) => item.slug),
          ].filter(Boolean),
        })
      }
    }
  }

  for (const check of crossChecks) {
    for (const ref of check.refs) {
      if (!glossarySlugs.has(ref)) {
        allErrors.push(`${check.file}: Broken reference to unknown slug "${ref}"`)
      }
    }
  }

  if (allErrors.length > 0) {
    console.error(`Content validation failed (${allErrors.length} error(s)):\n`)
    for (const err of allErrors) {
      console.error(`  - ${err}`)
    }
    process.exit(1)
  }

  console.log(
    `Content validation passed: ${glossaryCount} glossary entries and ${comparisonCount} comparisons.`,
  )
}

main()
