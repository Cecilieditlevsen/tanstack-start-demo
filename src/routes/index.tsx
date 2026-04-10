import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <main className="page-wrap py-8">
      <h1 className="mb-3 text-3xl font-bold" style={{ color: 'var(--sea-ink)' }}>
        Countries
      </h1>
      <p className="mb-6 text-sm" style={{ color: 'var(--sea-ink-soft)' }}>
        Browse the country explorer and open a country to see more details.
      </p>
      <Link
        to="/countries"
        search={{ q: '', region: 'all' }}
        className="inline-flex items-center gap-1 text-sm"
        style={{ color: 'var(--lagoon-deep)' }}
      >
        Go to countries →
      </Link>
    </main>
  )
}
