import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";

describe("Public portfolio sitemap", () => {
  it("includes only the portfolio, not the email preview or sitemap endpoint", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(sitemapStaticPaths(router)).toEqual(["/"]);
  });

  it("uses the public domain and does not invent a modification date", () => {
    const xml = sitemapXML("https://ugclint.com", [{ path: "/" }]);
    expect(xml).toContain("<loc>https://ugclint.com/</loc>");
    expect(xml).not.toContain("<lastmod>");
  });

  it("rejects an off-site URL disguised as a path", () => {
    expect(() => sitemapXML("https://ugclint.com", [{ path: "//other.example/" }])).toThrow("Invalid sitemap path");
  });
});