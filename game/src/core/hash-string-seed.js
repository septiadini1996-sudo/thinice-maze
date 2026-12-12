// Turn a lake name into a stable numeric seed.
export function hashStringSeed(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}
export function lakeSeed(lakeNumber) { return hashStringSeed('thinice-lake-' + lakeNumber); }
