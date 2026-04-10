import { useNavigate } from "@tanstack/react-router";
import type { Region } from "#/serverFns/countries";

type CountryFiltersProps = {
	q: string;
	region: Region;
};

const REGIONS: { value: Region; label: string }[] = [
	{ value: "all", label: "All Regions" },
	{ value: "africa", label: "Africa" },
	{ value: "americas", label: "Americas" },
	{ value: "asia", label: "Asia" },
	{ value: "europe", label: "Europe" },
	{ value: "oceania", label: "Oceania" },
];

export function CountryFilters({ q, region }: CountryFiltersProps) {
	const navigate = useNavigate();

	return (
		<div className="mb-6 flex flex-col gap-3 sm:flex-row">
			<input
				type="text"
				defaultValue={q}
				placeholder="Search countries..."
				onInput={(e) => {
					const value = (e.target as HTMLInputElement).value;
					void navigate({
						to: "/countries",
						search: () => ({
							q: value,
							region,
						}),
					});
				}}
				className="flex-1 rounded-lg border px-4 py-2 text-sm"
				style={{
					borderColor: "var(--line)",
					backgroundColor: "var(--surface)",
					color: "var(--sea-ink)",
				}}
			/>
			<select
				defaultValue={region}
				onChange={(e) => {
					void navigate({
						to: "/countries",
						search: () => ({
							q,
							region: e.target.value as Region,
						}),
					});
				}}
				className="rounded-lg border px-4 py-2 text-sm"
				style={{
					borderColor: "var(--line)",
					backgroundColor: "var(--surface)",
					color: "var(--sea-ink)",
				}}
			>
				{REGIONS.map((r) => (
					<option key={r.value} value={r.value}>
						{r.label}
					</option>
				))}
			</select>
		</div>
	);
}
