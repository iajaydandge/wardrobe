import { Link } from '@tanstack/react-router'
import { Search } from 'lucide-react'
import { ThemeToggle } from '~/components/theme-toggle'

interface SiteHeaderProps {
  onOpenSearch: () => void
}

export function SiteHeader({ onOpenSearch }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-paper)]/92 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-7">
          <Link
            to="/"
            className="text-[15px] font-semibold tracking-tight text-[var(--color-ink)] transition-opacity hover:opacity-75"
          >
            Wardrobe
          </Link>
          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 text-[13.5px] text-[var(--color-ink-muted)] sm:flex"
          >
            <Link
              to="/browse"
              className="transition-colors hover:text-[var(--color-ink)] [&.active]:font-medium [&.active]:text-[var(--color-ink)]"
            >
              Index
            </Link>
            <Link
              to="/compare"
              className="transition-colors hover:text-[var(--color-ink)] [&.active]:font-medium [&.active]:text-[var(--color-ink)]"
            >
              Comparisons
            </Link>
            <Link
              to="/shopping-guide"
              className="transition-colors hover:text-[var(--color-ink)] [&.active]:font-medium [&.active]:text-[var(--color-ink)]"
            >
              Shopping Guide
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <nav
            aria-label="Mobile"
            className="flex items-center gap-3.5 text-[13px] text-[var(--color-ink-muted)] sm:hidden"
          >
            <Link to="/browse" className="hover:text-[var(--color-ink)]">
              Index
            </Link>
            <Link to="/compare" className="hover:text-[var(--color-ink)]">
              Compare
            </Link>
            <Link to="/shopping-guide" className="hover:text-[var(--color-ink)]">
              Guide
            </Link>
          </nav>

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1.5 text-[13px] text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
            aria-label="Search encyclopedia"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-[var(--color-border)] bg-[var(--color-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-ink-faint)] sm:inline">
              ⌘K
            </kbd>
          </button>

          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
