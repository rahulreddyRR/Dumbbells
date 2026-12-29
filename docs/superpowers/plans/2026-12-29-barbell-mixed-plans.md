# Mixed Barbell and Dumbbell Plans Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Mix barbell lifts into the six predefined plans and offer all barbell moves in the exercise library.

**Architecture:** Data-only change to `src/data/exercises.ts` and `src/data/workoutPlans.ts`, using the animations in `src/assets/barbell`.

**Tech Stack:** React Native, TypeScript, Jest.

**Spec:** `docs/superpowers/specs/2026-12-29-barbell-mixed-plans-design.md`

## Global Constraints

- Plan ids, titles, days, day titles, exercise order, exercise counts and rep schemes stay.
- Barbell weight is the total including a 20 kg bar: never below 20 kg.
- Barbell names start with "Barbell ".
- Do not add the `bw_*` files in `src/assets/barbell`.
- Commit only when the user asks.

## Review Focus

- A plan already in progress: the same plan id and day must open the new exercises without error.
- A workout paused before the update: resuming must land on a valid exercise (counts and set numbers are unchanged).
- Custom plans saved earlier: they keep their own stored names and images.
- A beginner who cannot press a 20 kg bar overhead: the app lets them skip, but offers no lighter swap.
- Barbell and dumbbell moves with similar names must be distinguishable in the picker.

---

### Task 1: Exercise library

**Files:** Modify `src/data/exercises.ts`; create `__tests__/workoutPlans.test.ts`.

**Produces:** 19 `EXERCISES` entries, ids `'41'`–`'59'`:

| Muscle | Name (file in `src/assets/barbell`) |
|---|---|
| Biceps | Barbell Bicep Curl (bicep_curl), Barbell Reverse Curl (reverse_bicep_curl) |
| Triceps | Barbell French Press, Barbell Lying French Press, Barbell Close-Grip Bench Press |
| Shoulders | Barbell Overhead Press, Barbell Front Raise, Barbell High Pull |
| Chest | Barbell Bench Press, Barbell Incline Bench Press, Barbell Decline Bench Press, Barbell Pullover (pullover) |
| Back | Barbell Row (bent_over), Barbell Reverse-Grip Row (reverse_grip_bent_over), Barbell Shrugs (shrug) |
| Legs | Barbell Squat (back_squat), Barbell Front Squat, Barbell Deadlift, Barbell Calf Raise |

Files not named in brackets match the name in snake case without "barbell". Remove the duplicate "Overhead Press" entry (id `'17'`).

- [ ] Write failing tests

```ts
it('offers 19 barbell exercises', () => {
  expect(EXERCISES.filter(e => e.name.startsWith('Barbell '))).toHaveLength(19);
});
it('has no duplicate names', () => {
  const names = EXERCISES.map(e => e.name);
  expect(new Set(names).size).toBe(names.length);
});
```

- [ ] Run `npx jest workoutPlans` and see both fail
- [ ] Add the entries; run again, PASS

### Task 2: Predefined plans

**Files:** Modify `src/data/workoutPlans.ts`, `__tests__/workoutPlans.test.ts`.

**Consumes:** names and images from Task 1. Plan exercise names and images must match the library.

- [ ] Write failing tests

```ts
const days = WORKOUT_PLANS.flatMap(p => p.schedule);
const all = days.flatMap(d => d.exercises);
const volume = (d: DayPlan) => d.exercises.reduce((sum, e) =>
  sum + e.sets.split('+').reduce((n, r) => n + Number(r), 0) * (parseFloat(e.weight) || 0), 0);

it('mixes barbell into every plan', () => {
  WORKOUT_PLANS.forEach(p => expect(p.schedule.some(d =>
    d.exercises.some(e => e.name.startsWith('Barbell ')))).toBe(true));
});
it('never loads a barbell below the bar', () => {
  all.filter(e => e.name.startsWith('Barbell '))
    .forEach(e => expect(parseFloat(e.weight)).toBeGreaterThanOrEqual(20));
});
it('shows the animation that belongs to each name', () => {
  all.forEach(e => expect(e.image).toEqual(EXERCISES.find(x => x.name === e.name)?.image));
});
it('reports the volume the exercises add up to', () => {
  WORKOUT_PLANS.forEach(p => {
    p.schedule.forEach(d => d.stats && expect(d.stats.weight).toBe(volume(d)));
    expect(p.stats.weight).toBe(Math.max(...p.schedule.map(volume)));
  });
});
it('keeps ids, days and rep schemes', () => {
  expect(WORKOUT_PLANS.map(p => [p.id, p.schedule.map(d => d.exercises.map(e => e.sets))]))
    .toMatchSnapshot();
});
```

- [ ] Run `npx jest workoutPlans` before editing data: the snapshot is recorded from the old plans; the first, third and fourth tests fail
- [ ] Apply the lineup below (kg in brackets; unlisted slots stay as they are). Recompute `stats.weight`; leave calories and minutes.

| Plan / day | Changes |
|---|---|
| Foundation Start | Barbell Squat (20), Bench Press (20), Row (20), Overhead Press (20) |
| Fat Burner | Barbell Squat (20), Bench Press (20), Overhead Press (20) |
| Total Strength 1 | Barbell Bench Press (30), Squat (40) |
| Total Strength 2 | Barbell Overhead Press (25), Row (30), High Pull (20) replaces Front Raise, Shrugs (40) |
| Total Strength 3 | Barbell Bench Press (35), Front Squat (30) replaces Squats |
| Muscle Split Chest | Barbell Bench Press (30) |
| Muscle Split Back | Barbell Row (30), Shrugs (40) |
| Muscle Split Arms | Barbell Reverse Curl (20) replaces Lying Bicep Curl; Close-Grip Bench Press (25) replaces French Press |
| Muscle Split Shoulders | Barbell Overhead Press (25) |
| Muscle Split Legs | Barbell Deadlift (40), Squat (30) |
| Ultimate Shred 1 | Barbell Incline Bench Press (25), Bench Press (30); fix Lying French Press animation |
| Ultimate Shred 2 | Barbell Row (25) |
| Ultimate Shred 3 | Barbell Squat (30), Deadlift (35) |
| Ultimate Shred 4 | Barbell Decline Bench Press (30), Bench Press (30), Close-Grip Bench Press (25) replaces French Press |
| Ultimate Shred 5 | Barbell Shrugs (30); fix Bench Bent-Over animation |
| Ultimate Shred 6 | Barbell Front Squat (25) replaces Squats, Deadlift (35), High Pull (20) replaces Front Raise |
| Upper/Lower 1 | Barbell Bench Press (35), Row (35), Overhead Press (25) |
| Upper/Lower 2 | Barbell Squat (40), Deadlift (50) |
| Upper/Lower 3 | Barbell Incline Bench Press (30), Reverse-Grip Row (30) replaces Wide Row |
| Upper/Lower 4 | Barbell Front Squat (25) replaces Squats |

- [ ] Run `npx jest workoutPlans`, PASS

### Task 3: Verify

- [ ] `npx tsc --noEmit` clean; `npx jest` passes apart from the known `App.test.tsx` failure
- [ ] In the simulator: open each plan, start Foundation Start, confirm barbell animations load, and find a barbell move in the custom plan picker
