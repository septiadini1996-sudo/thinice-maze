// Format run time as minutes, seconds and tenths.
export function formatRunTime(timeMs) {
  const totalTenths = Math.round(timeMs / 100);
  const minutes = Math.floor(totalTenths / 600);
  const seconds = Math.floor((totalTenths % 600) / 10);
  const tenths = totalTenths % 10;
  return minutes + ':' + String(seconds).padStart(2, '0') + '.' + tenths;
}
