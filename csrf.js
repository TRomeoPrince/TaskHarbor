/**
 * Browser CSRF boundary for cookie-authenticated mutations.
 * Require an exact Origin match; missing Origin is rejected rather than
 * treated as trusted. Sec-Fetch-Site is an additional browser signal.
 */
export function validateMutationOrigin({ origin, fetchSite, configuredOrigin, requestOrigin }) {
  const expected = configuredOrigin || requestOrigin;
  if (!expected) return { ok: false, reason: 'Mutation origin cannot be established' };
  if (typeof origin !== 'string' || !origin) return { ok: false, reason: 'Missing Origin header' };
  let actual;
  let target;
  try {
    actual = new URL(origin).origin;
    target = new URL(expected).origin;
  } catch {
    return { ok: false, reason: 'Malformed Origin header' };
  }
  if (actual !== target) return { ok: false, reason: 'Origin mismatch' };
  if (fetchSite && !['same-origin', 'none'].includes(fetchSite)) {
    return { ok: false, reason: 'Cross-site mutation blocked' };
  }
  return { ok: true };
}
