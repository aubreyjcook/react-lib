/**
 * Joins class names, dropping falsy values. A dependency-free stand-in for
 * `clsx` + `tailwind-merge`; swap those two in if conflicting-class handling
 * is ever needed.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
