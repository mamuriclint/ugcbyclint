import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CustomPointer() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dotEl = dot.current;
    const ringEl = ring.current;
    if (!dotEl || !ringEl) return;

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let frame = 0;

    const setPos = (el: HTMLDivElement, x: number, y: number) => {
      el.style.setProperty("--pointer-x", `${x}px`);
      el.style.setProperty("--pointer-y", `${y}px`);
    };

    const stop = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const step = () => {
      frame = 0;
      if (!visible) return;
      const dx = targetX - ringX;
      const dy = targetY - ringY;
      if (Math.hypot(dx, dy) < 0.25) {
        ringX = targetX;
        ringY = targetY;
        setPos(ringEl, ringX, ringY);
        return;
      }
      ringX += dx * 0.18;
      ringY += dy * 0.18;
      setPos(ringEl, ringX, ringY);
      frame = window.requestAnimationFrame(step);
    };

    const hide = () => {
      visible = false;
      stop();
      dotEl.dataset['visible'] = "false";
      ringEl.dataset['visible'] = "false";
      document.documentElement.classList.remove("custom-pointer-active");
    };

    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") return hide();
      const target = event.target;
      if (!(target instanceof Element) || target.closest("input, textarea, select, video, iframe, [contenteditable]")) return hide();

      targetX = event.clientX;
      targetY = event.clientY;
      setPos(dotEl, targetX, targetY);

      if (!visible || reduced.matches) {
        ringX = targetX;
        ringY = targetY;
        setPos(ringEl, ringX, ringY);
      } else if (!frame) {
        frame = window.requestAnimationFrame(step);
      }

      visible = true;
      const interactive = String(Boolean(target.closest("a, button, [role='button']")));
      const inverted = String(Boolean(target.closest(".section-accent")));
      dotEl.dataset['visible'] = "true";
      dotEl.dataset['interactive'] = interactive;
      dotEl.dataset['inverted'] = inverted;
      ringEl.dataset['visible'] = "true";
      ringEl.dataset['interactive'] = interactive;
      ringEl.dataset['inverted'] = inverted;
      document.documentElement.classList.add("custom-pointer-active");
    };

    const press = () => {
      dotEl.dataset['pressed'] = "true";
      ringEl.dataset['pressed'] = "true";
    };
    const release = () => {
      dotEl.dataset['pressed'] = "false";
      ringEl.dataset['pressed'] = "false";
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    window.addEventListener("blur", hide);
    document.addEventListener("pointerleave", hide);
    document.addEventListener("focusin", hide);
    media.addEventListener("change", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("blur", hide);
      document.removeEventListener("pointerleave", hide);
      document.removeEventListener("focusin", hide);
      media.removeEventListener("change", hide);
    };
  }, []);

  return (
    <>
      <div ref={ring} aria-hidden="true" className="custom-pointer-ring">
        <svg viewBox="0 0 44 44" width="44" height="44">
          <circle cx="22" cy="22" r="19" />
        </svg>
      </div>
      <div ref={dot} aria-hidden="true" className="custom-pointer-dot">
        <span />
      </div>
    </>
  );
}

export function ClickSoundToggle() {
  const [enabled, setEnabled] = useState(true);
  const enabledRef = useRef(true);
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    try {
      enabledRef.current = localStorage.getItem("click-sound") !== "off";
      setEnabled(enabledRef.current);
    } catch { /* Use the default when storage is unavailable. */ }

    const click = (event: MouseEvent) => {
      const target = event.target;
      if (!enabledRef.current || !(target instanceof Element)) return;
      const control = target.closest("a[href], button, [role='button']");
      if (!control || control.matches("[disabled], [aria-disabled='true'], [data-sound-toggle]")) return;
      try {
        const context = audio.current ?? new AudioContext();
        audio.current = context;
        // A quiet, original 35ms mechanical tick, created only after interaction.
        const play = () => {
          if (!enabledRef.current || context.state === "closed") return;
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          const now = context.currentTime;
          oscillator.type = "triangle";
          oscillator.frequency.setValueAtTime(950, now);
          oscillator.frequency.exponentialRampToValueAtTime(220, now + 0.03);
          gain.gain.setValueAtTime(0.045, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
          oscillator.connect(gain);
          gain.connect(context.destination);
          oscillator.start(now);
          oscillator.stop(now + 0.04);
          oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
        };
        if (context.state === "suspended") void context.resume().then(play).catch(() => {});
        else play();
      } catch { /* Sound is optional; navigation must always continue. */ }
    };
    document.addEventListener("click", click, true);
    return () => {
      document.removeEventListener("click", click, true);
      if (audio.current) void audio.current.close().catch(() => {});
      audio.current = null;
    };
  }, []);

  const toggle = () => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    try { localStorage.setItem("click-sound", next ? "on" : "off"); } catch { /* Keep the setting for this visit. */ }
  };
  const label = enabled ? "Turn off click sound" : "Turn on click sound";
  return (
    <Button variant="ghost" size="icon" onClick={toggle} data-sound-toggle aria-label={label} aria-pressed={enabled} title={label}
      className="size-11 shrink-0 rounded-full text-nav-foreground transition-colors hover:bg-ring/14 hover:text-nav-foreground">
      {enabled ? <Volume2 /> : <VolumeX />}
    </Button>
  );
}