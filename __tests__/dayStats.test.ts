import { dayStats } from '../src/utils/plan';

const plan = { calories: 320, weight: 3596, minutes: 45 };

it('keeps a real zero, as on a cardio day', () => {
  expect(dayStats({ calories: 240, weight: 0, minutes: 30 }, plan)).toEqual({ calories: 240, weight: 0, minutes: 30 });
});

it('falls back to the plan when a day has no stats', () => {
  expect(dayStats(undefined, plan)).toEqual(plan);
});
