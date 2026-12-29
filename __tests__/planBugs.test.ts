import { WORKOUT_PLANS } from '../src/data/workoutPlans';
import { useWorkoutStore } from '../src/store/workoutStore';
import { planDayFor } from '../src/utils/plan';

const plan = (id: string) => WORKOUT_PLANS.find(p => p.id === id)!;

it('shows a daily plan on every weekday', () => {
  [1, 2, 7].forEach(weekday => expect(planDayFor(plan('1'), weekday)?.day).toBe(1));
});

it('keeps multi-day plans tied to the weekday', () => {
  expect(planDayFor(plan('7'), 3)?.title).toBe('Treadmill');
  expect(planDayFor(plan('7'), 7)).toBeUndefined();
});

it('saves custom plans with real volume and a separate id per exercise', () => {
  const curl = { id: '3', name: 'Bicep Curl', sets: '10 + 10 + 10', weight: '8 kg' };
  useWorkoutStore.getState().addCustomPlan({
    id: 'custom-1',
    title: 'Mine',
    subtitle: 'Custom Plan',
    frequency: '2 days/week',
    difficulty: 'Beginner',
    stats: { calories: 24, weight: 16, minutes: 4 },
    schedule: [
      { day: 1, title: 'Day 1', stats: { calories: 24, weight: 16, minutes: 4 }, exercises: [curl, { ...curl }] },
      { day: 2, title: 'Day 2 (Rest)', exercises: [] },
    ],
  });
  const saved = useWorkoutStore.getState().customPlans[0];
  expect(saved.schedule[0].stats?.weight).toBe(480);
  expect(saved.stats.weight).toBe(480);
  expect(saved.schedule[1].stats).toBeUndefined();
  expect(saved.schedule[0].exercises.map(e => e.id)).toEqual(['1', '2']);
});
