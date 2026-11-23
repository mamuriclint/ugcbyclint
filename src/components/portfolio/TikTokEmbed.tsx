import { useEffect, useRef } from "react";
import { Play } from "lucide-react";

declare global {
  interface Window {
    tiktokEmbedLoaded?: boolean;
  }
}

function loadEmbedScript() {
  if (typeof document === "undefined") return;
  if (document.querySelector('script[src="https://www.tiktok.com/embed.js"]')) return;
  const s = document.createElement("script");
  s.src = "https://www.tiktok.com/embed.js";
  s.async = true;
  document.body.appendChild(s);
}

export type FeaturedVideo = {
  id: string;
  title: string;
  brand: string;
  shareUrl: string;
  cover?: string;
};

export function TikTokEmbed({ video }: { video: FeaturedVideo }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadEmbedScript();
  }, []);

  return (
    <figure ref={ref} className="group min-w-0">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card transition-transform duration-300 group-hover:-translate-y-1">
        <blockquote
          className="tiktok-embed m-0"
          cite={video.shareUrl}
          data-video-id={video.id}
          style={{ maxWidth: "100%", minWidth: "100%", margin: 0 }}
        >
          <section className="relative aspect-[9/16]">
            {video.cover ? (
              <img src={video.cover} alt={video.title} className="absolute inset-0 size-full object-cover" loading="lazy" />
            ) : null}
            <a
              href={video.shareUrl}
              target="_blank"
              rel="noreferrer"
              className="absolute inset-0 flex items-center justify-center"
              aria-label={`Watch ${video.title} on TikTok`}
            >
              <span className="flex size-14 items-center justify-center rounded-full bg-background/80 backdrop-blur transition-transform group-hover:scale-110">
                <Play className="size-5" />
              </span>
            </a>
          </section>
        </blockquote>
      </div>
      <figcaption className="mt-3 flex justify-between gap-2 text-sm">
        <span className="truncate">{video.title}</span>
        <span className="shrink-0 text-muted-foreground">{video.brand}</span>
      </figcaption>
    </figure>
  );
}
