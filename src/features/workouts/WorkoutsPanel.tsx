import { exerciseDisplayName } from '../../domain/strength/exerciseDisplayName'
import { duplicateRoutineDraft, routineDraftFromWorkout } from '../../domain/strength/routines'
import { db } from '../../data/db/database'
import { WorkoutRecap } from './WorkoutRecap'
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { updateSafety } from '../../app/updateSafety'
import { initializeExerciseLibrary, listExercises } from '../../data/repositories/exercises'
import { deleteCancelledWorkout, deleteFinishedWorkout, editFinishedWorkout, startWorkout, startRoutine, listWorkouts, loadWorkout, type Workout } from '../../data/repositories/workouts'
import { supportsCalisthenics, type Exercise, type MovementDiscipline, type Session } from '../../domain/strength/models'
import { deleteRoutine, listRoutines, saveRoutine, setRoutinePinned } from '../../data/repositories/routines'
import { RoutineEditor, type SavedRoutine } from './RoutineEditor'
import { Button } from '../../components/ui/Button'
import { Icon } from '../../components/ui/Icon'
import { ActiveWorkout } from './ActiveWorkout'
import { durationText, WorkoutHistory } from './WorkoutHistory'
import { FinishedWorkoutEditor } from './FinishedWorkoutEditor'

