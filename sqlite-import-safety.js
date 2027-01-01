/**
 * Explicit mode gate for SQLite-to-PostgreSQL import.
 * A write-mode import must name the empty-destination confirmation flag.
 */
export function resolveImportMode(args = []) {
  const apply = args.includes('--apply');
  const confirmEmpty = args.includes('--confirm-empty-destination');
  if (confirmEmpty && !apply) {
    throw new Error('--confirm-empty-destination is valid only together with --apply');
  }
  if (apply && !confirmEmpty) {
    throw new Error('Write mode requires both --apply and --confirm-empty-destination after destination review');
  }
  return apply ? 'apply' : 'dry-run';
}
