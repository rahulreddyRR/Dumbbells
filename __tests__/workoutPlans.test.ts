import { EXERCISES } from '../src/data/exercises';
import { DayPlan, WORKOUT_PLANS } from '../src/data/workoutPlans';

const all = WORKOUT_PLANS.flatMap(p => p.schedule).flatMap(d => d.exercises);
const barbell = (e: { name: string }) => e.name.startsWith('Barbell ');
const volume = (d: DayPlan) =>
  d.exercises.reduce(
    (sum, e) =>
      sum +
      e.sets.split('+').reduce((n, r) => n + Number(r), 0) * (parseFloat(e.weight) || 0),
    0,
  );

it('offers 19 barbell exercises', () => {
  expect(EXERCISES.filter(barbell)).toHaveLength(19);
});

it('has no duplicate names or ids', () => {
  expect(new Set(EXERCISES.map(e => e.name)).size).toBe(EXERCISES.length);
  expect(new Set(EXERCISES.map(e => e.id)).size).toBe(EXERCISES.length);
});

it('lists the plans from easiest to hardest', () => {
  expect(WORKOUT_PLANS.map(p => p.id)).toEqual(['1', '3', '6', '7', '4']);
});

it('mixes barbell into every plan', () => {
  WORKOUT_PLANS.forEach(p =>
    expect(p.schedule.some(d => d.exercises.some(barbell))).toBe(true),
  );
});

it('never loads a barbell below the bar', () => {
  all.filter(barbell).forEach(e => expect(parseFloat(e.weight)).toBeGreaterThanOrEqual(20));
});

it('shows the animation that belongs to each name', () => {
  // Jest turns require() into { testUri: path }, so compare the file paths
  all.forEach(e =>
    expect([e.name, e.image]).toEqual([e.name, EXERCISES.find(x => x.name === e.name)?.image]),
  );
});

it('reports the volume the exercises add up to', () => {
  WORKOUT_PLANS.forEach(p => {
    p.schedule.forEach(d => d.stats && expect(d.stats.weight).toBe(volume(d)));
    expect(p.stats.weight).toBe(Math.max(...p.schedule.map(volume)));
  });
});

it('keeps plan ids, days and rep schemes', () => {
  expect(
    WORKOUT_PLANS.map(p => [p.id, p.schedule.map(d => d.exercises.map(e => e.sets).join(' | '))]),
  ).toMatchSnapshot();
});

it('runs Power Pairs as four lifting days and two treadmill days', () => {
  const plan = WORKOUT_PLANS.find(p => p.id === '7')!;
  expect(plan.schedule.map(d => d.title)).toEqual([
    'Chest + Triceps',
    'Back + Biceps',
    'Treadmill',
    'Shoulders + Forearms',
    'Legs + Abs',
    'Treadmill',
  ]);
  expect(plan.schedule.map(d => d.exercises.length)).toEqual([7, 7, 1, 7, 6, 1]);
  expect(plan.schedule.flatMap(d => d.exercises).map(e => e.durationMinutes).filter(Boolean)).toEqual([30, 20]);
});
