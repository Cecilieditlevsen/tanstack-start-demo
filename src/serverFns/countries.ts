import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type Region =
	| "all"
	| "africa"
	| "americas"
	| "asia"
	| "europe"
	| "oceania";

export type CountryListItem = {
	code: string;
	name: string;
	flag: string;
	region: string;
	capital: string;
	population: number;
};

export type CountryDetail = {
	code: string;
	name: string;
	officialName: string;
	flag: string;
	region: string;
	subregion: string;
	capital: string;
	population: number;
	area: number;
	languages: string[];
	currencies: { name: string; symbol: string }[];
	borders: { code: string; name: string }[];
	mapUrl: string;
};

type RawCountryListItem = {
	name: { common: string; official: string };
	cca3: string;
	flags: { svg: string; png: string };
	region: string;
	capital: string[];
	population: number;
};

type RawCountryDetail = {
	name: { common: string; official: string };
	cca3: string;
	flags: { svg: string; png: string };
	region: string;
	subregion: string;
	capital: string[];
	population: number;
	area: number;
	languages: Record<string, string>;
	currencies: Record<string, { name: string; symbol: string }>;
	borders: string[];
	maps: { googleMaps: string; openStreetMaps: string };
};

function normalizeListItem(raw: RawCountryListItem): CountryListItem {
	return {
		code: raw.cca3,
		name: raw.name.common,
		flag: raw.flags.svg,
		region: raw.region,
		capital: raw.capital?.[0] ?? "N/A",
		population: raw.population,
	};
}

function normalizeDetail(
	raw: RawCountryDetail,
	borderNames: Map<string, string>,
): CountryDetail {
	return {
		code: raw.cca3,
		name: raw.name.common,
		officialName: raw.name.official,
		flag: raw.flags.svg,
		region: raw.region,
		subregion: raw.subregion ?? "",
		capital: raw.capital?.[0] ?? "N/A",
		population: raw.population,
		area: raw.area ?? 0,
		languages: Object.values(raw.languages ?? {}),
		currencies: Object.values(raw.currencies ?? {}).map((c) => ({
			name: c.name,
			symbol: c.symbol,
		})),
		borders: (raw.borders ?? []).map((code) => ({
			code,
			name: borderNames.get(code) ?? code,
		})),
		mapUrl: raw.maps?.googleMaps ?? "",
	};
}

const fetchCountriesInput = z.object({
	q: z.string().catch("").default(""),
	region: z
		.enum(["all", "africa", "americas", "asia", "europe", "oceania"])
		.catch("all")
		.default("all"),
});

const fetchCountryByCodeInput = z.object({
	code: z.string().transform((v) => v.toUpperCase()),
});

export const fetchCountries = createServerFn({ method: "GET" })
	.inputValidator(fetchCountriesInput)
	.handler(async ({ data }) => {
		const response = await fetch(
			"https://restcountries.com/v3.1/all?fields=name,cca3,flags,region,capital,population",
		);

		if (!response.ok) {
			throw new Error(`Failed to fetch countries: ${response.status}`);
		}

		const raw: RawCountryListItem[] = await response.json();
		let countries = raw.map(normalizeListItem);

		if (data.region !== "all") {
			countries = countries.filter(
				(country) => country.region.toLowerCase() === data.region.toLowerCase(),
			);
		}

		if (data.q) {
			const q = data.q.toLowerCase();
			countries = countries.filter((country) =>
				country.name.toLowerCase().includes(q),
			);
		}

		return countries.sort((a, b) => a.name.localeCompare(b.name));
	});

export const fetchCountryByCode = createServerFn({ method: "GET" })
	.inputValidator(fetchCountryByCodeInput)
	.handler(async ({ data }) => {
		const response = await fetch(
			`https://restcountries.com/v3.1/alpha/${data.code}?fields=name,cca3,flags,region,subregion,capital,population,area,languages,currencies,borders,maps`,
		);

		if (response.status === 404 || response.status === 400) {
			throw notFound();
		}

		if (!response.ok) {
			throw new Error(
				`Failed to fetch country ${data.code}: ${response.status}`,
			);
		}

		const raw: RawCountryDetail = await response.json();

		let borderNames = new Map<string, string>();
		if (raw.borders && raw.borders.length > 0) {
			try {
				const listResponse = await fetch(
					"https://restcountries.com/v3.1/all?fields=name,cca3",
				);
				if (listResponse.ok) {
					const allCountries: { name: { common: string }; cca3: string }[] =
						await listResponse.json();
					borderNames = new Map(
						allCountries.map((country) => [country.cca3, country.name.common]),
					);
				}
			} catch {
				// non-fatal: border names will fall back to cca3 codes
			}
		}

		return normalizeDetail(raw, borderNames);
	});
