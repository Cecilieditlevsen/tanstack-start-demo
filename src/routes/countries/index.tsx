import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { CountryFilters } from '#/components/CountryFilters'
import { CountryGrid } from '#/components/CountryGrid'
import { fetchCountries } from '#/serverFns/countries'

const searchSchema = z.object({
  q: z.string().catch('').default(''),
  region: z
    .enum(['all', 'africa', 'americas', 'asia', 'europe', 'oceania'])
    .catch('all')
    .default('all'),
})

export const Route = createFileRoute('/countries/')({
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => ({ q: search.q, region: search.region }),
  loader: ({ deps }) => fetchCountries({ data: deps }),
  pendingComponent: () => <div className="page-wrap py-8">Loading countries...</div>,
  component: CountriesPage,
})

function CountriesPage() {
  const countries = Route.useLoaderData()
  const { q, region } = Route.useSearch()
  return (
    <main className="page-wrap py-8">
      <h1 className="text-3xl font-bold mb-6" style={{ color: 'var(--sea-ink)' }}>
        Countries
      </h1>
      <CountryFilters q={q} region={region} />
      <p className="text-sm mb-4" style={{ color: 'var(--sea-ink-soft)' }}>
        {countries.length > 0 ? `${countries.length} countries` : 'No countries found'}
      </p>
      <CountryGrid countries={countries} />
    </main>
  )
}
