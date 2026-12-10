import { countSessionMuscles, type FinishedSession } from './analyticsHistory'
import { trainingRecords } from './monthlyReport'
import { workoutElapsedMs } from './workoutTiming'

export function trainingWeek(date = new Date()) {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7)
  return monday
}

export function shiftTrainingWeek(week: Date, offset: number) {
  return new Date(week.getFullYear(), week.getMonth(), week.getDate() + offset * 7)
}

export function weekBounds(week: Date) {
  return { from: trainingWeek(week).toISOString(), before: shiftTrainingWeek(trainingWeek(week), 1).toISOString() }
}

export function buildWeeklyReport(week: Date, history: FinishedSession[]) {
  const range = weekBounds(week)
  const sessions = history.filter(row => row.startedAt >= range.from && row.startedAt < range.before)
  const monday = trainingWeek(week)
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + index)
    const before = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + index + 1)
    const workouts = sessions.filter(row => row.startedAt >= date.toISOString() && row.startedAt < before.toISOString())
    return { date: date.toISOString(), workouts: workouts.length, sets: workouts.reduce((sum, row) => sum + row.cards.reduce((total, card) => total + card.sets.length, 0), 0) }
  })
  return {
    sessions: [...sessions].sort((a, b) => b.startedAt.localeCompare(a.startedAt)),
    workoutCount: sessions.length,
    trainingDays: days.filter(day => day.workouts > 0).length,
    durationMs: sessions.reduce((sum, row) => sum + (row.endedAt ? workoutElapsedMs(row) : 0), 0),
    muscles: countSessionMuscles(sessions),
    records: trainingRecords(range, history),
    days,
  }
}
export type WeeklyReport = ReturnType<typeof buildWeeklyReport>
