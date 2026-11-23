import { useEffect, useRef, useState } from "react";
import { Eye } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { createVisitorHeartbeat, getTabVisitorId, isPublishedPortfolioHost, VISITOR_REFRESH_MS, type VisitorCounts as Counts } from "@/lib/visitor-counts";

export function VisitorCounts() {
  const [counts, setCounts] = useState<Counts | null>(null);
  const refreshRef = useRef<(() => Promise<Counts>) | null>(null);

  useEffect(() => {
    let active = true;
    if (!refreshRef.current) {
      const track = isPublishedPortfolioHost(window.location.hostname);
      const pageId = crypto.randomUUID();
      let visitorId: string = pageId;
      if (track) {
        try { visitorId = getTabVisitorId(window.sessionStorage, () => crypto.randomUUID()); } catch { /* Storage may be disabled. */ }
      }
      refreshRef.current = createVisitorHeartbeat(async (countView) => {
        const response = track
          ? await supabase.rpc("track_portfolio_page", { _visitor_id: visitorId, _page_id: pageId, _count_view: countView })
          : await supabase.rpc("get_portfolio_counts");
        if (response.error) throw response.error;
        const snapshot = response.data?.[0];
        if (!snapshot) throw new Error("Visitor counts unavailable");
        return snapshot;
      });
    }
    const update = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const snapshot = await refreshRef.current?.();
        if (active && snapshot) setCounts(snapshot);
      } catch {
        // Never invent a number or retain a stale live-presence count after a failed refresh.
        if (active) setCounts(null);
      }
    };
    void update();
    const interval = window.setInterval(() => { void update(); }, VISITOR_REFRESH_MS);
    document.addEventListener("visibilitychange", update);
    return () => {
      active = false;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const viewing = counts?.viewing_now;
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
      <span className="inline-flex items-center gap-2 whitespace-nowrap">
        <span aria-hidden="true" className={`size-1.5 rounded-full ${viewing !== undefined && viewing > 0 ? "bg-availability" : "bg-muted-foreground"}`} />
        <span><span className="tabular-nums text-foreground">{viewing ?? "—"}</span> {viewing === 1 ? "person" : "people"} viewing now</span>
      </span>
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
        <Eye aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
        <span><span className="tabular-nums text-foreground">{counts ? counts.total_views.toLocaleString("en-US") : "—"}</span> total views</span>
      </span>
    </div>
  );
}