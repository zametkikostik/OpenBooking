import { describe, it, expect } from 'vitest'
import { calculateNights, formatCurrency } from '@/lib/utils'

describe('Utils', () => {
  it('calculates nights correctly', () => {
    expect(calculateNights('2026-03-01', '2026-03-05')).toBe(4)
    expect(calculateNights('2026-03-01', '2026-03-02')).toBe(1)
  })

  it('formats currency correctly', () => {
    expect(formatCurrency(100, 'USD')).toContain('$100')
    expect(formatCurrency(100, 'EUR', 'de-DE')).toContain('100')
  })
})
