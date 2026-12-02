import { describe, it, expect } from 'vitest'
import { formatMoney, formatProfit, formatRunTime, UNKNOWN } from '../../lib/filmFacts'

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
