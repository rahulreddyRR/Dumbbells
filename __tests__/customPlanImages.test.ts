import AsyncStorage from '@react-native-async-storage/async-storage';
import { EXERCISES } from '../src/data/exercises';
import { useWorkoutStore } from '../src/store/workoutStore';

const image = (name: string) => EXERCISES.find(e => e.name === name)!.image;

it('restores saved custom plan animations by exercise name', async () => {
  const stale = 999; // the number an older build saved
  await AsyncStorage.getItem('workout-storage');
  (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(
    JSON.stringify({
      state: {
        customPlans: [
          {
            id: 'custom-1',
            schedule: [
              {
                day: 1,
                exercises: [
                  { name: 'Squats', sets: '10', weight: '6 kg', image: stale },
                  { name: 'Lying leg Raises', sets: '10', weight: '6 kg', image: stale }, // old spelling
                  { name: 'Something Removed', sets: '10', weight: '6 kg', image: stale },
                ],
              },
            ],
          },
        ],
      },
      version: 0,
    }),
  );
  await useWorkoutStore.persist.rehydrate();

  const [a, b, c] = useWorkoutStore.getState().customPlans[0].schedule[0].exercises;
  expect(a.image).toEqual(image('Squats'));
  expect(b.image).toEqual(image('Lying Leg Raises'));
  expect(c.image).toBe(stale);
});
