import { describe, expect, it } from "vitest";
import { formatViews, videos } from "@/data/portfolio";

describe("Uploaded video view counts", () => {
  it("replaces TikTok embeds with the matching uploads and preserves original links", () => {
    const replacements = [
      ["7533052619539959047", "diy_cat_scratcher.mp4"],
      ["7692637748624280853", "stainless_litter_box.mp4"],
      ["7692657785661656341", "cat_wet_food.mp4"],
    ];
    for (const [id, filename] of replacements) {
      const video = videos.find((entry) => entry.id === id);
      expect(video?.shareUrl).toBe(`https://www.tiktok.com/@clint.ugc/video/${id}`);
      expect(video?.source).toBe("upload");
      if (!video || video.source !== "upload") throw new Error("Missing uploaded TikTok video");
      expect(video.originalPlatform).toBe("TikTok");
      expect(video.videoUrl.split("/").pop()).toBe(filename);
      expect(video.cover).toBeTruthy();
    }
  });

  it("displays featured videos from highest to lowest views", () => {
    expect(videos.map((video) => video.views)).toEqual([290251, 179000, 144000, 74845, 26051, 2800]);
  });

  it("records 2.8k views for Tiger Balm Philippines", () => {
    expect(videos.find((video) => video.id === "tiger-balm")?.views).toBe(2800);
  });

  it("records 144k views for Astra AI Video 1", () => {
    expect(videos.find((video) => video.id === "astra-ai-1")?.views).toBe(144000);
  });

  it("records 179k views for Astra AI Video 2", () => {
    expect(videos.find((video) => video.id === "astra-ai-2")?.views).toBe(179000);
  });
});

describe("Rounded view labels", () => {
  it("rounds thousands to one decimal with a k suffix", () => {
    expect(formatViews(2800)).toBe("2.8k");
    expect(formatViews(74845)).toBe("74.8k");
    expect(formatViews(290251)).toBe("290.3k");
  });

  it("drops the decimal for whole thousands", () => {
    expect(formatViews(144000)).toBe("144k");
    expect(formatViews(179000)).toBe("179k");
  });

  it("keeps counts under a thousand as-is", () => {
    expect(formatViews(298)).toBe("298");
  });
});