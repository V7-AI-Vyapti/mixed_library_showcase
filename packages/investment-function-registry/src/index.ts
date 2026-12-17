import type {
    FunctionDefinition,
    RegisteredFunction,
} from '@vyapti/core/function-library';
import {
    normalize_fbi_crime_grid_csv,
    normalizeFbiCrimeGridCsvDefinition,
} from './functions/crime_csv_normalize_functions.js';
import {
    normalize_construction_spending_csv,
    normalize_cpi_grid_csv,
    normalize_gdp_grid_csv,
    normalizeConstructionSpendingCsvDefinition,
    normalizeCpiGridCsvDefinition,
    normalizeGdpGridCsvDefinition,
} from './functions/macro_csv_normalize_functions.js';
import {
    normalize_fhfa_county_hpi_csv,
    normalize_fhfa_hpi_csv,
    normalize_nyc_ctf_mortgage_csv,
    normalize_nyc_rolling_sales_csv,
    normalizeFhfaCountyHpiCsvDefinition,
    normalizeFhfaHpiCsvDefinition,
    normalizeNycCtfMortgageCsvDefinition,
    normalizeNycRollingSalesCsvDefinition,
} from './functions/us_dataset_normalize_functions.js';

export const functionRegistry = {
    normalize_construction_spending_csv: {
        definition: normalizeConstructionSpendingCsvDefinition,
        execute: (args: Record<string, unknown>) =>
            normalize_construction_spending_csv({
                text: String(args.text),
            }),
    },
    normalize_gdp_grid_csv: {
        definition: normalizeGdpGridCsvDefinition,
        execute: (args: Record<string, unknown>) =>
            normalize_gdp_grid_csv({
                text: String(args.text),
            }),
    },
    normalize_cpi_grid_csv: {
        definition: normalizeCpiGridCsvDefinition,
        execute: (args: Record<string, unknown>) =>
            normalize_cpi_grid_csv({
                text: String(args.text),
            }),
    },
    normalize_fbi_crime_grid_csv: {
        definition: normalizeFbiCrimeGridCsvDefinition,
        execute: (args: Record<string, unknown>) =>
            normalize_fbi_crime_grid_csv({
                text: String(args.text),
            }),
    },
    normalize_nyc_rolling_sales_csv: {
        definition: normalizeNycRollingSalesCsvDefinition,
        execute: (args: Record<string, unknown>) =>
            normalize_nyc_rolling_sales_csv({
                text: String(args.text),
                borough_code:
                    typeof args.borough_code === 'string' ||
                    typeof args.borough_code === 'number'
                        ? String(args.borough_code)
                        : undefined,
            }),
    },
    normalize_fhfa_hpi_csv: {
        definition: normalizeFhfaHpiCsvDefinition,
        execute: (args: Record<string, unknown>) =>
            normalize_fhfa_hpi_csv({
                text: String(args.text),
                place_name: args.place_name as string | undefined,
                filter_year: args.filter_year as string | undefined,
            }),
    },
    normalize_fhfa_county_hpi_csv: {
        definition: normalizeFhfaCountyHpiCsvDefinition,
        execute: (args: Record<string, unknown>) =>
            normalize_fhfa_county_hpi_csv({
                text: String(args.text),
                filter_year: args.filter_year as string | undefined,
            }),
    },
    normalize_nyc_ctf_mortgage_csv: {
        definition: normalizeNycCtfMortgageCsvDefinition,
        execute: (args: Record<string, unknown>) =>
            normalize_nyc_ctf_mortgage_csv({
                text: String(args.text),
            }),
    },
} satisfies Record<string, RegisteredFunction>;

function definitionOf(entry: RegisteredFunction): FunctionDefinition {
    return entry.definition;
}

export const functionDefinitions: FunctionDefinition[] =
    Object.values(functionRegistry).map(definitionOf);

export {
    normalize_fbi_crime_grid_csv,
    normalizeFbiCrimeGridCsvDefinition,
    normalize_construction_spending_csv,
    normalize_cpi_grid_csv,
    normalize_gdp_grid_csv,
    normalizeConstructionSpendingCsvDefinition,
    normalizeCpiGridCsvDefinition,
    normalizeGdpGridCsvDefinition,
    normalize_fhfa_county_hpi_csv,
    normalize_fhfa_hpi_csv,
    normalize_nyc_ctf_mortgage_csv,
    normalize_nyc_rolling_sales_csv,
    normalizeFhfaCountyHpiCsvDefinition,
    normalizeFhfaHpiCsvDefinition,
    normalizeNycCtfMortgageCsvDefinition,
    normalizeNycRollingSalesCsvDefinition,
};
