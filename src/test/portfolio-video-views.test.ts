import { describe, expect, it } from "vitest";
import { videos } from "@/data/portfolio";

describe("Uploaded video view counts", () => {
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