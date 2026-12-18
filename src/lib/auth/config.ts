const REQUIRED_GOOGLE_AUTH_ENV = [
  "AUTH_SECRET",
  "AUTH_GOOGLE_ID",
  "AUTH_GOOGLE_SECRET",
] as const;

/** Report missing names only; never expose credential values to the UI. */
export function getGoogleAuthConfiguration() {
  const missing = REQUIRED_GOOGLE_AUTH_ENV.filter(
    (name) => !process.env[name]?.trim(),
  );
  return { configured: missing.length === 0, missing: [...missing] };
}

/** Public guest demo: explicit opt-in only, for hosted previews without OAuth. */
export function isGuestDemoEnabled() {
  return process.env.STUDYRUNWAY_GUEST_DEMO === "true";
}

/**
 * Guest access is active only when OAuth is NOT configured. If a deployment
 * later adds Google sign-in, a leftover guest flag must not silently bypass
 * it on the API while the page still shows the sign-in gate.
 */
export function isGuestDemoActive() {
  return isGuestDemoEnabled() && !getGoogleAuthConfiguration().configured;
}
