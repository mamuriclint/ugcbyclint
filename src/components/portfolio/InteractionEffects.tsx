import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CustomPointer() {
  const pointer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const element = pointer.current;
    if (!element) return;
    const hide = () => {
      element.dataset['visible'] = "false";
      document.documentElement.classList.remove("custom-pointer-active");
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") return hide();
      const target = event.target;
      if (!(target instanceof Element) || target.closest("input, textarea, select, video, iframe, [contenteditable]")) return hide();
      element.style.setProperty("--pointer-x", `${event.clientX}px`);
      element.style.setProperty("--pointer-y", `${event.clientY}px`);
      element.dataset['visible'] = "true";
      element.dataset['interactive'] = String(Boolean(target.closest("a, button, [role='button']")));
      element.dataset['inverted'] = String(Boolean(target.closest(".section-accent")));
      document.documentElement.classList.add("custom-pointer-active");
    };
    const press = () => { element.dataset['pressed'] = "true"; };
    const release = () => { element.dataset['pressed'] = "false"; };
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

  return <div ref={pointer} aria-hidden="true" className="custom-pointer"><span /></div>;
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
      className="rounded-full text-nav-foreground opacity-70 transition-opacity hover:bg-nav-foreground/15 hover:text-nav-foreground hover:opacity-100">
      {enabled ? <Volume2 /> : <VolumeX />}
    </Button>
  );
}