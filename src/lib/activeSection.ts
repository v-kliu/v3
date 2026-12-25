// A section becomes active once its top passes this many pixels below the top of the window.
export const ACTIVE_LINE_PX = 100

export interface SectionPosition<Id extends string> {
  id: Id
  top: number // relative to the top of the window
}

/** Picks the sidebar section to highlight. `positions` must be in page order. */
export function pickActiveSection<Id extends string>(
  positions: SectionPosition<Id>[],
  atPageBottom: boolean,
): Id | undefined {
  // The last section can be too close to the end of the page to ever reach the line.
  if (atPageBottom) return positions[positions.length - 1]?.id
  const passed = positions.filter((p) => p.top <= ACTIVE_LINE_PX)
  return (passed[passed.length - 1] ?? positions[0])?.id
}
