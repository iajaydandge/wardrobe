import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, Search } from 'lucide-react'
import { CATEGORIES, getEntryUrl } from '~/lib/categories'
import {
  ALL_COMPARISONS,
  ALL_ENTRIES,
  getEntriesByCategory,
  getRecentEntries,
} from '~/lib/content'
import { searchEncyclopedia } from '~/lib/search'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const [quickQuery, setQuickQuery] = useState('')
  const quickResults = quickQuery.trim() ? searchEncyclopedia(quickQuery, 6) : []
  const recentEntries = getRecentEntries(6)
  const featuredComparisons = ALL_COMPARISONS.filter((c) => c.featured).slice(0, 4)

  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Editorial Hero */}
      <section className="border-b border-[var(--color-border)] pb-12">
        <p className="font-mono text-[11.5px] uppercase tracking-wider text-[var(--color-ink-faint)]">
          Visual Clothing Encyclopedia · {ALL_ENTRIES.length} entries · {ALL_COMPARISONS.length} comparisons
        </p>
        <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-[38px] sm:leading-[1.15]">
          A reference dictionary for men&apos;s clothing, fabrics, and fit.
        </h1>
        <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[var(--color-ink-muted)]">
          Identify garment styles, compare similar silhouettes, and decode the terminology used in
          clothing listings—without brand noise or shopping hype.
        </p>

        {/* Inline Quick Search */}
        <div className="relative mt-7 max-w-lg">
          <div className="flex items-center gap-2.5 rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-2.5 focus-within:border-[var(--color-ink)]">
            <Search className="h-4 w-4 shrink-0 text-[var(--color-ink-faint)]" />
            <input
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Look up a garment, alias, fabric, or fit (e.g. windcheater, twill)…"
              className="w-full bg-transparent text-[14px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)] focus:outline-none"
              aria-label="Quick search encyclopedia"
            />
          </div>

          {quickResults.length > 0 && (
            <ul className="absolute left-0 right-0 z-20 mt-1.5 divide-y divide-[var(--color-border)] overflow-hidden rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)]">
              {quickResults.map((r) => {
                const [path, hash] = r.url.split('#')
                return (
                  <li key={r.id}>
                    <Link
                      to={path}
                      hash={hash || undefined}
                      className="flex items-center justify-between px-3.5 py-2.5 text-[13.5px] hover:bg-[var(--color-subtle)]"
                    >
                      <div>
                        <span className="font-medium text-[var(--color-ink)]">{r.title}</span>
                        <span className="ml-2 font-mono text-[11.5px] text-[var(--color-ink-faint)]">
                          {r.subtitle}
                        </span>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--color-ink-faint)]" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </section>

      {/* Categories Directory */}
      <section className="border-b border-[var(--color-border)] py-12">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="font-mono text-[12px] uppercase tracking-wider text-[var(--color-ink-faint)]">
            Categories
          </h2>
          <Link
            to="/browse"
            className="font-mono text-[12px] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
          >
            Browse A–Z →
          </Link>
        </div>

        <div className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
          {CATEGORIES.map((cat) => {
            const count = getEntriesByCategory(cat.id).length
            return (
              <Link
                key={cat.id}
                to="/category/$category"
                params={{ category: cat.id }}
                className="group flex flex-col justify-between gap-2 py-4 transition-colors sm:flex-row sm:items-baseline"
              >
                <div className="sm:w-1/3">
                  <span className="text-[15.5px] font-medium text-[var(--color-ink)] group-hover:underline group-hover:underline-offset-4">
                    {cat.label}
                  </span>
                </div>
                <p className="text-[14px] text-[var(--color-ink-muted)] sm:w-1/2">
                  {cat.description}
                </p>
                <div className="font-mono text-[12px] text-[var(--color-ink-faint)] sm:w-1/6 sm:text-right">
                  {count} {count === 1 ? 'entry' : 'entries'}
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Featured Comparisons */}
      <section className="border-b border-[var(--color-border)] py-12">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="font-mono text-[12px] uppercase tracking-wider text-[var(--color-ink-faint)]">
            Key Comparisons
          </h2>
          <Link
            to="/compare"
            className="font-mono text-[12px] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
          >
            All {ALL_COMPARISONS.length} comparisons →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {featuredComparisons.map((comp) => (
            <Link
              key={comp.slug}
              to="/compare/$slug"
              params={{ slug: comp.slug }}
              className="group rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-colors hover:border-[var(--color-border-strong)]"
            >
              <h3 className="text-[15px] font-medium text-[var(--color-ink)] group-hover:underline group-hover:underline-offset-4">
                {comp.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--color-ink-muted)]">
                {comp.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Recently Added & Shopping Guide */}
      <section className="grid gap-10 pt-12 sm:grid-cols-2">
        <div>
          <h2 className="mb-4 font-mono text-[12px] uppercase tracking-wider text-[var(--color-ink-faint)]">
            Recently added
          </h2>
          <ul className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
            {recentEntries.map((entry) => (
              <li key={entry.slug}>
                <Link
                  to={getEntryUrl(entry)}
                  className="flex items-baseline justify-between py-2.5 text-[14px] hover:underline hover:underline-offset-4"
                >
                  <span className="font-medium text-[var(--color-ink)]">{entry.title}</span>
                  <span className="font-mono text-[11.5px] text-[var(--color-ink-faint)]">
                    {entry.subcategory}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
          <div>
            <p className="font-mono text-[11.5px] uppercase tracking-wider text-[var(--color-ink-faint)]">
              Practical reference
            </p>
            <h2 className="mt-2 text-[17px] font-semibold tracking-tight text-[var(--color-ink)]">
              Shopping Terminology Guide
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-ink-muted)]">
              Plain-English explanations for terms you see on product pages—GSM, DWR,
              water-resistant vs waterproof, garment vs body measurements, and more.
            </p>
          </div>
          <div className="mt-5">
            <Link
              to="/shopping-guide"
              className="inline-flex items-center gap-1.5 font-mono text-[12.5px] font-medium text-[var(--color-ink)] hover:underline hover:underline-offset-4"
            >
              Read the guide
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
