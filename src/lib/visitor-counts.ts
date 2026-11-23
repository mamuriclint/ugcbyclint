export const VISITOR_REFRESH_MS = 30_000;

export type VisitorCounts = { viewing_now: number; total_views: number };

export function getTabVisitorId(storage: Pick<Storage, "getItem" | "setItem">, makeId: () => string): string {
  try {
    const existing = storage.getItem("portfolio-viewer");
    if (existing && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(existing)) return existing;
    const id = makeId();
    storage.setItem("portfolio-viewer", id);
    return id;
  } catch {
    return makeId();
  }
}

export function isPublishedPortfolioHost(hostname: string): boolean {
  return ["ugclint.com", "www.ugclint.com", "astra-creator-story.lovable.app"].includes(hostname);
}

// One page view per document, not per heartbeat. The database also deduplicates retries.
export function createVisitorHeartbeat(
  record: (countView: boolean) => Promise<VisitorCounts>,
) {
  let counted = false;
  let pending: Promise<VisitorCounts> | undefined;
  return () => {
    if (pending) return pending;
    pending = record(!counted).then((counts) => {
      counted = true;
      return counts;
    }).finally(() => { pending = undefined; });
    return pending;
  };
}