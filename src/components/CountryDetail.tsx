import { Link } from "@tanstack/react-router";
import type { CountryDetail as CountryDetailType } from "#/serverFns/countries";

type CountryDetailProps = {
	country: CountryDetailType;
};

function StatRow({ label, value }: { label: string; value: string }) {
	return (
		<div className="flex gap-2 text-sm">
			<span
				className="font-semibold min-w-[120px]"
				style={{ color: "var(--sea-ink)" }}
			>
				{label}:
			</span>
			<span style={{ color: "var(--sea-ink-soft)" }}>{value}</span>
		</div>
	);
}

export function CountryDetail({ country }: CountryDetailProps) {
	const fmt = new Intl.NumberFormat("en-US");

	return (
		<div className="page-wrap py-8">
			<Link
				to="/countries"
				search={{ q: "", region: "all" }}
				className="inline-flex items-center gap-1 text-sm mb-6"
				style={{ color: "var(--lagoon-deep)" }}
			>
				← Back to countries
			</Link>

			<div className="island-shell rounded-2xl overflow-hidden">
				<img
					src={country.flag}
					alt={`Flag of ${country.name}`}
					className="w-full max-h-64 object-cover"
				/>

				<div className="p-6 md:p-8">
					<h1
						className="text-3xl font-bold mb-1"
						style={{ color: "var(--sea-ink)" }}
					>
						{country.name}
					</h1>
					{country.officialName !== country.name && (
						<p
							className="text-sm mb-6"
							style={{ color: "var(--sea-ink-soft)" }}
						>
							{country.officialName}
						</p>
					)}

					<div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
						<StatRow label="Region" value={country.region} />
						<StatRow label="Subregion" value={country.subregion || "—"} />
						<StatRow label="Capital" value={country.capital} />
						<StatRow
							label="Population"
							value={fmt.format(country.population)}
						/>
						<StatRow label="Area" value={`${fmt.format(country.area)} km²`} />
					</div>

					{country.languages.length > 0 && (
						<div className="mb-4">
							<h2
								className="text-sm font-semibold mb-2"
								style={{ color: "var(--sea-ink)" }}
							>
								Languages
							</h2>
							<p className="text-sm" style={{ color: "var(--sea-ink-soft)" }}>
								{country.languages.join(", ")}
							</p>
						</div>
					)}

					{country.currencies.length > 0 && (
						<div className="mb-4">
							<h2
								className="text-sm font-semibold mb-2"
								style={{ color: "var(--sea-ink)" }}
							>
								Currencies
							</h2>
							<div className="flex flex-wrap gap-2">
								{country.currencies.map((currency) => (
									<span
										key={currency.name}
										className="text-sm px-2 py-0.5 rounded"
										style={{
											backgroundColor: "var(--chip-bg)",
											border: "1px solid var(--chip-line)",
											color: "var(--sea-ink)",
										}}
									>
										{currency.name}
										{currency.symbol ? ` (${currency.symbol})` : ""}
									</span>
								))}
							</div>
						</div>
					)}

					<div className="mb-4">
						<h2
							className="text-sm font-semibold mb-2"
							style={{ color: "var(--sea-ink)" }}
						>
							Border Countries
						</h2>
						{country.borders.length === 0 ? (
							<p className="text-sm" style={{ color: "var(--sea-ink-soft)" }}>
								None (island nation or no land borders)
							</p>
						) : (
							<div className="flex flex-wrap gap-2">
								{country.borders.map((border) => (
									<Link
										key={border.code}
										to="/countries/$code"
										params={{ code: border.code }}
										className="text-sm px-3 py-1 rounded no-underline"
										style={{
											backgroundColor: "var(--chip-bg)",
											border: "1px solid var(--chip-line)",
											color: "var(--lagoon-deep)",
										}}
									>
										{border.name}
									</Link>
								))}
							</div>
						)}
					</div>

					{country.mapUrl && (
						<a
							href={country.mapUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1 text-sm"
							style={{ color: "var(--lagoon-deep)" }}
						>
							View on Google Maps →
						</a>
					)}
				</div>
			</div>
		</div>
	);
}
