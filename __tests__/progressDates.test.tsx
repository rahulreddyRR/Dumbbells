import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { useProgressStats } from '../src/hooks/useProgressStats';
import { useWorkoutStore } from '../src/store/workoutStore';

const workout = (id: string, date: Date) => ({
  id,
  date: date.toISOString(),
  planId: '1',
  planName: 'Plan',
  durationMinutes: 5,
  caloriesBurned: 10,
  weightLifted: 20,
});

function statsFor(selected: Date) {
  let result!: ReturnType<typeof useProgressStats>;
  const Probe = () => {
    result = useProgressStats(selected, 'week');
    return null;
  };
  let tree!: ReactTestRenderer.ReactTestRenderer;
  ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(<Probe />);
  });
  ReactTestRenderer.act(() => tree.unmount());
  return result;
}

beforeEach(() => {
  // 29 Dec 2026, 09:00 local
  jest.useFakeTimers().setSystemTime(new Date(2026, 11, 29, 9, 0));
});
afterEach(() => jest.useRealTimers());

test('an early-morning workout counts for the local day, not the UTC day', () => {
  // 02:00 local on the 29th is still the 28th in UTC
  useWorkoutStore.setState({ completedWorkouts: [workout('a', new Date(2026, 11, 29, 2, 0))] });
  const stats = statsFor(new Date(2026, 11, 29, 9, 0));

  expect(stats.dailyData.workouts).toHaveLength(1);
  expect(Object.keys(stats.markedDates)).toEqual(['2026-12-29']);
  expect(stats.chartData.bars[6]).toMatchObject({ fullDate: '2026-12-29', value: 5 });
});

test('workouts on consecutive local days make a streak', () => {
  useWorkoutStore.setState({
    completedWorkouts: [
      workout('a', new Date(2026, 11, 28, 20, 0)),
      workout('b', new Date(2026, 11, 29, 2, 0)),
    ],
  });
  expect(statsFor(new Date()).streaks).toEqual({ current: 2, best: 2 });
});
