import type { UploadedVideo } from "@/data/portfolio";
import { VideoSourceLink } from "./VideoSourceLink";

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
      <VideoSourceLink video={video} platform={video.originalPlatform} />
    </figure>
  );
}