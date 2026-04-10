import { CountryCard } from "#/components/CountryCard";
import type { CountryListItem } from "#/serverFns/countries";

type CountryGridProps = {
	countries: CountryListItem[];
};

export function CountryGrid({ countries }: CountryGridProps) {
	if (countries.length === 0) {
		return (
			<div
				className="py-16 text-center text-sm"
				style={{ color: "var(--sea-ink-soft)" }}
			>
				No countries found. Try adjusting your filters.
			</div>
		);
	}

	return (
		<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
			{countries.map((country) => (
				<CountryCard key={country.code} country={country} />
			))}
		</div>
	);
}
