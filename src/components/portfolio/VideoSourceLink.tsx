import { ArrowUpRight } from "lucide-react";
import type { FeaturedVideo } from "@/data/portfolio";

export function VideoSourceLink({ video, platform }: { video: FeaturedVideo; platform: string }) {
  return (
    <figcaption className="mt-3 text-xs">
      <a
        href={video.shareUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`View ${video.title} on ${platform}`}
        className="inline-flex flex-wrap items-center gap-1 text-muted-foreground underline underline-offset-2 transition-colors hover:text-foreground"
      >
        View on {platform}
        {video.views !== undefined ? ` · ${video.views.toLocaleString("en-US")} views` : ""}
        <ArrowUpRight className="size-3 shrink-0" />
      </a>
    </figcaption>
  );
}