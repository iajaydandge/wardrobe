import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { CATEGORIES, CATEGORY_MAP, getEntryUrl, isCategoryId } from '~/lib/categories'
import { getEntriesByCategory, type GlossaryEntry } from '~/lib/content'

export const Route = createFileRoute('/category/$category')({
  loader: ({ params }) => {
    if (!isCategoryId(params.category)) {
      throw notFound()
    }
    const meta = CATEGORY_MAP[params.category]
    const entries = getEntriesByCategory(params.category)
    return { meta, entries }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData ? `${loaderData.meta.label} — Wardrobe` : 'Category — Wardrobe',
      },
      {
        name: 'description',
        content: loaderData?.meta.description ?? '',
      },
    ],
  }),
  component: CategoryPage,
})

function CategoryPage() {
  const { meta, entries } = Route.useLoaderData()

  const grouped = new Map<string, GlossaryEntry[]>()
  for (const sub of meta.subcategories) {
    grouped.set(sub, [])
  }
  for (const entry of entries) {
    const list = grouped.get(entry.subcategory) ?? []
    list.push(entry)
    grouped.set(entry.subcategory, list)
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 font-mono text-[12px] text-[var(--color-ink-faint)]"
      >
        <Link to="/" className="hover:text-[var(--color-ink)]">
          Wardrobe
        </Link>
        <span>/</span>
        <span className="text-[var(--color-ink-muted)]">{meta.label}</span>
      </nav>

      <header className="border-b border-[var(--color-border)] pb-7">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)]">
          {meta.label}
        </h1>
        <p className="mt-2.5 max-w-2xl text-[15.5px] leading-relaxed text-[var(--color-ink-muted)]">
          {meta.description}
        </p>
      </header>

      <div className="mt-10 space-y-12">
        {Array.from(grouped.entries()).map(([subcategory, items]) => {
          if (items.length === 0) return null
          return (
            <section key={subcategory}>
              <h2 className="mb-4 font-mono text-[12px] uppercase tracking-wider text-[var(--color-ink-faint)]">
                {subcategory}
              </h2>
              <div className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
                {items.map((entry) => (
                  <Link
                    key={entry.slug}
                    to={getEntryUrl(entry)}
                    className="group flex flex-col justify-between gap-1.5 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <div className="sm:w-1/3">
                      <span className="text-[15.5px] font-medium text-[var(--color-ink)] group-hover:underline group-hover:underline-offset-4">
                        {entry.title}
                      </span>
                      {entry.aliases.length > 0 && (
                        <span className="ml-2 font-mono text-[11px] text-[var(--color-ink-faint)]">
                          ({entry.aliases[0]})
                        </span>
                      )}
                    </div>
                    <p className="text-[14px] text-[var(--color-ink-muted)] sm:w-2/3">
                      {entry.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      {/* Other categories */}
      <aside className="mt-14 border-t border-[var(--color-border)] pt-8">
        <h2 className="mb-3 font-mono text-[11.5px] uppercase tracking-wider text-[var(--color-ink-faint)]">
          Browse other categories
        </h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.filter((c) => c.id !== meta.id).map((cat) => (
            <Link
              key={cat.id}
              to="/category/$category"
              params={{ category: cat.id }}
              className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-[13.5px] text-[var(--color-ink-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </aside>
    </div>
  )
}
