import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { ArrowRight, Search, X } from 'lucide-react'
import { searchEncyclopedia, type SearchResult } from '~/lib/search'

interface SearchModalProps {
  open: boolean
  onClose: () => void
}

const SUGGESTED_QUERIES = [
  'windcheater',
  'trucker jacket',
  'oxford shirt',
  'straight fit',
  'twill',
  'gsm',
]

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const results = useMemo(() => searchEncyclopedia(query, 12), [query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  function handleSelect(result: SearchResult) {
    onClose()
    const [path, hash] = result.url.split('#')
    navigate({ to: path, hash: hash || undefined })
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0,
      )
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault()
      handleSelect(results[activeIndex])
    }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/25 px-4 pt-[12vh] backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search Wardrobe"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--color-ink-faint)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search garments, aliases (e.g. windcheater, trucker), fabrics, or fits…"
            className="w-full bg-transparent text-[14.5px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-[var(--color-ink-faint)] hover:bg-[var(--color-subtle)] hover:text-[var(--color-ink)]"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!query.trim() ? (
            <div className="p-3">
              <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-faint)]">
                Try searching
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_QUERIES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded border border-[var(--color-border)] bg-[var(--color-paper)] px-2.5 py-1 font-mono text-[12px] text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="px-4 py-8 text-center text-[13.5px] text-[var(--color-ink-faint)]">
              No matching entries for &ldquo;{query}&rdquo;. Try a broader term or browse the A–Z index.
            </div>
          ) : (
            <ul className="divide-y divide-[var(--color-border)]/60">
              {results.map((result, idx) => {
                const isActive = idx === activeIndex
                return (
                  <li key={result.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(result)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex w-full items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left transition-colors ${
                        isActive ? 'bg-[var(--color-subtle)]' : 'hover:bg-[var(--color-subtle)]/60'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-[14px] font-medium text-[var(--color-ink)]">
                            {result.title}
                          </span>
                          {result.matchedAlias && (
                            <span className="rounded bg-[var(--color-paper)] px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--color-ink-muted)] border border-[var(--color-border)]">
                              alias: {result.matchedAlias}
                            </span>
                          )}
                        </div>
                        <p className="truncate font-mono text-[11.5px] text-[var(--color-ink-faint)]">
                          {result.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--color-ink-faint)]" />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--color-border)] bg-[var(--color-paper)] px-4 py-2 font-mono text-[11px] text-[var(--color-ink-faint)]">
          <span>↑↓ to navigate · Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  )
}
