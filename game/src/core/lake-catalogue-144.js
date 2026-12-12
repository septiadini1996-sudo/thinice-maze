// The full 144-lake catalogue: 12 reaches of 12, featured names kept.
import { ALL_REACHES } from '../data/all-reaches-12.js';
import { ALL_TYPES } from '../data/all-maze-types-12.js';
import { FEATURED_LAKES } from '../data/featured-lakes-48.js';
export function lakeCatalogue() {
  const featured = new Map(FEATURED_LAKES.map(lake => [lake.number, lake.name]));
  const lakes = [];
  for (let number = 1; number <= 144; number++) {
    const reach = ALL_REACHES[Math.floor((number - 1) / 12)];
    const type = ALL_TYPES[(number - 1) % 12];
    lakes.push({
      number, reach: reach.name, type: type.name,
      name: featured.get(number) || reach.name.toLowerCase() + ' ' + number,
      shells: number % 2 ? 3 : 2, stars: number % 2 ? 2 : 3,
    });
  }
  return lakes;
}
export function lakeByNumber(number) { return lakeCatalogue()[number - 1]; }
