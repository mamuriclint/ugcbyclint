import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent, type ReactNode } from "react";
import { CalendarDays, Check, Facebook, Instagram, Mail } from "lucide-react";
import { submitContact } from "@/lib/contact.functions";
import { FloatingNav } from "@/components/portfolio/FloatingNav";
import { Reveal } from "@/components/portfolio/Reveal";
import { TikTokEmbed } from "@/components/portfolio/TikTokEmbed";
import { UploadedVideoPlayer } from "@/components/portfolio/UploadedVideoPlayer";
import { brands, formatViews, messengers, profile, socials, stats, videos } from "@/data/portfolio";
import profilePhoto from "@/assets/clint-profile.jpg.asset.json";
import { Badge } from "@/components/ui/badge";
import { CustomPointer } from "@/components/portfolio/InteractionEffects";
import { VisitorCounts } from "@/components/portfolio/VisitorCounts";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "UGC by Clint | UGC Creator in the Philippines" },
      { name: "description", content: "Clint is a Philippines-based UGC creator making authentic short videos for skincare, tech, pet care, travel, lifestyle and gaming brands." },
      { property: "og:title", content: "UGC by Clint | UGC Creator in the Philippines" },
      { property: "og:description", content: "Clint is a Philippines-based UGC creator making authentic short videos for skincare, tech, pet care, travel, lifestyle and gaming brands." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      // This asset pointer is relative. Hosting supplies the absolute social preview.
    ],
  }),
  component: Index,
});

function Label({ children }: { children: string }) {
  return <p className="mb-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">{children}</p>;
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 12a4 4 0 1 0 4 4V4c.6 2.5 2.4 4.3 5 4.7" />
    </svg>
  );
}

const handset =
  "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z";

