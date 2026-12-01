import { createFileRoute, notFound } from '@tanstack/react-router'
import { getEntryBySlug } from '~/lib/content'
import { GlossaryEntryView } from '~/components/glossary-entry-view'

export const Route = createFileRoute('/fabrics/$slug')({
  loader: ({ params }) => {
    const entry = getEntryBySlug(params.slug)
    if (!entry) throw notFound()
    return { entry }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.entry.title} (Fabric & Material) — Wardrobe`
          : 'Fabric — Wardrobe',
      },
      {
        name: 'description',
        content: loaderData?.entry.summary ?? '',
      },
    ],
  }),
  component: FabricEntryRoute,
})

function FabricEntryRoute() {
  const { entry } = Route.useLoaderData()
  return <GlossaryEntryView entry={entry} />
}
