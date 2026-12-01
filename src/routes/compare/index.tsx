import { Link, createFileRoute } from '@tanstack/react-router'
import { ALL_COMPARISONS } from '~/lib/content'

export const Route = createFileRoute('/compare/')({
  head: () => ({
    meta: [
      { title: 'Comparisons — Wardrobe' },
      {
        name: 'description',
        content:
          'Side-by-side practical comparisons of commonly confused garments, fits, shoes, and fabrics.',
      },
    ],
  }),
  component: CompareIndexPage,
})

function CompareIndexPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <header className="border-b border-[var(--color-border)] pb-7">
        <p className="font-mono text-[11.5px] uppercase tracking-wider text-[var(--color-ink-faint)]">
          Side-by-Side Reference · {ALL_COMPARISONS.length} comparisons
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink)]">
          Comparisons
        </h1>
        <p className="mt-2.5 max-w-2xl text-[15.5px] leading-relaxed text-[var(--color-ink-muted)]">
          Practical breakdowns of clothing items, silhouettes, and fabrics that look similar or get
          used interchangeably—focusing on construction, material, and when to choose each.
        </p>
      </header>

      <div className="mt-8 divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
        {ALL_COMPARISONS.map((comp) => (
          <Link
            key={comp.slug}
            to="/compare/$slug"
            params={{ slug: comp.slug }}
            className="group flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-8"
          >
            <div className="sm:w-2/5">
              <h2 className="text-[16px] font-medium text-[var(--color-ink)] group-hover:underline group-hover:underline-offset-4">
                {comp.title}
              </h2>
              <p className="mt-1 font-mono text-[11.5px] text-[var(--color-ink-faint)]">
                {comp.leftLabel} vs {comp.rightLabel}
              </p>
            </div>
            <p className="text-[14px] leading-relaxed text-[var(--color-ink-muted)] sm:w-3/5">
              {comp.summary}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}
