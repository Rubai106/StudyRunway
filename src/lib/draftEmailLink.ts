/**
 * Build a mailto: handoff for an email draft. StudyRunway never sends mail
 * itself; this opens the user's own mail app with the draft pre-filled so
 * they review and send it from their own account.
 */
export function isPlausibleEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function draftEmailMailto(to: string, subject: string, body: string): string | null {
  const recipient = to.trim();
  if (!isPlausibleEmail(recipient)) return null;
  const params = new URLSearchParams();
  if (subject.trim()) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${encodeURIComponent(recipient)}${query ? `?${query}` : ""}`;
}
