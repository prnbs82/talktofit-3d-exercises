/**
 * The exercises shown in the web player, in the order they are done.
 * The catalog in data/ keeps every exercise, so the players and the tests still see all of them.
 */
export const WORKOUT: readonly string[] = [
  'pull-ups', // pullup
  'dumbbell-bench-press', // bench press
  'dumbbell-deadlift', // deadlift
  'dumbbell-lateral-raise', // lateral raise
  'dumbbell-stiff-leg-deadlift', // RDL
  'parallel-bar-dips', // dips
  'dumbbell-sumo-squat', // sumo squat
  'kettlebell-calf-raise', // calf raise
  'dumbbell-shrug', // shrugs
  'dumbbell-row-bilateral', // BSS row
  'barbell-glute-bridge', // glute bridge
  'dumbbell-seated-overhead-tricep-extension', // tri over
  'cable-rope-face-pulls', // face pull
  'dumbbell-skullcrusher', // skull crusher
  'dumbbell-hammer-curl', // hammer curl
  'long-run', // run
]

/** Picks the exercises of the workout out of the catalog, in workout order. */
export function workoutOnly<T extends { id: string }>(all: readonly T[]): T[] {
  const byId = new Map(all.map((e) => [e.id, e]))
  return WORKOUT.flatMap((id) => byId.get(id) ?? [])
}
