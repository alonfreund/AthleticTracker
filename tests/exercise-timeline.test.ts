import { expect, it } from 'vitest'
import { bestSoFarTimeline, frequencyTimeline, timelineRange } from '../src/domain/strength/exerciseTimeline'

it('holds records across lower results and ties while preserving actual workout values', () => {
  const points = [100, 90, 100, 105, 80].map((value, index) => ({ value, index }))
  const result = bestSoFarTimeline(points, 'load')
  expect(result.map(point => point.value)).toEqual([100, 100, 100, 105, 105])
  expect(result.map(point => point.actualValue)).toEqual([100, 90, 100, 105, 80])
  expect(result[1].best.index).toBe(0)
  expect(result.slice(3).map(point => point.value)).toEqual([105, 105])
  expect(points.map(point => point.value)).toEqual([100, 90, 100, 105, 80])
  expect(bestSoFarTimeline([{ value: 30 }, { value: 40 }, { value: 20 }], 'assistance').map(point => point.value)).toEqual([30, 30, 20])
  expect(bestSoFarTimeline([], 'reps')).toEqual([])
})

it('clamps rolling calendar ranges and includes days through today', () => {
  const now = new Date(2026, 2, 31, 12)
  expect(timelineRange('1', now)).toEqual({ from: new Date(2026, 1, 28), before: new Date(2026, 3, 1) })
  expect(timelineRange('3', now).from).toEqual(new Date(2025, 11, 31))
  expect(timelineRange('all', now).from).toBeUndefined()
})

it('keeps empty weeks and months and ignores sessions outside the selected range', () => {
  const now = new Date(2026, 5, 20, 12)
  const session = (id: string, day: number, month = 5) => ({ id, title: id, startedAt: new Date(2026, month, day, 12).toISOString(), sets: [] })
  const sessions = [session('outside', 19, 4), session('first', 1), session('second', 1), session('third', 15), session('future', 22)]
  expect(frequencyTimeline(sessions, '1', now).map(row => row.sessions.length)).toEqual([0, 0, 2, 0, 1])
  expect(frequencyTimeline([session('first', 1, 3), session('last', 1)], 'all', now).map(row => row.sessions.length)).toEqual([1, 0, 1])
})
