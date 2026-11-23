import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Play } from "lucide-react";
import { FloatingNav } from "@/components/portfolio/FloatingNav";
import { Reveal } from "@/components/portfolio/Reveal";
import { brands, profile, socials, videos } from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${profile.name} — UGC Creator Portfolio` },
      { name: "description", content: `${profile.name} creates authentic UGC videos for study, skincare, tech, pet and travel brands.` },
      { property: "og:title", content: `${profile.name} — UGC Creator Portfolio` },
      { property: "og:description", content: "Authentic, scroll-stopping short videos for brands." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Label({ children }: { children: string }) {
  return <p className="mb-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">{children}</p>;
}

function Index() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Collab inquiry from ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  const input = "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-ring";

  return (
    <main className="mx-auto max-w-3xl px-6 pb-40">
      <section id="intro" className="flex min-h-[92vh] flex-col justify-center pt-20">
        <div className="rise mb-8 flex size-20 items-center justify-center rounded-full bg-muted font-serif text-3xl">
          {profile.name[0]}
        </div>
        <p className="rise mb-4 text-xs uppercase tracking-[0.2em] text-muted-foreground [animation-delay:100ms]">
          UGC Creator · {profile.location}
        </p>
        <h1 className="rise font-serif text-5xl leading-[1.02] sm:text-7xl [animation-delay:200ms]">
          Hi, I'm {profile.name}.
          <br />
          <span className="italic text-muted-foreground">{profile.pitch}</span>
        </h1>
        <p className="rise mt-6 max-w-lg text-muted-foreground [animation-delay:350ms]">{profile.bio}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {profile.niches.map((n, i) => (
            <span key={n} className="rise rounded-full border border-border px-4 py-1.5 text-sm" style={{ animationDelay: `${450 + i * 80}ms` }}>
              {n}
            </span>
          ))}
        </div>
        <div className="rise mt-8 flex gap-3 [animation-delay:900ms]">
          <a href="#videos" className="rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground transition-transform hover:-translate-y-0.5">See my work</a>
          <a href="#find-me" className="rounded-full border border-input px-6 py-3 text-sm transition-colors hover:bg-accent">Find me</a>
        </div>
      </section>

      <section id="brands" className="scroll-mt-16 py-16">
        <Reveal>
          <Label>Brands I've worked with</Label>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {brands.map((b) => (
              <div key={b.name} className="group flex aspect-[3/2] min-w-0 flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                {b.logo ? (
                  <img src={b.logo} alt={`${b.name} logo`} className="max-h-12 w-auto max-w-full object-contain grayscale transition-all duration-300 group-hover:grayscale-0" />
                ) : (
                  <span className="font-serif text-2xl">{b.name}</span>
                )}
                <span className="text-xs text-muted-foreground">{b.type}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="videos" className="scroll-mt-16 py-16">
        <Reveal>
          <Label>Sample videos</Label>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {videos.map((v) => (
              <figure key={v.title} className="group">
                <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-tile transition-transform duration-300 group-hover:-translate-y-1">
                  {v.src ? (
                    <video src={v.src} poster={v.poster} controls playsInline preload="metadata" className="size-full object-cover" />
                  ) : (
                    <div className="flex size-full items-center justify-center">
                      <span className="flex size-14 items-center justify-center rounded-full bg-background/80 backdrop-blur transition-transform group-hover:scale-110">
                        <Play className="size-5" />
                      </span>
                    </div>
                  )}
                </div>
                <figcaption className="mt-3 flex justify-between text-sm">
                  <span>{v.title}</span>
                  <span className="text-muted-foreground">{v.brand}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="find-me" className="scroll-mt-16 py-16">
        <Reveal>
          <Label>Where to find me</Label>
          <h2 className="mb-8 font-serif text-4xl sm:text-5xl">Let's make something <span className="italic text-muted-foreground">together.</span></h2>
          <div className="border-t border-border">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between border-b border-border py-5 transition-colors hover:text-muted-foreground">
                <span className="text-lg">{s.label}</span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  {s.handle}
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
            <div className="flex items-center justify-between border-b border-border py-5">
              <span className="text-lg">Email</span>
              <button onClick={copy} className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
                {profile.email}
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              </button>
            </div>
          </div>
          <form onSubmit={send} className="mt-10 grid gap-3 sm:grid-cols-2">
            <input name="name" required placeholder="Your name" className={input} />
            <input name="email" type="email" required placeholder="Your email" className={input} />
            <textarea name="message" required rows={4} placeholder="Tell me about your brand…" className={`${input} sm:col-span-2`} />
            <button className="rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground transition-transform hover:-translate-y-0.5 sm:col-span-2 sm:justify-self-start">
              Send message
            </button>
          </form>
        </Reveal>
      </section>

      <footer className="pt-10 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {profile.name} · UGC Creator
      </footer>
      <FloatingNav />
    </main>
  );
}
