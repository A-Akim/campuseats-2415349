import { describe, it, expect } from 'vitest'
import { addToRecent } from '../features.js'

const a = { id: 'a', name: 'A', price: 1 }
const b = { id: 'b', name: 'B', price: 2 }

describe('addToRecent', () => {
  it('moves a repeated item to the top instead of adding it twice', () => {
    let list = addToRecent([], a, 'v1', 'Vendor')
    list = addToRecent(list, b, 'v1', 'Vendor')
    list = addToRecent(list, a, 'v1', 'Vendor')
    expect(list.map((i) => i.id)).toEqual(['a', 'b'])
  })

  it('puts the newest item first', () => {
    let list = addToRecent([], a, 'v1', 'Vendor')
    list = addToRecent(list, b, 'v1', 'Vendor')
    expect(list.map((i) => i.id)).toEqual(['b', 'a'])
  })

  it('keeps at most 5 items', () => {
    let list = []
    for (let n = 1; n <= 6; n++) {
      list = addToRecent(list, { id: String(n), name: 'X', price: 1 }, 'v1', 'Vendor')
    }
    expect(list).toHaveLength(5)
    expect(list[0].id).toBe('6')
    expect(list.map((i) => i.id)).not.toContain('1')
  })
})