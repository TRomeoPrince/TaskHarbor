/**
 * Cookie-authenticated browser mutation boundary.
 * Origin must match the configured public origin exactly; missing and malformed
 * values fail closed. Fetch Metadata is an additional browser-side signal.
 */
export function validateMutationOrigin({ origin, fetchSite, configuredOrigin, configuredOrigins = [], requestOrigin }) {
  const expected = [configuredOrigin, ...configuredOrigins, requestOrigin].filter(Boolean);
  if (!expected.length) return { ok: false, reason: 'Mutation origin cannot be established' };
  if (typeof origin !== 'string' || !origin) return { ok: false, reason: 'Missing Origin header' };
  let actual;
  let targets;
  try {
    actual = new URL(origin).origin;
    targets = expected.map(value => new URL(value).origin);
  } catch {
    return { ok: false, reason: 'Malformed Origin header' };
  }
  if (!targets.includes(actual)) return { ok: false, reason: 'Origin mismatch' };
  if (fetchSite && !['same-origin', 'none'].includes(fetchSite)) {
    return { ok: false, reason: 'Cross-site mutation blocked' };
  }
  return { ok: true };
}
