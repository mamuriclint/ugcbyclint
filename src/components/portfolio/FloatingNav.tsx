import { useEffect, useState } from "react";
import { Briefcase, Home, Mail, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { activeSectionAt } from "@/lib/scroll-spy";
import { ClickSoundToggle } from "@/components/portfolio/InteractionEffects";

const items = [
  { id: "intro", label: "Home", Icon: Home },
  { id: "brands", label: "Brands", Icon: Briefcase },
  { id: "videos", label: "Videos", Icon: Play },
  { id: "find-me", label: "Find Me", Icon: Mail },
];

export function FloatingNav() {
  const [active, setActive] = useState("intro");

  useEffect(() => {
    const sections = items.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    let frame = 0;
    const update = () => {
      frame = 0;
      setActive(activeSectionAt(
        sections.map((element) => ({ id: element.id, top: element.getBoundingClientRect().top })),
        window.innerHeight,
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2,
      ));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    sections.forEach((element) => observer.observe(element));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    update();
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, []);

  return (
    <nav aria-label="Portfolio sections" className="rise fixed top-4 left-1/2 z-50 -translate-x-1/2 [animation-delay:600ms]">
      <div className="liquid-glass-nav flex items-center gap-1 rounded-full p-1.5 text-nav-foreground">
        {items.map(({ id, label, Icon }) => (
          <Button asChild variant="ghost"
            key={id}
            className={`h-auto min-h-11 min-w-11 gap-2 rounded-full px-3 py-2 text-sm text-nav-foreground transition-colors duration-200 hover:bg-ring/12 hover:text-nav-foreground sm:px-4 ${
              active === id ? "bg-accent font-medium text-accent-foreground shadow-[inset_0_1px_0_var(--glass-highlight)] ring-1 ring-ring/35 hover:bg-accent/90 hover:text-accent-foreground" : "font-normal"
            }`}
          >
            <a href={`#${id}`} aria-label={label} aria-current={active === id ? "location" : undefined} title={label}>
            <Icon className="size-4" />
            <span className="hidden sm:inline">{label}</span>
            </a>
          </Button>
        ))}
        <span className="mx-1 h-5 w-px bg-ring/30" />
        <ClickSoundToggle />
      </div>
    </nav>
  );
}
