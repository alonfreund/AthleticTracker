export interface WarmupSet { weight: number; reps: number }

export function calculateWarmups(workingWeight: number, increment: number, minimum: number): WarmupSet[] {
  if (![workingWeight, increment, minimum].every(Number.isFinite) ||
    workingWeight <= 0 || increment <= 0 || minimum < 0 || minimum >= workingWeight) return []
  const result: WarmupSet[] = []
  for (const [fraction, reps] of [[0.4, 8], [0.6, 5], [0.8, 3]]) {
    const steps = Math.max(0, Math.floor((workingWeight * fraction - minimum) / increment + 1e-9))
    const weight = Number((minimum + steps * increment).toFixed(6))
    if (weight <= 0 || weight >= workingWeight || result.some(set => set.weight === weight)) continue
    result.push({ weight, reps })
  }
  return result
}
