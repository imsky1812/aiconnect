// A file's size as the visitor reads it, in kilobytes or megabytes, in the module's language.

const KILOBYTE = 1024;
const MEGABYTE = KILOBYTE * 1024;
// The kilobytes a megabyte holds, the count at which the size reads in megabytes.
const KILOBYTES_PER_MEGABYTE = MEGABYTE / KILOBYTE;

export function fileSize(bytes: number, locale: string): string {
  // A file of any bytes reads as at least one kilobyte, so a small file never reads as zero; an empty file does.
  const kilobytes = bytes === 0 ? 0 : Math.max(1, Math.round(bytes / KILOBYTE));
  // Once the rounded kilobytes reach a megabyte the size reads in megabytes, so it never reads "1,024 kB".
  const megabytes = kilobytes >= KILOBYTES_PER_MEGABYTE;
  const value = megabytes ? bytes / MEGABYTE : kilobytes;
  return new Intl.NumberFormat(locale, {
    style: 'unit',
    unit: megabytes ? 'megabyte' : 'kilobyte',
    unitDisplay: 'short',
    maximumFractionDigits: megabytes ? 1 : 0,
  }).format(value);
}
