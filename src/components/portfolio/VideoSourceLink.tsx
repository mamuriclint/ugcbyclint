import { ArrowUpRight } from "lucide-react";
import { formatViews, type FeaturedVideo } from "@/data/portfolio";

export function VideoSourceLink({ video, platform }: { video: FeaturedVideo; platform: string }) {
  return (
    <figcaption className="mt-3 text-xs">
      <a
        href={video.shareUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`View ${video.title} on ${platform}`}
        className="inline-flex flex-wrap items-center gap-1 text-muted-foreground underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-foreground hover:decoration-ring"
      >
        View on {platform}
        {video.views !== undefined ? ` · ${formatViews(video.views)} views` : ""}
        <ArrowUpRight className="size-3 shrink-0" />
      </a>
    </figcaption>
  );
}