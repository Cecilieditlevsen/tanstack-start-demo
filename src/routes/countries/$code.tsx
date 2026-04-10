import { createFileRoute, Link } from "@tanstack/react-router";
import { CountryDetail } from "#/components/CountryDetail";
import { fetchCountryByCode } from "#/serverFns/countries";

export const Route = createFileRoute("/countries/$code")({
	loader: ({ params }) => fetchCountryByCode({ data: { code: params.code } }),
	notFoundComponent: () => (
		<div className="page-wrap py-8">
			<p style={{ color: "var(--sea-ink)" }}>Country not found.</p>
			<Link
				to="/countries"
				search={{ q: "", region: "all" }}
				style={{ color: "var(--lagoon-deep)" }}
			>
				← Back to countries
			</Link>
		</div>
	),
	pendingComponent: () => (
		<div className="page-wrap py-8" style={{ color: "var(--sea-ink-soft)" }}>
			Loading country...
		</div>
	),
	errorComponent: ({ error }) => (
		<div className="page-wrap py-8">
			<p style={{ color: "var(--sea-ink)" }}>Error: {error.message}</p>
			<Link
				to="/countries"
				search={{ q: "", region: "all" }}
				style={{ color: "var(--lagoon-deep)" }}
			>
				← Back to countries
			</Link>
		</div>
	),
	component: CountryDetailPage,
});

function CountryDetailPage() {
	const country = Route.useLoaderData();
	return <CountryDetail country={country} />;
}
