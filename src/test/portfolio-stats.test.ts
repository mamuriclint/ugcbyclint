import { describe, expect, it } from "vitest";
import { formatViews, stats } from "@/data/portfolio";

describe("Intro summary stats", () => {
  it("shows 8.1k+ total followers", () => {
    expect(`${formatViews(stats.totalFollowers)}+`).toBe("8.1k+");
  });

  it("shows 3.2M+ total views", () => {
    expect(`${formatViews(stats.totalViews)}+`).toBe("3.2M+");
  });

  it("shows 295 videos", () => {
    expect(stats.videoCount).toBe(295);
  });
});
