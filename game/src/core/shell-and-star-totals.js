// Shells and stars: three of each on every one of 144 lakes.
import { lakeCatalogue } from './lake-catalogue-144.js';
export function shellTotal() { return lakeCatalogue().reduce((sum, lake) => sum + lake.shells, 0); }
export function starTotal() { return lakeCatalogue().reduce((sum, lake) => sum + lake.stars, 0); }
