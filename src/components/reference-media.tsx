import { useState } from 'react'
import { assetUrl } from '~/lib/assets'
import type { EntryImage } from '~/lib/content'
import { ConstructionDiagram } from '~/components/construction-diagram'

interface ReferenceMediaProps {
  title: string
  categoryLabel?: string
  images: EntryImage[]
  diagram?: string
}

export function ReferenceMedia({
  title,
  categoryLabel,
  images,
  diagram,
}: ReferenceMediaProps) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({})

  const validImages = images.filter((img) => !failedSrcs[img.src])

  if (validImages.length === 0 && !diagram) {
    return null
  }

  return (
    <div className="my-7 space-y-4">
      {validImages.length > 0 && (
        <div
          className={`grid gap-4 ${
            validImages.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {validImages.map((img) => (
            <figure
              key={img.src}
              className="overflow-hidden rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--color-subtle)]">
                <img
                  src={assetUrl(img.src)}
                  alt={img.alt || title}
                  loading="lazy"
                  onError={() =>
                    setFailedSrcs((prev) => ({
                      ...prev,
                      [img.src]: true,
                    }))
                  }
                  className="h-full w-full object-contain p-3"
                />
              </div>
              {(img.caption || img.view) && (
                <figcaption className="flex items-start justify-between gap-3 border-t border-[var(--color-border)] px-3.5 py-2.5 text-[12.5px] text-[var(--color-ink-muted)]">
                  <span>{img.caption}</span>
                  {img.view && (
                    <span className="shrink-0 font-mono text-[10.5px] uppercase tracking-wider text-[var(--color-ink-faint)]">
                      {img.view}
                    </span>
                  )}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      {diagram && <ConstructionDiagram kind={diagram} />}
    </div>
  )
}
