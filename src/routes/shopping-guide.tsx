import { Link, createFileRoute } from '@tanstack/react-router'
import { SHOPPING_GUIDE_TERMS, type ShoppingGuideTerm } from '~/data/shopping-guide'

export const Route = createFileRoute('/shopping-guide')({
  head: () => ({
    meta: [
      { title: 'Shopping Terminology Guide — Wardrobe' },
      {
        name: 'description',
        content:
          'Plain-English explanations for GSM, DWR, waterproof vs water-resistant, garment measurements, and retail clothing terms.',
      },
    ],
  }),
  component: ShoppingGuidePage,
})

const GUIDE_GROUPS: Array<ShoppingGuideTerm['category']> = [
  'Fabric & Weight',
  'Weather & Performance',
  'Fit & Sizing',
  'Construction',
]

function ShoppingGuidePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 font-mono text-[12px] text-[var(--color-ink-faint)]"
      >
        <Link to="/" className="hover:text-[var(--color-ink)]">
          Wardrobe
        </Link>
        <span>/</span>
        <span className="text-[var(--color-ink-muted)]">Shopping Guide</span>
      </nav>

      <header className="border-b border-[var(--color-border)] pb-7">
        <p className="font-mono text-[11.5px] uppercase tracking-wider text-[var(--color-ink-faint)]">
          Practical Reference · {SHOPPING_GUIDE_TERMS.length} terms
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-[34px]">
          Shopping Terminology Guide
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-[var(--color-ink-muted)]">
          Clothing product pages are full of technical shorthand—GSM, DWR, water-resistant, French
          terry, tapered. Here is what those words actually mean when you are deciding what to buy.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {GUIDE_GROUPS.map((group) => (
            <a
              key={group}
              href={`#${group.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
              className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 font-mono text-[12px] text-[var(--color-ink-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
            >
              {group}
            </a>
          ))}
        </div>
      </header>

      <div className="mt-10 space-y-14">
        {GUIDE_GROUPS.map((group) => {
          const items = SHOPPING_GUIDE_TERMS.filter((t) => t.category === group)
          return (
            <section
              key={group}
              id={group.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
              className="space-y-8"
            >
              <h2 className="border-b border-[var(--color-border)] pb-2 font-mono text-[12px] uppercase tracking-wider text-[var(--color-ink-faint)]">
                {group}
              </h2>

              <div className="space-y-8">
                {items.map((item) => (
                  <article key={item.id} id={item.id} className="scroll-mt-20">
                    <h3 className="text-[18px] font-semibold tracking-tight text-[var(--color-ink)]">
                      {item.term}
                    </h3>
                    <p className="mt-1.5 text-[15px] font-medium text-[var(--color-ink-muted)]">
                      {item.shortAnswer}
                    </p>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--color-ink)]">
                      {item.explanation}
                    </p>
                    <div className="mt-3 rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2.5 text-[13.5px] text-[var(--color-ink-muted)]">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink)]">
                        What to check:{' '}
                      </span>
                      {item.practicalTip}
                    </div>
                    {item.relatedLinks.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {item.relatedLinks.map((link) => (
                          <Link
                            key={link.to}
                            to={link.to}
                            className="font-mono text-[12px] text-[var(--color-ink-faint)] underline decoration-[var(--color-border-strong)] underline-offset-4 hover:text-[var(--color-ink)]"
                          >
                            {link.label} →
                          </Link>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
