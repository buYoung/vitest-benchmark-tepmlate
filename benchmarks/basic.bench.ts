import { describe, bench } from 'vitest'

describe('Array operations', () => {
  const data = Array.from({ length: 1000 }, (_, i) => i)

  bench('Array.find', () => {
    data.find((item) => item === 999)
  })

  bench('Array.filter', () => {
    data.filter((item) => item === 999)
  })

  bench('for loop', () => {
    for (let i = 0; i < data.length; i++) {
      if (data[i] === 999) break
    }
  })
})
