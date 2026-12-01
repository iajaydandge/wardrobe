import { Link } from '@tanstack/react-router'

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-[var(--color-border)] py-10">
      <div className="mx-auto flex max-w-4xl flex-col gap-4 px-5 text-[13px] text-[var(--color-ink-faint)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <span className="font-medium text-[var(--color-ink-muted)]">Wardrobe</span>
          <span className="mx-2 text-[var(--color-border-strong)]">·</span>
          <span>A visual reference guide to men&apos;s clothing, fabrics, and fit.</span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/browse" className="hover:text-[var(--color-ink)]">
            A–Z Index
          </Link>
          <Link to="/compare" className="hover:text-[var(--color-ink)]">
            Comparisons
          </Link>
          <Link to="/shopping-guide" className="hover:text-[var(--color-ink)]">
            Shopping Guide
          </Link>
        </div>
      </div>
    </footer>
  )
}
