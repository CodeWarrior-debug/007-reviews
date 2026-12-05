import { describe, it, expect } from 'vitest'
import { formatMoney, formatProfit, formatRunTime, hasAudienceScore, isReleased, UNKNOWN } from '../../lib/filmFacts'

// TMDB reports a figure it does not know yet (an unreleased film, a missing budget) as 0.
describe('filmFacts', () => {
  describe('formatRunTime', () => {
    it('should show hours to one decimal', () => {
      expect(formatRunTime(143)).toBe('2.4 HR')
    })

    it('should show the unknown mark when TMDB has no runtime', () => {
      expect(formatRunTime(0)).toBe(UNKNOWN)
    })
  })

  describe('formatMoney', () => {
    it('should show whole dollars with separators', () => {
      expect(formatMoney(1108561013)).toBe('$1,108,561,013')
    })

    it('should show the unknown mark when TMDB has no figure', () => {
      expect(formatMoney(0)).toBe(UNKNOWN)
    })
  })

  describe('hasAudienceScore', () => {
    it('should be true once the audience has voted', () => {
      expect(hasAudienceScore(7.3)).toBe(true)
    })

    it('should be false when TMDB reports 0 because nobody has voted', () => {
      expect(hasAudienceScore(0)).toBe(false)
    })
  })

  describe('isReleased', () => {
    it('should treat the TMDB status Released as released', () => {
      expect(isReleased({ status: 'Released', release_date: '2012-10-26' })).toBe(true)
    })

    it.each(['Rumored', 'Planned', 'In Production', 'Post Production', 'Canceled'])(
      'should treat the TMDB status %s as not released',
      (status) => {
        expect(isReleased({ status, release_date: '' })).toBe(false)
      }
    )

    it('should let the status win over a release date that is already set', () => {
      expect(isReleased({ status: 'Post Production', release_date: '2099-01-01' })).toBe(false)
    })

    it('should fall back to the release date when there is no status', () => {
      expect(isReleased({ release_date: '2012-10-26' })).toBe(true)
      expect(isReleased({ release_date: '' })).toBe(false)
    })
  })

  describe('formatProfit', () => {
    it('should subtract the budget from the revenue', () => {
      expect(formatProfit(59000000, 1000000)).toBe('$58,000,000')
    })

    it('should put the minus sign before the dollar sign for a loss', () => {
      expect(formatProfit(1000000, 5000000)).toBe('-$4,000,000')
    })

    it('should show the unknown mark when the revenue is unknown', () => {
      expect(formatProfit(0, 5000000)).toBe(UNKNOWN)
    })

    it('should show the unknown mark when the budget is unknown', () => {
      expect(formatProfit(5000000, 0)).toBe(UNKNOWN)
    })
  })
})
