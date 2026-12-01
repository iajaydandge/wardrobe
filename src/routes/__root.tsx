import { useEffect, useState } from 'react'
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import appCss from '~/styles/app.css?url'
import { SiteHeader } from '~/components/site-header'
import { SiteFooter } from '~/components/site-footer'
import { SearchModal } from '~/components/search-modal'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        title: 'Wardrobe — Visual Clothing Encyclopedia',
      },
      {
        name: 'description',
        content:
          "A minimal, visual reference guide to men's clothing terminology, garment styles, fits, fabrics, and construction.",
      },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Geist:wght@400;500;600&display=swap',
      },
    ],
  }),
  component: RootLayout,
  notFoundComponent: NotFoundPage,
})

function RootLayout() {
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
        return
      }
      if (
        e.key === '/' &&
        !searchOpen &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [searchOpen])

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('wardrobe:theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme:dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
        <SiteHeader onOpenSearch={() => setSearchOpen(true)} />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
        <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
        <Scripts />
      </body>
    </html>
  )
}

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-20 sm:px-8">
      <p className="font-mono text-[12px] uppercase tracking-wider text-[var(--color-ink-faint)]">
        404 · Not found
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">
        This entry isn&apos;t in Wardrobe yet.
      </h1>
      <p className="mt-3 text-[15px] text-[var(--color-ink-muted)]">
        Try browsing the alphabetical index or using search to check for aliases.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          to="/"
          className="rounded border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-2 text-[13.5px] font-medium hover:bg-[var(--color-subtle)]"
        >
          Back home
        </Link>
        <Link
          to="/browse"
          className="rounded border border-[var(--color-border)] px-3.5 py-2 text-[13.5px] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
        >
          A–Z Index
        </Link>
      </div>
    </div>
  )
}
