import { describe, expect, it } from "vitest";
import { messengers, socials, stats } from "@/data/portfolio";

describe("Direct messaging links", () => {
  it("offers Clint's WhatsApp and Viber chat links", () => {
    expect(messengers.map((m) => m.href)).toEqual([
      "https://wa.me/message/TDBFVB3XCSOAF1",
      "https://viber.me/639177367240",
    ]);
  });

  it("keeps messaging links out of the follower totals", () => {
    expect(socials.some((s) => messengers.some((m) => m.href === s.href))).toBe(false);
    expect(stats.totalFollowers).toBe(6279);
  });
});
