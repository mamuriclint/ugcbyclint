import { describe, expect, it, vi } from "vitest";
import { createVisitorHeartbeat, getTabVisitorId, isPublishedPortfolioHost, VISITOR_REFRESH_MS } from "@/lib/visitor-counts";

describe("Portfolio visitor counting", () => {
  it("keeps the same live viewer on reload without a persistent visitor identity", () => {
    const id = "04f21a2a-6164-416d-9420-5abff4102faf";
    const storage = { getItem: vi.fn().mockReturnValueOnce(null).mockReturnValueOnce(id), setItem: vi.fn() };
    const makeId = vi.fn().mockReturnValue(id);
    expect(getTabVisitorId(storage, makeId)).toBe(id);
    expect(getTabVisitorId(storage, makeId)).toBe(id);
    expect(makeId).toHaveBeenCalledTimes(1);
  });

  it("records one page view and then only refreshes live presence", async () => {
    const record = vi.fn().mockResolvedValue({ viewing_now: 2, total_views: 12 });
    const refresh = createVisitorHeartbeat(record);
    expect(await refresh()).toEqual({ viewing_now: 2, total_views: 12 });
    await refresh();
    expect(record.mock.calls).toEqual([[true], [false]]);
  });

  it("does not register duplicate views during concurrent refreshes", async () => {
    const record = vi.fn().mockResolvedValue({ viewing_now: 1, total_views: 1 });
    const refresh = createVisitorHeartbeat(record);
    await Promise.all([refresh(), refresh()]);
    expect(record).toHaveBeenCalledTimes(1);
  });

  it("retries failed registrations instead of pretending a view was saved", async () => {
    const record = vi.fn().mockRejectedValueOnce(new Error("Offline"))
      .mockResolvedValueOnce({ viewing_now: 1, total_views: 1 });
    const refresh = createVisitorHeartbeat(record);
    await expect(refresh()).rejects.toThrow("Offline");
    await refresh();
    expect(record.mock.calls).toEqual([[true], [true]]);
  });

  it("excludes editor previews and local checks from published counts", () => {
    expect(isPublishedPortfolioHost("ugclint.com")).toBe(true);
    expect(isPublishedPortfolioHost("www.ugclint.com")).toBe(true);
    expect(isPublishedPortfolioHost("astra-creator-story.lovable.app")).toBe(true);
    expect(isPublishedPortfolioHost("id-preview--882809c0-d724-47d1-8988-a94cfadb5d5d.lovable.app")).toBe(false);
    expect(isPublishedPortfolioHost("localhost")).toBe(false);
    expect(VISITOR_REFRESH_MS).toBe(30_000);
  });
});