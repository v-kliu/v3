import { describe, expect, it } from 'vitest'
import { pickActiveSection } from '@/lib/activeSection'

const at = (about: number, experience: number, education: number, contact: number) => [
  { id: 'about', top: about },
  { id: 'experience', top: experience },
  { id: 'education', top: education },
  { id: 'contact', top: contact },
]

describe('pickActiveSection', () => {
  it('starts on the first section', () => {
    expect(pickActiveSection(at(300, 500, 1400, 1635), false)).toBe('about')
  })

  it('keeps a short section active when the next one is already visible', () => {
    // Education is 235px tall, so Contact sits high in the window right behind it.
    expect(pickActiveSection(at(-1100, -900, 32, 267), false)).toBe('education')
    expect(pickActiveSection(at(32, 230, 1130, 1365), false)).toBe('about')
  })

  it('picks the last section at the bottom of the page', () => {
    expect(pickActiveSection(at(-1100, -900, 41, 276), true)).toBe('contact')
  })

  it('returns undefined with no sections', () => {
    expect(pickActiveSection([], false)).toBeUndefined()
    expect(pickActiveSection([], true)).toBeUndefined()
  })
})
