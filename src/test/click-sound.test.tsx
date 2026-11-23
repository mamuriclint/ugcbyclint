import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ClickSoundToggle } from "@/components/portfolio/InteractionEffects";

afterEach(() => {
  cleanup();
  localStorage.removeItem("click-sound");
});

describe("Click sound preference", () => {
  it("persists turning sound off and restores it on the next visit", () => {
    const firstVisit = render(<ClickSoundToggle />);
    fireEvent.click(screen.getByRole("button", { name: "Turn off click sound" }));
    expect(localStorage.getItem("click-sound")).toBe("off");
    firstVisit.unmount();
    render(<ClickSoundToggle />);
    expect(screen.getByRole("button", { name: "Turn on click sound" }).getAttribute("aria-pressed")).toBe("false");
  });

  it("allows a previously muted visitor to re-enable sound", () => {
    localStorage.setItem("click-sound", "off");
    render(<ClickSoundToggle />);
    fireEvent.click(screen.getByRole("button", { name: "Turn on click sound" }));
    expect(localStorage.getItem("click-sound")).toBe("on");
    expect(screen.getByRole("button", { name: "Turn off click sound" }).getAttribute("aria-pressed")).toBe("true");
  });
});