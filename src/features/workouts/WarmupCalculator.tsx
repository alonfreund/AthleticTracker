import { useEffect, useRef, useState } from 'react'
import { calculateWarmups, type WarmupSet } from '../../domain/strength/warmups'
import type { WeightUnit } from '../../domain/strength/models'

export function WarmupCalculator({ name, initialWeight, initialUnit, convention, disabled, onClose, onAdd }: {
  name: string; initialWeight: string; initialUnit: WeightUnit; convention: string; disabled: boolean
  onClose: () => void; onAdd: (sets: WarmupSet[], unit: WeightUnit) => Promise<void>
}) {
  const heading = useRef<HTMLHeadingElement>(null)
  const [weight, setWeight] = useState(initialWeight)
  const [unit, setUnit] = useState(initialUnit)
  const [increment, setIncrement] = useState('2.5')
  const [minimum, setMinimum] = useState('0')
  const [error, setError] = useState('')
  useEffect(() => { heading.current?.focus() }, [])
  const valid = [weight, increment, minimum].every(value => /^\d+(\.\d+)?$/.test(value.trim()))
  const sets = valid ? calculateWarmups(Number(weight), Number(increment), Number(minimum)) : []
  return <section className="review-box" aria-label={name + ' warm-up calculator'}>
    <h4 ref={heading} tabIndex={-1}>Warm-up calculator</h4>
    <p className="note">{convention}. Suggestions use 40%, 60% and 80% of your working weight, rounded down. Adjust the sets to suit you.</p>
    <div className="filter-grid">
      <label>Working weight<input inputMode="decimal" value={weight} disabled={disabled} onChange={event => setWeight(event.target.value)} /></label>
      <label>Unit<select value={unit} disabled={disabled} onChange={event => {
        setWeight(''); setUnit(event.target.value as WeightUnit)
      }}><option value="kg">kg</option><option value="lb">lb</option></select></label>
      <label>Weight increment<input inputMode="decimal" value={increment} disabled={disabled} onChange={event => setIncrement(event.target.value)} /></label>
      <label>Minimum weight / empty bar<input inputMode="decimal" value={minimum} disabled={disabled} onChange={event => setMinimum(event.target.value)} /></label>
    </div>
    {sets.length > 0 ? <ul>{sets.map(set => <li key={set.weight}>{set.weight} {unit} × {set.reps} reps</li>)}</ul>
      : <p className="note">Enter a working weight above the minimum and a positive increment to calculate warm-ups.</p>}
    <div className="actions">
      <button disabled={disabled || !sets.length} onClick={() => {
        setError('')
        void onAdd(sets, unit).catch(() => setError('Could not add warm-ups. Please retry.'))
      }}>Add warm-up sets</button>
      <button className="secondary" disabled={disabled} onClick={onClose}>Close calculator</button>
    </div>
    {error && <p role="alert">{error}</p>}
  </section>
}
