import { useEffect, useState } from 'react'
import { liveQuery } from 'dexie'
import { Button } from '../../components/ui/Button'
import { readWeeklyReport } from '../../data/repositories/analytics'
import { trainingWeek, shiftTrainingWeek, type WeeklyReport } from '../../domain/strength/weeklyReport'
import { MUSCLE_REGIONS } from '../../domain/strength/muscleDistribution'
import { exerciseDisplayName } from '../../domain/strength/exerciseDisplayName'
import type { WeightUnit } from '../../domain/strength/models'
import { metricLabel, metricValueText } from './metricText'

const dateFormat = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
const dayFormat = new Intl.DateTimeFormat(undefined, { weekday: 'short' })

function WeeklyDetails({ report, onOpenWorkout }: { report: WeeklyReport; onOpenWorkout: (id: string) => void }) {
  const [unit, setUnit] = useState<WeightUnit>('kg')
  const [limit, setLimit] = useState(8)
  const max = Math.max(1, ...report.days.map(day => day.sets))
  const minutes = Math.floor(report.durationMs / 60000)
  const muscles = Object.entries(MUSCLE_REGIONS).map(([region, name]) => ({
    region, name,
    primary: report.muscles.primary.find(row => row.region === region)?.count ?? 0,
    secondary: report.muscles.secondary.find(row => row.region === region)?.count ?? 0,
  })).filter(row => row.primary || row.secondary).sort((a, b) => b.primary - a.primary || b.secondary - a.secondary || a.name.localeCompare(b.name))
  return <>
    <section className="surface-card analytics-card" aria-labelledby="weekly-totals">
      <h2 id="weekly-totals">Training totals</h2>
      <dl className="monthly-totals">
        <div><dt>Finished workouts</dt><dd>{report.workoutCount}</dd></div>
        <div><dt>Training days</dt><dd>{report.trainingDays}</dd></div>
        <div><dt>Session time</dt><dd>{minutes >= 60 ? Math.floor(minutes / 60) + ' h ' + minutes % 60 + ' min' : minutes + ' min'}</dd></div>
        <div><dt>Working sets</dt><dd>{report.muscles.workingSets}</dd></div>
      </dl>
      <p className="note">Strength workouts. Session time includes rest. Working sets exclude warm-ups and incomplete sets.</p>
      {!report.workoutCount && <p>No finished workouts this week.</p>}
      <figure className="analytics-chart">
        <figcaption>Working sets by day</figcaption>
        <ol className="monthly-week-chart">{report.days.map(day => <li key={day.date}>
          <span>{dayFormat.format(new Date(day.date))}</span>
          <span className="analytics-bar" aria-hidden="true"><span style={{ width: day.sets / max * 100 + '%' }} /></span>
          <strong>{day.sets} sets</strong>
        </li>)}</ol>
      </figure>
    </section>
    <section className="surface-card analytics-card" aria-labelledby="weekly-muscles">
      <h2 id="weekly-muscles">Muscles trained</h2>
      <p className="note">Primary and secondary set credits are separate. A set can credit several muscles.</p>
      {muscles.length ? <ol className="monthly-ranking">{muscles.map(row => <li key={row.region}>
        <strong>{row.name}</strong>
        <span>{row.primary} primary sets · {row.secondary} secondary sets</span>
      </li>)}</ol> : <p>No muscle credits this week.</p>}
    </section>
    <section className="surface-card analytics-card" aria-labelledby="weekly-records">
      <h2 id="weekly-records">Personal records</h2>
      <p className="note">Results that beat your earlier history. First results establish a baseline.</p>
      {report.records.length > 0 ? <>
        <label>Weight unit<select value={unit} onChange={event => setUnit(event.target.value as WeightUnit)}><option value="kg">kg</option><option value="lb">lb</option></select></label>
        <ul className="exercise-list">{report.records.slice(0, limit).map(({ exercise, metric, point }) => <li key={exercise.key + metric + point.session.id}>
          <button className="exercise-row" onClick={() => onOpenWorkout(point.session.id)}>
            <strong>{exerciseDisplayName(exercise.snapshot)}</strong>
            <span>{metricLabel(metric, exercise.snapshot)} · {metricValueText(point.value, metric, unit, exercise.snapshot)}</span>
            <span>{point.session.title} · {dateFormat.format(new Date(point.session.startedAt))}</span>
          </button>
        </li>)}</ul>
        {limit < report.records.length && <Button variant="secondary" onClick={() => setLimit(limit + 8)}>Show more records</Button>}
      </> : <p>No new personal records this week.</p>}
    </section>
    <section className="surface-card analytics-card" aria-labelledby="weekly-workouts">
      <h2 id="weekly-workouts">Workouts this week</h2>
      <ul className="exercise-list">{report.sessions.map(session => <li key={session.id}>
        <button className="exercise-row" onClick={() => onOpenWorkout(session.id)}>
          <strong>{session.title}</strong><span>{dateFormat.format(new Date(session.startedAt))} · {session.cards.reduce((sum, card) => sum + card.sets.length, 0)} working sets</span>
        </button>
      </li>)}</ul>
    </section>
  </>
}

export function WeeklyReportPanel({ onOpenWorkout }: { onOpenWorkout: (id: string) => void }) {
  const [week, setWeek] = useState(() => trainingWeek())
  const [result, setResult] = useState<{ key: number; report?: WeeklyReport }>()
  const current = trainingWeek()
  const isCurrent = week.getTime() === current.getTime()
  useEffect(() => {
    const subscription = liveQuery(() => readWeeklyReport(week)).subscribe({
      next: report => setResult({ key: week.getTime(), report }),
      error: () => setResult({ key: week.getTime() }),
    })
    return () => subscription.unsubscribe()
  }, [week])
  const visible = result?.key === week.getTime() ? result : undefined
  const sunday = new Date(week.getFullYear(), week.getMonth(), week.getDate() + 6)
  return <>
    <section className="surface-card analytics-card" aria-labelledby="weekly-heading">
      <h2 id="weekly-heading">Weekly report</h2>
      <div className="monthly-picker">
        <Button variant="secondary" aria-label="Previous week" onClick={() => setWeek(shiftTrainingWeek(week, -1))}>‹</Button>
        <div aria-live="polite"><strong>{dateFormat.format(week)} – {dateFormat.format(sunday)}</strong>{isCurrent && <span className="note">Week to date</span>}</div>
        <Button variant="secondary" aria-label="Next week" disabled={isCurrent} onClick={() => setWeek(shiftTrainingWeek(week, 1))}>›</Button>
      </div>
      {!visible && <p role="status">Opening weekly report…</p>}
      {visible && !visible.report && <p role="alert">Could not read this weekly report. Reopen Analytics to retry.</p>}
    </section>
    {visible?.report && <WeeklyDetails key={week.getTime()} report={visible.report} onOpenWorkout={onOpenWorkout} />}
  </>
}
