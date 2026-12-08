import 'fake-indexeddb/auto'
import { expect, it } from 'vitest'
import { AthleticDatabase, verifyLocalStorage } from '../src/data/db/database'
import { installCatalogue, validateCatalogue } from '../src/data/catalogue'
import { BUILTIN_EXERCISES } from '../src/domain/strength/catalog'
import { CORE_EXERCISES } from '../src/domain/strength/catalogue/coreExpansion'
import { createBackup, restoreBackup } from '../src/data/backup/backup'
import { createCustomExercise, filterExercises } from '../src/data/repositories/exercises'
import { setFavourite } from '../src/data/repositories/preferences'
import { addWorkoutExercise, loadWorkout, startWorkout } from '../src/data/repositories/workouts'

it('adds 24 distinct searchable core exercises using valid tracking and taxonomy', () => {
  expect(CORE_EXERCISES).toHaveLength(24)
  expect(() => validateCatalogue(BUILTIN_EXERCISES)).not.toThrow()
  for (const row of CORE_EXERCISES) {
    expect(row.id).toMatch(/^ba51c800-0000-4000-8000-\d{12}$/)
    expect(row.metadata?.aliases.length).toBeGreaterThan(0)
    expect(row.instructions.length).toBeGreaterThan(60)
    expect(filterExercises(BUILTIN_EXERCISES, { muscle: 'core', query: row.name }).map(exercise => exercise.id)).toContain(row.id)
  }
  expect(CORE_EXERCISES.find(row => row.name === 'Weighted plank')?.tracking).toMatchObject({ load: 'added', measurement: 'duration' })
  expect(CORE_EXERCISES.find(row => row.name === 'Bicycle crunch')?.metadata?.repetitionConvention).toBe('per-side')
})

it('upgrades the old catalogue repeatably while preserving custom exercises, preferences, history and backups', async () => {
  const db = new AthleticDatabase(crypto.randomUUID())
  const restored = new AthleticDatabase(crypto.randomUUID())
  try {
    await verifyLocalStorage(db)
    const prior = BUILTIN_EXERCISES.filter(row => !CORE_EXERCISES.some(added => added.id === row.id))
    await installCatalogue(prior, db)
    const custom = await createCustomExercise({ ...prior[0], name: 'My core exercise' }, db)
    await setFavourite(prior[0].id, true, db)
    const sessionId = await startWorkout(db)
    await addWorkoutExercise(sessionId, prior[0].id, db)
    const baseline = await createBackup(db)
    expect(await installCatalogue(undefined, db)).toEqual({ added: 24, updated: 0, preserved: [] })
    expect(await installCatalogue(undefined, db)).toEqual({ added: 0, updated: 0, preserved: [] })
    expect(await db.exercises.get(custom.id)).toEqual(custom)
    expect(await db.exercisePreferences.toArray()).toEqual(baseline.data.exercisePreferences)
    const workout = await loadWorkout(sessionId, db)
    expect(workout.sessionExercises).toEqual(baseline.data.sessionExercises)
    expect(workout.strengthSets).toEqual(baseline.data.strengthSets)
    const backup = await createBackup(db)
    await restoreBackup(backup, restored)
    expect((await createBackup(restored)).data).toEqual(backup.data)
  } finally {
    await db.delete()
    await restored.delete()
  }
})
