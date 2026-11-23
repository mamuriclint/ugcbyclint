// Public form abuse protection uses saved submissions, not a local email queue.
export const CONTACT_WINDOW_MS = 60 * 60 * 1000;
export function contactLimitReached(count: number): boolean {
  return count >= 5;
}