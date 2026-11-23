import { describe, expect, it } from "vitest";
import { activeSectionAt } from "@/lib/scroll-spy";

describe("Floating navigation section tracking", () => {
  it("selects the section crossing the upper third, even if the section is very tall", () => {
    expect(activeSectionAt([
      { id: "intro", top: -2400 },
      { id: "brands", top: -1600 },
      { id: "videos", top: -500 },
      { id: "find-me", top: 1000 },
    ], 900)).toBe("videos");
  });

  it("keeps the preceding section until the next one crosses the marker", () => {
    expect(activeSectionAt([
      { id: "intro", top: -600 },
      { id: "brands", top: 301 },
    ], 900)).toBe("intro");
  });

  it("selects the contact section at the bottom of the page", () => {
    expect(activeSectionAt([
      { id: "videos", top: -200 },
      { id: "find-me", top: 400 },
    ], 900, true)).toBe("find-me");
  });
});