function MessengerIcon({ className, children }: { className?: string | undefined; children?: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="11.5" r="8.5" />
      <path d="M6 17.5l-1.7 3.7 3.7-1.6" />
      <g transform="translate(6 5.5) scale(0.5)">
        <path strokeWidth="3.5" d={handset} />
      </g>
      {children}
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return <MessengerIcon className={className} />;
}

function ViberIcon({ className }: { className?: string }) {
  return (
    <MessengerIcon className={className}>
      <path d="M14.4 7.6a4.4 4.4 0 0 1 1.9 1.9" />
      <path d="M14.4 5a7.4 7.4 0 0 1 3.3 3.3" />
    </MessengerIcon>
  );
}

function Index() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  const submit = useServerFn(submitContact);
  const [formState, setFormState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [formError, setFormError] = useState("");
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setFormState("sending");
    setFormError("");
    try {
      const result = await submit({
        data: {
          name: String(f.get("name") ?? ""),
          email: String(f.get("email") ?? ""),
          message: String(f.get("message") ?? ""),
        },
      });
      if (result.ok) {
        setFormState("sent");
        form.reset();
      } else {
        setFormState("error");
        setFormError(result.error);
      }
    } catch {
      setFormState("error");
      setFormError("Something went wrong. Please try again.");
    }
  };
  const input = "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-ring";

  return (
    <main className="mx-auto max-w-6xl px-6 pb-16">
      <section id="intro" className="flex min-h-[92vh] flex-col justify-center pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="rise mb-4 text-xs uppercase tracking-[0.2em] text-muted-foreground [animation-delay:100ms]">
              UGC Creator · {profile.location}
            </p>
            <div className="rise mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground [animation-delay:150ms]">
              {profile.countries.filter((c) => c.current).map((c) => (
                <span key={c.code} title={c.name} className="inline-flex items-center gap-1">
                  <span aria-label="Currently in">📍</span>
                  <img src={`https://flagcdn.com/w40/${c.code}.png`} alt={c.name} width={20} height={14} className="h-3.5 w-5 rounded-[2px] object-cover" />
                </span>
              ))}
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center">
                <ul aria-label="Countries visited" className="flex items-center gap-1.5">
                  {profile.countries.filter((c) => !c.current).map((c) => (
                    <li key={c.code} title={c.name}>
                      <img src={`https://flagcdn.com/w40/${c.code}.png`} alt={c.name} width={20} height={14} className="h-3.5 w-5 rounded-[2px] object-cover opacity-60 transition-opacity hover:opacity-100" />
                    </li>
                  ))}
                </ul>
              </span>
            </div>
            <h1 className="rise font-serif text-5xl leading-[1.02] sm:text-7xl [animation-delay:200ms]">
              Hi, I'm {profile.name}.
              <br />
              <span className="italic text-muted-foreground">{profile.pitch}</span>
            </h1>
            <p className="rise mt-6 max-w-lg text-muted-foreground [animation-delay:350ms]">{profile.bio}</p>
            <Badge variant="available" className="rise mt-4 gap-2 rounded-full px-3 py-1.5 font-semibold [animation-delay:400ms]">
              <span aria-hidden="true" className="availability-dot size-1.5 shrink-0 rounded-full bg-availability-foreground" />
              {profile.availability}
            </Badge>
            <div className="mt-6 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
              {profile.niches.map((n, i) => (
                <span key={n} className="rise rounded-full border border-border px-3 py-1.5 text-center text-sm sm:px-4" style={{ animationDelay: `${450 + i * 80}ms` }}>
                  {n}
                </span>
              ))}
            </div>
            <dl className="rise mt-10 grid max-w-lg grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4 [animation-delay:1050ms]">
              {[
                { value: `${formatViews(stats.totalViews)}+`, label: "Total views" },
                { value: `${formatViews(stats.totalFollowers)}+`, label: "Followers" },
                { value: String(stats.brandCount), label: "Brands" },
                { value: String(stats.videoCount), label: "Videos" },
              ].map((s) => (
                <div key={s.label}>
                  <dd className="font-serif text-3xl">{s.value}</dd>
                  <dt className="mt-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="rise mx-auto w-full max-w-xs [animation-delay:400ms] lg:max-w-sm">
            <img
              src={profilePhoto.url}
              alt={`Portrait of ${profile.name}`}
              className="aspect-[3/4] w-full rounded-3xl border border-border object-cover object-top shadow-xl"
            />
          </div>
        </div>
      </section>

      <section id="brands" className="scroll-mt-16 py-16">
        <Reveal>
          <Label>Brands I've worked with</Label>
          <div className="marquee-mask overflow-hidden">
            <div className="marquee-track flex w-max gap-3 hover:[animation-play-state:paused]">
              {[...brands, ...brands].map((b, i) => (
                <div key={`${b.name}-${i}`} aria-hidden={i >= brands.length} className="group flex h-24 w-40 shrink-0 flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-4 text-center">
                  {b.logo ? (
                    <img src={b.logo} alt={`${b.name} logo`} className="max-h-9 w-auto max-w-full object-contain" />
                  ) : (
                    <span className="font-serif text-lg">{b.name}</span>
                  )}
                  <span className="text-[11px] text-muted-foreground">{b.type}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section id="videos" className="scroll-mt-16 py-16">
        <Reveal>
          <Label>Sample videos</Label>
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-3">
            {videos.map((v) => (
              v.source === "upload"
                ? <UploadedVideoPlayer key={v.id} video={v} />
                : <TikTokEmbed key={v.id} video={v} />
            ))}
          </div>
        </Reveal>
      </section>

      <section id="find-me" className="scroll-mt-16 py-16">
        <Reveal>
          <Label>Where to find me</Label>
          <h2 className="mb-8 font-serif text-4xl sm:text-5xl">Let's make something <span className="italic text-muted-foreground">together.</span></h2>
          <div className="flex items-center gap-6 text-muted-foreground">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${s.label} ${s.handle}`}
                title={`${s.label} ${s.handle}`}
                className="transition-all hover:-translate-y-0.5 hover:text-foreground"
              >
                {s.label === "TikTok" ? (
                  <TikTokIcon className="size-5" />
                ) : s.label === "Instagram" ? (
                  <Instagram className="size-5" strokeWidth={1.75} />
                ) : (
                  <Facebook className="size-5" strokeWidth={1.75} />
                )}
              </a>
            ))}
            {messengers.map((m) => (
              <a
                key={m.label}
                href={m.href}
                target="_blank"
                rel="noreferrer"
                aria-label={m.label}
                title={m.label}
                className="transition-all hover:-translate-y-0.5 hover:text-foreground"
              >
                {m.label === "WhatsApp" ? <WhatsAppIcon className="size-5" /> : <ViberIcon className="size-5" />}
              </a>
            ))}
            <a
              href={`mailto:${profile.email}`}
              onClick={(e) => { e.preventDefault(); copy(); }}
              aria-label={copied ? "Email address copied" : `Copy email address ${profile.email}`}
              title={copied ? "Copied!" : profile.email}
              className="transition-all hover:-translate-y-0.5 hover:text-foreground"
            >
              {copied ? <Check className="size-5" strokeWidth={1.75} /> : <Mail className="size-5" strokeWidth={1.75} />}
            </a>
            <a
              href={profile.bookingUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Book a 15-minute call on Cal.com"
              title="Book a 15-minute call on Cal.com"
              className="transition-all hover:-translate-y-0.5 hover:text-foreground"
            >
              <CalendarDays className="size-5" strokeWidth={1.75} />
            </a>
          </div>
          <form onSubmit={send} className="mt-10 grid gap-3 sm:grid-cols-2">
            <p className="mb-1 text-sm text-muted-foreground sm:col-span-2">{profile.replyTime}</p>
            <input name="name" required placeholder="Your name" className={input} />
            <input name="email" type="email" required placeholder="Your email" className={input} />
            <textarea name="message" required rows={4} placeholder="For work, collabs & everything else…" className={`${input} sm:col-span-2`} />
            <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
              <button
                disabled={formState === "sending"}
                className="rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                {formState === "sending" ? "Sending…" : "Send message"}
              </button>
              <a
                href={profile.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm transition-transform hover:-translate-y-0.5"
              >
                <CalendarDays className="size-4" strokeWidth={1.75} />
                Book a call
              </a>
              {messengers.map((m) => (
                <a
                  key={m.label}
                  href={m.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm transition-transform hover:-translate-y-0.5"
                >
                  {m.label === "WhatsApp" ? <WhatsAppIcon className="size-4" /> : <ViberIcon className="size-4" />}
                  {m.label}
                </a>
              ))}
            </div>
            {formState === "sent" && (
              <p className="text-sm text-muted-foreground sm:col-span-2">
                Thanks! Your message is in — I'll get back to you soon.
              </p>
            )}
            {formState === "error" && (
              <p className="text-sm text-destructive sm:col-span-2">{formError}</p>
            )}
          </form>
        </Reveal>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pt-10 text-xs text-muted-foreground max-sm:justify-center">
        <span className="whitespace-nowrap">© {new Date().getFullYear()} {profile.footerName}</span>
        <VisitorCounts />
      </footer>
      <FloatingNav />
      <CustomPointer />
    </main>
  );
}
