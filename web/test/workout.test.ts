import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { WORKOUT, workoutOnly } from '../src/workout'

const catalog: { id: string }[] = JSON.parse(readFileSync(new URL('../../data/catalog.json', import.meta.url), 'utf8'))

it('shows the workout exercises, in order, starting with the pull-up', () => {
  expect(WORKOUT).toHaveLength(16)
  expect(new Set(WORKOUT).size).toBe(WORKOUT.length)
  for (const id of WORKOUT) expect(catalog.some((e) => e.id === id), id).toBe(true)
  const shown = workoutOnly(catalog)
  expect(shown.map((e) => e.id)).toEqual([...WORKOUT])
  expect(shown[0].id).toBe('pull-ups')
})

it('keeps the workout order even when the catalog is shuffled', () => {
  const shuffled = [...catalog].reverse()
  expect(workoutOnly(shuffled).map((e) => e.id)).toEqual([...WORKOUT])
})