export function WorkoutsPanel({ mode = 'train', discipline = 'strength', initialSessionId, onNavigateHistory, onExerciseAnalytics, onNavigateLibrary, onLeaveHistory, onLeaveResume, onReturnToAnalytics }: { mode?: 'train' | 'history'; discipline?: MovementDiscipline; initialSessionId?: string; onNavigateHistory?: (id?: string) => void; onExerciseAnalytics?: (exercise: Exercise) => void
  onNavigateLibrary?: () => void; onLeaveHistory?: () => void; onLeaveResume?: () => void; onReturnToAnalytics?: () => void
}) {
  const calisthenics = discipline === 'calisthenics'
  const disciplineName = calisthenics ? 'Calisthenics' : 'Strength'
  const [sessions, setSessions] = useState<Session[]>([])
  const [library, setLibrary] = useState<Exercise[]>([])
  const [selected, setSelected] = useState<Workout>()
  const [showRecap, setShowRecap] = useState(false)
  const [routines, setRoutines] = useState<SavedRoutine[]>([])
  const [editing, setEditing] = useState<SavedRoutine | ReturnType<typeof routineDraftFromWorkout> | null>()
  const [chosenRoutine, setChosenRoutine] = useState<string>()
  const [deleting, setDeleting] = useState<string>()
  const [editingHistory, setEditingHistory] = useState(false)
  const [historyDirty, setHistoryDirty] = useState(false)
  const [historyMessage, setHistoryMessage] = useState('')
  const [routineDirty, setRoutineDirty] = useState(false)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const lock = useRef(false)
  const [error, setError] = useState('')
  const { applying } = useSyncExternalStore(updateSafety.subscribe, updateSafety.getSnapshot)
  useLayoutEffect(() => { if (!selected || selected.sessions[0].status !== 'active') updateSafety.setSafety({ dirty: routineDirty || historyDirty, busy, restoring: false, loading }) }, [selected, busy, loading, routineDirty, historyDirty])
  useEffect(() => {
    const guard = (event: BeforeUnloadEvent) => { if (routineDirty || historyDirty || (selected && selected.sessions[0].status !== 'active' && lock.current)) event.preventDefault() }
    window.addEventListener('beforeunload', guard)
    return () => window.removeEventListener('beforeunload', guard)
  }, [routineDirty, historyDirty, selected])
  async function refresh() { setSessions(await listWorkouts(db, discipline)) }
  useEffect(() => {
    let active = true
    void initializeExerciseLibrary().then(async () => {
      const calisthenics = discipline === 'calisthenics'
  const disciplineName = calisthenics ? 'Calisthenics' : 'Strength'
  const [sessions, library, savedRoutines] = await Promise.all([listWorkouts(db, discipline), listExercises(), mode === 'train' && !calisthenics ? listRoutines() : []])
      const requested = initialSessionId && sessions.some(row => row.id === initialSessionId) ? await loadWorkout(initialSessionId).catch(() => undefined) : undefined
      if (active && initialSessionId && !requested) setError('This workout could not be opened.')
      if (active) { setSessions(sessions); setLibrary(calisthenics ? library.filter(exercise => supportsCalisthenics(exercise.tracking)) : library); setRoutines(savedRoutines); setSelected(requested); setLoading(false) }
    }).catch(() => { if (active) { setError('Could not load workouts. Reopen the app to retry.'); setLoading(false) } })
    return () => { active = false }
  }, [initialSessionId, mode, discipline, calisthenics])
  async function perform(action: () => Promise<void>, fallback: string) {
    if (lock.current || updateSafety.getSnapshot().applying) return
    lock.current = true; setBusy(true); updateSafety.setBusy(true); setError('')
    try { await action(); return true }
    catch (error) { setError(error instanceof Error ? error.message : fallback) }
    finally { lock.current = false; updateSafety.setBusy(false); setBusy(false) }
  }
  function open(id?: string, routineId?: string) {
    return perform(async () => {
      const sessionId = id ?? (routineId ? await startRoutine(routineId) : await startWorkout(db, discipline))
      setHistoryMessage(''); setSelected(await loadWorkout(sessionId))
    }, 'Could not open workout.')
  }
  function closeEditor() {
    setEditing(undefined)
    setRoutineDirty(false)
    setError('')
  }
  if (editing !== undefined) return <>
    <RoutineEditor routine={editing} library={library} disabled={busy || applying} onDirty={() => setRoutineDirty(true)}
      onCancel={() => { if (!routineDirty || window.confirm('Discard your unsaved routine changes?')) closeEditor() }}
      onSave={(input, exercises) => void perform(async () => {
        const savedId = await saveRoutine(input, exercises)
        setChosenRoutine(savedId)
        closeEditor()
        if (selected) setHistoryMessage('Routine saved on this device.')
        setRoutines(await listRoutines())
      }, 'Could not save routine.')} />
    {busy && <p role="status">Saving routine…</p>}{error && <p role="alert" className="error">{error}</p>}
  </>
  function back() {
    if (mode === 'history' && initialSessionId && onNavigateHistory) { onNavigateHistory(); return }
    if (mode === 'train' && onLeaveResume) { onLeaveResume(); return }
    setShowRecap(false); setSelected(undefined); setHistoryMessage(''); setError(''); void refresh().catch(() => setError('Could not refresh workout list. Reopen to retry.')) }
  const active = sessions.find(session => session.status === 'active')
  function closeHistoryEditor() { setEditingHistory(false); setHistoryDirty(false); setError('') }
  if (selected) {
    const session = selected.sessions[0]
    if (session.status === 'active') return <ActiveWorkout key={session.id} initial={selected} library={library} onBack={back} onFinished={workout => {
      setSelected(workout)
      setShowRecap(true)
    }} />
    const saveAsRoutine = !calisthenics && session.status === 'finished' && selected.sessionExercises.length ? () => {
      setError('')
      setHistoryMessage('')
      setEditing(routineDraftFromWorkout(selected))
      setRoutineDirty(true)
    } : undefined
    if (showRecap) return <WorkoutRecap modal workout={selected} onSaveAsRoutine={saveAsRoutine} message={historyMessage} disabled={busy || applying} saveError={error}
      onDirty={dirty => { setHistoryDirty(dirty); updateSafety.setSafety({ ...updateSafety.getSnapshot(), dirty }) }} onSaveDuration={durationSeconds => perform(async () => {
        setSelected(await editFinishedWorkout(selected, { ...session, durationSeconds, sets: [], removedSetIds: [] }))
        setHistoryDirty(false)
      }, 'Could not save workout duration.')} onDone={back} onView={() => {
      if (onNavigateHistory) onNavigateHistory(session.id)
      else setShowRecap(false)
    }} />
    const disabled = busy || applying
    if (editingHistory) return <FinishedWorkoutEditor key={session.id} workout={selected} disabled={disabled} error={error}
      onDirty={setHistoryDirty} onCancel={closeHistoryEditor} onSave={edit => void perform(async () => {
        const updated = await editFinishedWorkout(selected, edit)
        setSelected(updated); closeHistoryEditor(); setHistoryMessage('Workout changes saved on this device.')
      }, 'Could not save workout changes.')} />
    return <WorkoutHistory workout={selected} onBack={onReturnToAnalytics ?? back} backLabel={onReturnToAnalytics ? 'Back to Analytics' : mode === 'history' ? 'Back to history' : `Back to ${disciplineName}`}
      disabled={disabled} onExerciseAnalytics={onExerciseAnalytics} message={historyMessage} error={error}
      onSaveAsRoutine={saveAsRoutine}
      onEdit={session.status === 'finished' ? () => { setError(''); setEditingHistory(true) } : undefined}
      onDelete={() => {
        if (!window.confirm(`Delete “${session.title}” from ${new Date(session.startedAt).toLocaleString()}? This permanently removes the workout and its sets from this device.`)) return
        void perform(async () => {
          await (session.status === 'cancelled' ? deleteCancelledWorkout(selected) : deleteFinishedWorkout(selected))
          setSessions(current => current.filter(row => row.id !== session.id))
          setSelected(undefined); setHistoryMessage('Workout deleted from this device.')
        }, 'Could not delete workout.').then(deleted => {
          if (deleted && mode === 'history' && initialSessionId) onNavigateHistory?.()
        })
      }} />
  }
  if (calisthenics && mode === 'train') return <section className="surface-card" aria-label="Saved calisthenics workout">
    {loading ? <p role="status">Opening saved workout…</p> : <>
      <p role={error ? 'alert' : 'status'}>{error || 'No saved workout to resume.'}</p>
      <Button variant="secondary" onClick={back}>Back to Calisthenics</Button>
    </>}
  </section>
  const history = sessions.filter(session => session.status !== 'active')
  const visibleHistory = mode === 'train' ? history.slice(0, 3) : history
  return <section className={mode === 'train' ? 'strength-home' : undefined} aria-label={mode === 'train' ? 'Strength' : 'Workout history'}>
    {historyMessage && <p role="status">{historyMessage}</p>}
    {mode === 'train' && <div className="training-hero">
      <span className="hero-symbol"><Icon name={calisthenics ? 'calisthenics' : 'train'} /></span>
      {loading ? <p role="status">Opening your workouts…</p> : active ? <>
        <p className="strength-status">Workout in progress</p><h2>{active.title}</h2><p>Started {new Date(active.startedAt).toLocaleString()}</p><Button disabled={busy || applying} onClick={() => void open(active.id)}>Resume workout <Icon name="arrow" /></Button>
      </> : <><h2>Ready to train?</h2><Button disabled={busy || applying} onClick={() => void open()}>Start workout <Icon name="arrow" /></Button></>}
    </div>}
    {mode === 'train' && <div className="strength-shortcuts" aria-label={`${disciplineName} shortcuts`}>
      <Button variant="secondary" disabled={busy || applying || loading} onClick={() => onNavigateHistory?.()}><Icon name="history" /> History</Button>
      {onNavigateLibrary && <Button variant="secondary" disabled={busy || applying || loading} onClick={onNavigateLibrary}><Icon name="library" /> Library</Button>}
    </div>}
    {mode === 'history' && onLeaveHistory && <Button className="section-back" variant="secondary" disabled={busy || applying || loading} onClick={onLeaveHistory}>Back to {disciplineName}</Button>}
    {mode === 'train' && !calisthenics && !loading && <section aria-labelledby="routines-heading">
      <div className="section-heading">
        <h2 id="routines-heading">Routines</h2>
      </div>
      {!routines.length && <p className="note">Save your exercises and sets to use them again.</p>}
      <ul className="routine-tiles" aria-label="Choose a routine">
        {routines.map(routine => <li key={routine.id}>
          <button className="routine-tile" type="button" disabled={busy || applying}
            aria-expanded={chosenRoutine === routine.id}
            aria-controls={chosenRoutine === routine.id ? 'routine-details-' + routine.id : undefined}
            aria-label={`Open routine: ${routine.title}${routine.pinned ? ', pinned' : ''}`}
            title={routine.title}
            onClick={() => { setChosenRoutine(chosenRoutine === routine.id ? undefined : routine.id); setDeleting(undefined) }}>
            <span>{routine.title}</span>
          </button>
        </li>)}
        <li><button className="routine-tile routine-tile--new" type="button" disabled={busy || applying}
          onClick={() => { setError(''); setEditing(null) }}>New routine</button></li>
      </ul>
      {routines.filter(routine => routine.id === chosenRoutine).map(routine => <section className="routine-card" key={routine.id}
        id={'routine-details-' + routine.id} aria-label={routine.title + ' details'}>
        <div className="routine-card-top">
          <h3>{routine.title}</h3>
          <details className="routine-options">
            <summary aria-label={`Options for routine: ${routine.title}`}>⋯</summary>
            <div className="routine-options-list" onClick={event => {
              if ((event.target as HTMLElement).closest('button')) event.currentTarget.closest('details')?.removeAttribute('open')
            }}>
          <Button variant="quiet" disabled={busy || applying} aria-label={`Edit routine: ${routine.title}`} onClick={() => { setError(''); setEditing(routine) }}>Edit</Button>
          <Button variant="quiet" disabled={busy || applying} aria-label={`Duplicate routine: ${routine.title}`} onClick={() => {
            setError('')
            setEditing(duplicateRoutineDraft(routine))
          }}>Duplicate</Button>
          <Button variant="quiet" disabled={busy || applying} aria-label={`${routine.pinned ? 'Unpin' : 'Pin'} routine: ${routine.title}`}
            onClick={() => void perform(async () => {
              await setRoutinePinned(routine.id, !routine.pinned)
              setRoutines(await listRoutines())
            }, 'Could not change the routine pin.')}>{routine.pinned ? 'Unpin' : 'Pin'}</Button>
          <Button variant="danger" disabled={busy || applying} aria-label={`Delete routine: ${routine.title}`} onClick={() => setDeleting(routine.id)}>Delete</Button>
            </div>
          </details>
        </div>
        <p className="routine-meta">{routine.pinned && <span>Pinned · </span>}{routine.exercises.length} {routine.exercises.length === 1 ? 'exercise' : 'exercises'} · {routine.exercises.reduce((sum, row) => sum + row.sets.length, 0)} {routine.exercises.reduce((sum, row) => sum + row.sets.length, 0) === 1 ? 'set' : 'sets'}</p>
        <ol className="routine-exercises">{routine.exercises.map(row => {
          const exercise = library.find(exercise => exercise.id === row.exerciseId)
          return <li key={row.id}><span>{exercise ? exerciseDisplayName(exercise) : 'Unavailable exercise'}</span>
            <span className="note">{row.sets.length} {row.sets.length === 1 ? 'set' : 'sets'}</span></li>
        })}</ol>
        <Button className="routine-start" variant="secondary" disabled={busy || applying || !!active} aria-label={`Start routine: ${routine.title}`} onClick={() => void open(undefined, routine.id)}>Start <Icon name="arrow" /></Button>
        {deleting === routine.id && <div>
          <p>Delete this routine?</p>
          <div className="actions">
            <button className="secondary" disabled={busy || applying} onClick={() => void perform(async () => {
              await deleteRoutine(routine.id)
              setRoutines(rows => rows.filter(row => row.id !== routine.id))
              setDeleting(undefined)
              setChosenRoutine(undefined)
            }, 'Could not delete routine.')}>Confirm delete</button>
            <button className="secondary" disabled={busy || applying} onClick={() => setDeleting(undefined)}>Keep routine</button>
          </div>
        </div>}
      </section>)}
    </section>}
    <div className="section-heading"><h2>{mode === 'history' ? 'All sessions' : 'Recent workouts'}</h2></div>
    {mode === 'history' && loading && <p role="status">Opening your history…</p>}
    {!loading && !history.length && <div className="empty-state"><Icon name="history" /><h3>No sessions recorded yet</h3><p>Your finished workouts will appear here.</p></div>}
    <ul className={mode === 'train' ? 'exercise-list recent-workouts' : 'exercise-list'}>{visibleHistory.map(session => <li key={session.id}><button className="exercise-row" disabled={busy || applying} onClick={() => onNavigateHistory ? onNavigateHistory(session.id) : void open(session.id)}><strong>{session.title}</strong><span>{new Date(session.startedAt).toLocaleString()} · {durationText(session)}</span><span className="badge">{session.status === 'cancelled' ? 'Cancelled' : 'Finished'}</span></button></li>)}</ul>
    {busy && <p role="status">Opening workout…</p>}{error && <p role="alert" className="error">{error}</p>}
  </section>
}
