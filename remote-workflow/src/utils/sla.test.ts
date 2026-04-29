import { describe, it, expect } from 'vitest'

function calcRemaining(deadline: number) {
  return deadline - Date.now()
}

describe('SLA', () => {
  it('calcula tempo restante', () => {
    const future = Date.now() + 1000
    expect(calcRemaining(future)).toBeGreaterThan(0)
  })
})