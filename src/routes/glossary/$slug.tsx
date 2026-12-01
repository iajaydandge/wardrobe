import { createFileRoute, notFound } from '@tanstack/react-router'
import { getEntryBySlug } from '~/lib/content'
import { GlossaryEntryView } from '~/components/glossary-entry-view'

export const Route = createFileRoute('/glossary/$slug')({
  loader: ({ params }) => {
    const entry = getEntryBySlug(params.slug)
    if (!entry) throw notFound()
    return { entry }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.entry.title} — Wardrobe`
          : 'Entry — Wardrobe',
      },
      {
        name: 'description',
        content: loaderData?.entry.summary ?? '',
      },
    ],
  }),
  component: GlossaryEntryRoute,
})

function GlossaryEntryRoute() {
  const { entry } = Route.useLoaderData()
  return <GlossaryEntryView entry={entry} />
}
