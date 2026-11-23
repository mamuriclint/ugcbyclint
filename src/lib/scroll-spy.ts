type SectionPosition = { id: string; top: number };

// The section crossing the upper third of the viewport owns the navigation.
export function activeSectionAt(
  sections: SectionPosition[],
  viewportHeight: number,
  atPageEnd = false,
): string {
  const first = sections[0];
  if (!first) return "intro";
  if (atPageEnd) return sections.at(-1)?.id ?? first.id;
  const marker = viewportHeight / 3;
  let active = first.id;
  for (const section of sections) {
    if (section.top > marker) break;
    active = section.id;
  }
  return active;
}