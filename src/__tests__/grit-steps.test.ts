import { describe, it, expect } from 'vitest'
import { computeSteps, linkedAscendTrack, type Habit } from '@/components/grit/store'

function habit(name: string, startDate = '2026-12-01'): Habit {
  return { id: 'test', name, color: '#fff', startDate, endDate: null, position: 0 }
}

describe('computeSteps', () => {
  describe('skincare', () => {
    it('returns "not started yet" before the start date', () => {
      const sections = computeSteps(habit('skincare', '2026-12-01'), '2026-11-30')!
      expect(sections).toHaveLength(1)
      expect(sections[0].label).toBe('not started yet')
    })

    it('returns full AM + PM routine on start date', () => {
      // 2026-12-01 is a Tuesday — no adapalene
      const sections = computeSteps(habit('skincare', '2026-12-01'), '2026-12-01')!
      expect(sections).toHaveLength(2)
      expect(sections[0].label).toBe('morning')
      expect(sections[0].steps).toHaveLength(4) // rinse, toner, serum, SPF
      expect(sections[1].label).toBe('tonight')
      expect(sections[1].steps).toHaveLength(4) // cleanser, toner, Jumiso, Dynasty
    })

    it('shows adapalene sequence on Monday', () => {
      // 2026-12-07 is a Monday
      const sections = computeSteps(habit('skincare', '2026-12-01'), '2026-12-07')!
      const tonight = sections.find(s => s.label.includes('tonight'))!
      expect(tonight.label).toContain('adapalene')
      expect(tonight.steps.some(s => s.text.includes('adapalene'))).toBe(true)
      expect(tonight.steps).toHaveLength(6) // cleanser, toner, Jumiso, Dynasty thin, adapalene, Dynasty seal
    })

    it('shows adapalene on Wednesday and Friday, not Tuesday or Thursday', () => {
      const days: [string, boolean][] = [
        ['2026-12-07', true],  // Mon
        ['2026-12-08', false], // Tue
        ['2026-12-09', true],  // Wed
        ['2026-12-10', false], // Thu
        ['2026-12-11', true],  // Fri
        ['2026-12-12', false], // Sat
        ['2026-12-13', false], // Sun
      ]
      for (const [day, expected] of days) {
        const sections = computeSteps(habit('skincare', '2026-12-01'), day)!
        const tonight = sections.find(s => s.label.includes('tonight'))!
        expect(tonight.label.includes('adapalene')).toBe(expected)
      }
    })

    it('has no "up next" or week references', () => {
      const sections = computeSteps(habit('skincare', '2026-12-01'), '2026-12-01')!
      const labels = sections.map(s => s.label)
      expect(labels).not.toContain('up next')
      const allText = sections.flatMap(s => s.steps.map(st => st.text)).join(' ')
      expect(allText).not.toMatch(/week \d/)
    })
  })

  describe('vitamins', () => {
    it('always includes D3+K2 and Omega-3 in morning', () => {
      const sections = computeSteps(habit('vitamins'), '2026-12-02')! // Tuesday
      const morning = sections.find(s => s.label === 'morning')!
      expect(morning.steps.some(s => s.text.includes('D3'))).toBe(true)
      expect(morning.steps.some(s => s.text.includes('Omega'))).toBe(true)
    })

    it('includes zinc on Mon/Wed/Fri only', () => {
      const withZinc = ['2026-12-07', '2026-12-09', '2026-12-11'] // Mon Wed Fri
      const noZinc  = ['2026-12-08', '2026-12-10', '2026-12-12', '2026-12-13'] // Tue Thu Sat Sun
      for (const day of withZinc) {
        const sections = computeSteps(habit('vitamins'), day)!
        const tonight = sections.find(s => s.label.includes('tonight'))!
        expect(tonight.steps.some(s => s.text.includes('zinc'))).toBe(true)
      }
      for (const day of noZinc) {
        const sections = computeSteps(habit('vitamins'), day)!
        const tonight = sections.find(s => s.label.includes('tonight'))!
        expect(tonight.steps.some(s => s.text.includes('zinc'))).toBe(false)
      }
    })

    it('always includes magnesium glycinate at night', () => {
      const sections = computeSteps(habit('vitamins'), '2026-12-08')!
      const tonight = sections.find(s => s.label.includes('tonight'))!
      expect(tonight.steps.some(s => s.text.includes('magnesium'))).toBe(true)
    })

    it('matches on "vitamin" singular too', () => {
      expect(computeSteps(habit('vitamin'), '2026-12-01')).not.toBeNull()
    })
  })

  it('returns null for unrecognized habit names', () => {
    expect(computeSteps(habit('gym'), '2026-12-01')).toBeNull()
    expect(computeSteps(habit('reading'), '2026-12-01')).toBeNull()
  })
})

describe('linkedAscendTrack', () => {
  it('returns track name for linked habits', () => {
    expect(linkedAscendTrack('skincare')).toBe('skincare')
    expect(linkedAscendTrack('vitamins')).toBe('vitamins')
    expect(linkedAscendTrack('diet')).toBe('diet')
    expect(linkedAscendTrack('gym')).toBe('gym')
  })

  it('is case-insensitive', () => {
    expect(linkedAscendTrack('Skincare')).toBe('skincare')
    expect(linkedAscendTrack('VITAMINS')).toBe('vitamins')
  })

  it('returns null for unlinked habits', () => {
    expect(linkedAscendTrack('reading')).toBeNull()
    expect(linkedAscendTrack('no alcohol')).toBeNull()
  })
})
