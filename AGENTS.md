<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Portfolio
- All portfolio copy, brands, videos and socials live in src/data/portfolio.ts so content edits never touch layout code.
- Theme is a class-based .dark on <html>, set by an inline head script from localStorage to avoid a flash.
- Store newly downloaded portfolio logos as CDN asset pointers and use their `.url` in portfolio data to keep binary downloads out of the repository.
- Keep uploaded videos and their poster images as CDN asset pointers, and distinguish uploads from TikTok entries in portfolio data so native players and external embeds can share one video grid.
- Render video source labels through one shared link component, using optional recorded view counts so unknown metrics are never fabricated.
- Derive featured-video order from recorded views in portfolio data, with unknown counts last, so all consumers share the same ranking.
- Floating navigation uses viewport section positions with scroll/resize updates and a page-end override, so tall sections and dynamic media sizes track reliably.
- Isolate pointer and click sound in browser effects; preserve native cursors for touch, forms and media, and synthesize quiet audio only on interaction with a persisted mute setting so optional polish cannot block navigation.
- Contact submissions are saved before sending the fixed owner notification through the managed email helper; notification failures must never discard the submission or trigger duplicate form retries.
- Keep app email templates in the React Email registry and load the sending helper only inside server handlers; managed delivery requires no local email queue or email tables.
- Derive sitemap URLs from required route-level sitemap decisions using the shared inventory helper; exclude internal endpoints and omit lastmod without authoritative page timestamps so discovery stays accurate.
- Omit relative asset-pointer image tags from route metadata and let hosting supply the absolute social preview so external crawlers never receive an invalid image URL.
- Keep footer visitor counts separate from video metrics and managed Analytics: session-only tab IDs and per-document page IDs heartbeat through aggregate-only database RPCs; exclude previews, deduplicate reloads and retries, and never invent counts.
