import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { getEntryUrl } from '~/lib/categories'
import { getComparisonBySlug, getEntryBySlug } from '~/lib/content'
import { assetUrl } from '~/lib/assets'
import { ConstructionDiagram } from '~/components/construction-diagram'

export const Route = createFileRoute('/compare/$slug')({
  loader: ({ params }) => {
    const comparison = getComparisonBySlug(params.slug)
    if (!comparison) throw notFound()
    const leftEntry = getEntryBySlug(comparison.leftSlug)
    const rightEntry = getEntryBySlug(comparison.rightSlug)
    return { comparison, leftEntry, rightEntry }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData ? `${loaderData.comparison.title} — Wardrobe` : 'Comparison — Wardrobe',
      },
      {
        name: 'description',
        content: loaderData?.comparison.summary ?? '',
      },
    ],
  }),
  component: ComparisonDetailPage,
})

function ComparisonDetailPage() {
  const { comparison, leftEntry, rightEntry } = Route.useLoaderData()
  const sharedDiagram = leftEntry?.diagram || rightEntry?.diagram
  const hasAnyImage =
    (leftEntry && leftEntry.images.length > 0) || (rightEntry && rightEntry.images.length > 0)

  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 font-mono text-[12px] text-[var(--color-ink-faint)]"
      >
        <Link to="/" className="hover:text-[var(--color-ink)]">
          Wardrobe
        </Link>
        <span>/</span>
        <Link to="/compare" className="hover:text-[var(--color-ink)]">
          Comparisons
        </Link>
        <span>/</span>
        <span className="text-[var(--color-ink-muted)]">{comparison.title}</span>
      </nav>

      <header className="border-b border-[var(--color-border)] pb-7">
        <p className="font-mono text-[11.5px] uppercase tracking-wider text-[var(--color-ink-faint)]">
          Side-by-Side Comparison
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-[34px]">
          {comparison.title}
        </h1>
        <p className="mt-4 text-[16.5px] leading-relaxed text-[var(--color-ink-muted)]">
          {comparison.summary}
        </p>
      </header>

      {/* Side-by-side images if available */}
      {hasAnyImage && (
        <div className="my-7 grid gap-4 sm:grid-cols-2">
          {[
            { label: comparison.leftLabel, entry: leftEntry },
            { label: comparison.rightLabel, entry: rightEntry },
          ].map(({ label, entry }) => {
            const img = entry?.images[0]
            return (
              <figure
                key={label}
                className="overflow-hidden rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]"
              >
                <div className="aspect-[4/3] w-full bg-[var(--color-subtle)]">
                  {img ? (
                    <img
                      src={assetUrl(img.src)}
                      alt={img.alt}
                      loading="lazy"
                      className="h-full w-full object-contain p-3"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center p-4 text-center font-mono text-[12px] text-[var(--color-ink-faint)]">
                      {label}
                    </div>
                  )}
                </div>
                <figcaption className="flex items-center justify-between border-t border-[var(--color-border)] px-3.5 py-2.5 text-[13px]">
                  <span className="font-medium text-[var(--color-ink)]">{label}</span>
                  {entry && (
                    <Link
                      to={getEntryUrl(entry)}
                      className="font-mono text-[11.5px] text-[var(--color-ink-faint)] hover:text-[var(--color-ink)]"
                    >
                      Full entry →
                    </Link>
                  )}
                </figcaption>
              </figure>
            )
          })}
        </div>
      )}

      {/* Construction diagram if relevant */}
      {sharedDiagram && (
        <div className="my-7">
          <ConstructionDiagram kind={sharedDiagram} />
        </div>
      )}

      {/* Structured Key Differences Table */}
      {comparison.differences.length > 0 && (
        <section className="my-8 overflow-hidden rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-[var(--color-border-strong)] bg-[var(--color-paper)]">
                  <th className="px-4 py-3 font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-faint)]">
                    Aspect
                  </th>
                  <th className="px-4 py-3 font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink)]">
                    {comparison.leftLabel}
                  </th>
                  <th className="px-4 py-3 font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink)]">
                    {comparison.rightLabel}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {comparison.differences.map((row) => (
                  <tr key={row.aspect}>
                    <td className="px-4 py-3 font-medium text-[var(--color-ink-muted)]">
                      {row.aspect}
                    </td>
                    <td className="px-4 py-3 text-[var(--color-ink)]">{row.left}</td>
                    <td className="px-4 py-3 text-[var(--color-ink)]">{row.right}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Detailed Markdown Sections */}
      <div className="space-y-8">
        {comparison.sections.map((section) => (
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

      {/* Links to both full entries */}
      {(leftEntry || rightEntry) && (
        <section className="mt-10 border-t border-[var(--color-border)] pt-7">
          <h2 className="mb-3 font-mono text-[11.5px] uppercase tracking-wider text-[var(--color-ink-faint)]">
            Read the individual entries
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {[leftEntry, rightEntry].map(
              (entry) =>
                entry && (
                  <Link
                    key={entry.slug}
                    to={getEntryUrl(entry)}
                    className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-colors hover:border-[var(--color-border-strong)]"
                  >
                    <p className="font-medium text-[var(--color-ink)]">{entry.title}</p>
                    <p className="mt-1 text-[13px] text-[var(--color-ink-muted)]">
                      {entry.summary}
                    </p>
                  </Link>
                ),
            )}
          </div>
        </section>
      )}
    </article>
  )
}
