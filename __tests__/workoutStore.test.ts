import { useWorkoutStore } from '../src/store/workoutStore';

test('resetAll clears history, custom plans, active plan and unfinished workout', () => {
  useWorkoutStore.setState({
    completedWorkouts: [{} as any],
    customPlans: [{} as any],
    activePlanId: '1',
    activeSession: {} as any,
  });

  useWorkoutStore.getState().resetAll();

  expect(useWorkoutStore.getState()).toMatchObject({
    completedWorkouts: [],
    customPlans: [],
    activePlanId: null,
    activeSession: null,
  });
});
