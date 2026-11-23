import { useEffect, useState } from "react";
import { Briefcase, Mail, Moon, Play, Sun, User } from "lucide-react";

const items = [
  { id: "intro", label: "Intro", Icon: User },
  { id: "brands", label: "Brands", Icon: Briefcase },
  { id: "videos", label: "Videos", Icon: Play },
  { id: "find-me", label: "Find me", Icon: Mail },
];

export function FloatingNav() {
  const [active, setActive] = useState("intro");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <nav className="rise fixed bottom-6 left-1/2 z-50 -translate-x-1/2 [animation-delay:600ms]">
      <div className="flex items-center gap-1 rounded-full bg-nav p-1.5 text-nav-foreground shadow-2xl">
        {items.map(({ id, label, Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-label={label}
            className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm transition-all duration-300 sm:px-4 ${
              active === id ? "bg-nav-foreground/15 opacity-100" : "opacity-60 hover:opacity-100"
            }`}
          >
            <Icon className="size-4 sm:hidden" />
            <span className="hidden sm:inline">{label}</span>
          </a>
        ))}
        <span className="mx-1 h-5 w-px bg-nav-foreground/20" />
        <button
          onClick={toggle}
          aria-label="Toggle dark mode"
          className="rounded-full p-2 opacity-70 transition-opacity hover:opacity-100"
        >
          {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </button>
      </div>
    </nav>
  );
}
