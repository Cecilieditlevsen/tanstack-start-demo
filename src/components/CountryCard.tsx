import { Link } from "@tanstack/react-router";
import type { CountryListItem } from "#/serverFns/countries";

type CountryCardProps = {
	country: CountryListItem;
};

export function CountryCard({ country }: CountryCardProps) {
	return (
		<Link
			to="/countries/$code"
			params={{ code: country.code }}
			className="feature-card block overflow-hidden rounded-xl border no-underline transition-transform hover:-translate-y-1"
			style={{ borderColor: "var(--line)", textDecoration: "none" }}
		>
			<img
				src={country.flag}
				alt={`Flag of ${country.name}`}
				className="h-40 w-full object-cover"
			/>
			<div className="p-4">
				<h3
					className="mb-1 truncate text-base font-semibold"
					style={{ color: "var(--sea-ink)" }}
				>
					{country.name}
				</h3>
				<div
					className="space-y-0.5 text-sm"
					style={{ color: "var(--sea-ink-soft)" }}
				>
					<p>
						<span className="font-medium">Region:</span> {country.region}
					</p>
					<p>
						<span className="font-medium">Capital:</span> {country.capital}
					</p>
					<p>
						<span className="font-medium">Population:</span>{" "}
						{new Intl.NumberFormat("en-US").format(country.population)}
					</p>
				</div>
			</div>
		</Link>
	);
}
