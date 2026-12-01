import { useMemo, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { CATEGORIES, CATEGORY_MAP, type CategoryId, getEntryUrl } from '~/lib/categories'
import { ALL_ENTRIES, type GlossaryEntry } from '~/lib/content'

export const Route = createFileRoute('/browse')({
  head: () => ({
    meta: [
      { title: 'A–Z Index — Wardrobe' },
      {
        name: 'description',
        content: 'Browse every clothing, fabric, and fit entry alphabetically or by category.',
      },
    ],
  }),
  component: BrowsePage,
})

function BrowsePage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all')

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return ALL_ENTRIES
    return ALL_ENTRIES.filter((e) => e.category === selectedCategory)
  }, [selectedCategory])

  const groupedByLetter = useMemo(() => {
    const map = new Map<string, GlossaryEntry[]>()
    for (const entry of filtered) {
      const letter = entry.title.charAt(0).toUpperCase()
      const list = map.get(letter) ?? []
      list.push(entry)
      map.set(letter, list)
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b))
  }, [filtered])

  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <header className="border-b border-[var(--color-border)] pb-7">
        <p className="font-mono text-[11.5px] uppercase tracking-wider text-[var(--color-ink-faint)]">
          Complete Directory · {ALL_ENTRIES.length} entries
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink)]">
          A–Z Index
        </h1>
        <p className="mt-2.5 max-w-2xl text-[15.5px] text-[var(--color-ink-muted)]">
          Every garment, fabric, and fit term in Wardrobe, ordered alphabetically. Filter by
          category below or use <kbd className="font-mono text-[12px]">⌘K</kbd> to search aliases.
        </p>

        {/* Category Filter Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded border px-2.5 py-1 font-mono text-[12px] transition-colors ${
              selectedCategory === 'all'
                ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]'
                : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:border-[var(--color-border-strong)]'
            }`}
          >
            All ({ALL_ENTRIES.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded border px-2.5 py-1 font-mono text-[12px] transition-colors ${
                selectedCategory === cat.id
                  ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]'
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:border-[var(--color-border-strong)]'
              }`}
            >
              {cat.shortLabel}
            </button>
          ))}
        </div>
      </header>

      {/* Alphabetical Jump Bar */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-[var(--color-border)] pb-4 font-mono text-[12.5px]">
        {groupedByLetter.map(([letter]) => (
          <a
            key={letter}
            href={`#letter-${letter}`}
            className="rounded px-1.5 py-0.5 text-[var(--color-ink-muted)] hover:bg-[var(--color-subtle)] hover:text-[var(--color-ink)]"
          >
            {letter}
          </a>
        ))}
      </div>

      {/* Entries */}
      <div className="mt-8 space-y-10">
        {groupedByLetter.map(([letter, items]) => (
          <section key={letter} id={`letter-${letter}`}>
            <h2 className="mb-3 font-mono text-[13px] font-semibold text-[var(--color-ink)]">
              {letter}
            </h2>
            <ul className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
              {items.map((entry) => (
                <li key={entry.slug}>
                  <Link
                    to={getEntryUrl(entry)}
                    className="group flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <div className="flex items-baseline gap-2.5 sm:w-2/5">
                      <span className="font-medium text-[var(--color-ink)] group-hover:underline group-hover:underline-offset-4">
                        {entry.title}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--color-ink-faint)]">
                        {CATEGORY_MAP[entry.category].shortLabel}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-[var(--color-ink-muted)] sm:w-3/5">
                      {entry.summary}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
