import { Link } from '@tanstack/react-router'
import { ArrowLeftRight, ArrowUpRight } from 'lucide-react'
import { CATEGORY_MAP, getEntryUrl } from '~/lib/categories'
import {
  getEntryBySlug,
  getRelatedComparisonsForSlug,
  type GlossaryEntry,
} from '~/lib/content'
import { assetUrl } from '~/lib/assets'
import { ReferenceMedia } from '~/components/reference-media'

interface GlossaryEntryViewProps {
  entry: GlossaryEntry
}

export function GlossaryEntryView({ entry }: GlossaryEntryViewProps) {
  const categoryMeta = CATEGORY_MAP[entry.category]
  const relatedEntries = entry.related
    .map((slug) => getEntryBySlug(slug))
    .filter((item): item is GlossaryEntry => Boolean(item))
  const comparisons = getRelatedComparisonsForSlug(entry.slug)
  const specEntries = Object.entries(entry.specs)

  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[12px] text-[var(--color-ink-faint)]"
      >
        <Link to="/" className="hover:text-[var(--color-ink)]">
          Wardrobe
        </Link>
        <span>/</span>
        <Link
          to="/category/$category"
          params={{ category: entry.category }}
          className="hover:text-[var(--color-ink)]"
        >
          {categoryMeta.label}
        </Link>
        <span>/</span>
        <span className="text-[var(--color-ink-muted)]">{entry.subcategory}</span>
      </nav>

      {/* Title & Summary */}
      <header className="border-b border-[var(--color-border)] pb-7">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="rounded border border-[var(--color-border)] bg-[var(--color-subtle)] px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-muted)]">
            {categoryMeta.shortLabel}
          </span>
          <span className="font-mono text-[11.5px] text-[var(--color-ink-faint)]">
            {entry.subcategory}
          </span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-[34px]">
          {entry.title}
        </h1>

        {entry.aliases.length > 0 && (
          <p className="mt-2 font-mono text-[12.5px] text-[var(--color-ink-faint)]">
            Also known as: {entry.aliases.join(' · ')}
          </p>
        )}

        <p className="mt-4 text-[16.5px] leading-relaxed text-[var(--color-ink-muted)]">
          {entry.summary}
        </p>
      </header>

      {/* Reference Images & Diagrams */}
      <ReferenceMedia
        title={entry.title}
        categoryLabel={categoryMeta.label}
        images={entry.images}
        diagram={entry.diagram}
      />

      {/* Quick Specs */}
      {specEntries.length > 0 && (
        <dl className="my-7 grid grid-cols-1 gap-x-6 gap-y-3 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:grid-cols-2">
          {specEntries.map(([label, value]) => (
            <div key={label} className="border-b border-[var(--color-border)]/60 pb-2 last:border-b-0 sm:last:border-b-0">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-faint)]">
                {label}
              </dt>
              <dd className="mt-0.5 text-[13.5px] text-[var(--color-ink)]">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* Markdown Sections */}
      <div className="space-y-8">
        {entry.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-2.5 text-[17px] font-semibold tracking-tight text-[var(--color-ink)]">
              {section.heading}
            </h2>
            <div
              className="prose-editorial"
              dangerouslySetInnerHTML={{ __html: section.html }}
            />
          </section>
        ))}
      </div>

      {/* Product examples */}
      {entry.examples.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-3 font-mono text-[11.5px] uppercase tracking-wider text-[var(--color-ink-faint)]">
            Product examples
          </h2>
          <ul className="divide-y divide-[var(--color-border)] rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]">
            {entry.examples.map((ex) => {
              const searchUrl = `https://www.google.com/search?udm=28&q=${encodeURIComponent(`${ex.brand} ${ex.product}`)}`
              return (
                <li key={`${ex.brand}-${ex.product}`}>
                  <a
                    href={searchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-[var(--color-subtle)]/60"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      {ex.image && (
                        <img
                          src={assetUrl(ex.image)}
                          alt={`${ex.brand} ${ex.product}`}
                          loading="lazy"
                          className="h-11 w-11 shrink-0 rounded border border-[var(--color-border)] bg-[var(--color-subtle)] object-contain p-1"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline text-[14px]">
                          <span className="font-mono text-[12px] uppercase tracking-wider text-[var(--color-ink-muted)]">
                            {ex.brand}
                          </span>
                          <span className="mx-2 text-[var(--color-border-strong)]">·</span>
                          <span className="font-medium text-[var(--color-ink)] group-hover:underline group-hover:underline-offset-4">
                            {ex.product}
                          </span>
                          <ArrowUpRight className="ml-1 inline h-3.5 w-3.5 shrink-0 translate-y-[1px] text-[var(--color-ink-faint)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-ink)]" />
                        </div>
                        {ex.note && (
                          <p className="mt-0.5 text-[13px] text-[var(--color-ink-faint)]">
                            {ex.note}
                          </p>
                        )}
                      </div>
                    </div>
                  </a>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {/* Don't confuse with */}
      {entry.dontConfuseWith.length > 0 && (
        <section className="mt-10 rounded-md border border-[var(--color-border)] bg-[var(--color-subtle)]/60 p-5">
          <h2 className="mb-3 font-mono text-[11.5px] uppercase tracking-wider text-[var(--color-ink-muted)]">
            Don&apos;t confuse with
          </h2>
          <ul className="space-y-3">
            {entry.dontConfuseWith.map((item) => {
              const target = getEntryBySlug(item.slug)
              return (
                <li key={item.slug} className="text-[14px] leading-relaxed text-[var(--color-ink-muted)]">
                  {target ? (
                    <Link
                      to={getEntryUrl(target)}
                      className="font-medium text-[var(--color-ink)] underline decoration-[var(--color-border-strong)] underline-offset-4 hover:decoration-[var(--color-ink)]"
                    >
                      {target.title}
                    </Link>
                  ) : (
                    <span className="font-medium text-[var(--color-ink)]">{item.slug}</span>
                  )}
                  <span> — {item.reason}</span>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {/* Related Comparisons */}
      {comparisons.length > 0 && (
        <section className="mt-9">
          <h2 className="mb-3 font-mono text-[11.5px] uppercase tracking-wider text-[var(--color-ink-faint)]">
            Side-by-side comparisons
          </h2>
          <div className="space-y-2">
            {comparisons.map((comp) => (
              <Link
                key={comp.slug}
                to="/compare/$slug"
                params={{ slug: comp.slug }}
                className="flex items-center justify-between rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[14px] transition-colors hover:border-[var(--color-border-strong)]"
              >
                <span className="flex items-center gap-2.5 font-medium text-[var(--color-ink)]">
                  <ArrowLeftRight className="h-3.5 w-3.5 text-[var(--color-ink-faint)]" />
                  {comp.title}
                </span>
                <span className="font-mono text-[12px] text-[var(--color-ink-faint)]">
                  Compare →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related Terms */}
      {relatedEntries.length > 0 && (
        <section className="mt-9">
          <h2 className="mb-3 font-mono text-[11.5px] uppercase tracking-wider text-[var(--color-ink-faint)]">
            Related terms
          </h2>
          <div className="flex flex-wrap gap-2">
            {relatedEntries.map((rel) => (
              <Link
                key={rel.slug}
                to={getEntryUrl(rel)}
                className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-[13.5px] text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
              >
                {rel.title}
              </Link>
            ))}
          </div>
        </section>
      )}

    </article>
  )
}
