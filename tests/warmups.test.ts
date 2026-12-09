import 'fake-indexeddb/auto'
import { expect, it } from 'vitest'
import { calculateWarmups } from '../src/domain/strength/warmups'
import { AthleticDatabase, verifyLocalStorage } from '../src/data/db/database'
import { installCatalogue } from '../src/data/catalogue'
import { STARTER_EXERCISES } from '../src/domain/strength/catalog'
import { addWarmupSets, addWorkoutExercise, loadWorkout, startWorkout, saveInlineSet } from '../src/data/repositories/workouts'
import { inputFromSet } from '../src/domain/strength/logging'
import { createBackup, restoreBackup } from '../src/data/backup/backup'

it('rounds warm-ups to available loads without duplicate loads or exceeding working weight', () => {
  expect(calculateWarmups(100, 2.5, 20)).toEqual([
    { weight: 40, reps: 8 }, { weight: 60, reps: 5 }, { weight: 80, reps: 3 },
  ])
  expect(calculateWarmups(22.5, 2.5, 20)).toEqual([{ weight: 20, reps: 8 }])
  expect(calculateWarmups(20, 2.5, 20)).toEqual([])
  expect(calculateWarmups(100, 0, 0)).toEqual([])
  expect(calculateWarmups(NaN, 2.5, 0)).toEqual([])
})

it('saves unchecked warm-ups before working sets and preserves existing data through offline reopen and backup restore', async () => {
  const db = new AthleticDatabase(crypto.randomUUID())
  const restored = new AthleticDatabase(crypto.randomUUID())
  let reopened: AthleticDatabase | undefined
  try {
    await verifyLocalStorage(db)
    await installCatalogue(undefined, db)
    const id = await startWorkout(db)
    const exerciseId = await addWorkoutExercise(id, STARTER_EXERCISES[0].id, db)
    const working = (await loadWorkout(id, db)).strengthSets[0]
    const input = inputFromSet(working)
    input.weightUnit = 'lb'; input.values.weight = '100'; input.values.reps = '8'
    await saveInlineSet(id, working.id, input, true, db)
    const before = await loadWorkout(id, db)
    await addWarmupSets(id, exerciseId, calculateWarmups(100, 5, 45), 'lb', db)
    db.close()
    reopened = new AthleticDatabase(db.name)
    const workout = await loadWorkout(id, reopened)
    const sets = workout.strengthSets.sort((a, b) => a.position - b.position)
    expect(sets.slice(0, 3).map(row => [row.setType, row.completed, row.reps, row.load])).toEqual([
      ['warm-up', false, 8, { mode: 'external', weight: { value: 45, unit: 'lb' } }],
      ['warm-up', false, 5, { mode: 'external', weight: { value: 60, unit: 'lb' } }],
      ['warm-up', false, 3, { mode: 'external', weight: { value: 80, unit: 'lb' } }],
    ])
    expect(sets[3]).toEqual({ ...before.strengthSets[0], position: 3, updatedAt: sets[3].updatedAt })
    expect(workout.restTimers).toEqual(before.restTimers)
    await expect(addWarmupSets(id, exerciseId, [{ weight: -1, reps: 8 }], 'lb', reopened)).rejects.toThrow()
    expect((await loadWorkout(id, reopened)).strengthSets).toHaveLength(4)
    const backup = await createBackup(reopened)
    await restoreBackup(backup, restored)
    expect((await createBackup(restored)).data).toEqual(backup.data)
  } finally {
    reopened?.close()
    await db.delete()
    await restored.delete()
  }
})
