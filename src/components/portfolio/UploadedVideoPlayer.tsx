import { ArrowUpRight } from "lucide-react";
import type { UploadedVideo } from "@/data/portfolio";

export function UploadedVideoPlayer({ video }: { video: UploadedVideo }) {
  return (
    <figure className="min-w-0">
      <video
        controls
        playsInline
        preload="none"
        poster={video.cover}
        aria-label={video.title}
        className="aspect-[9/16] w-full rounded-lg border border-border bg-card object-contain"
      >
        <source src={video.videoUrl} type="video/mp4" />
        <a href={video.shareUrl}>Watch {video.title}</a>
      </video>
      <figcaption className="mt-3 space-y-1 text-sm">
        <p className="font-medium">{video.title}</p>
        <p className="text-xs text-muted-foreground">{video.brand}</p>
        <a
          href={video.shareUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-xs text-muted-foreground underline underline-offset-2 transition-colors hover:text-foreground"
        >
          Original on {video.originalPlatform}
          <ArrowUpRight className="size-3" />
        </a>
      </figcaption>
    </figure>
  );
}