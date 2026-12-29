import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { WorkoutTrackingScreen } from '../src/screens/workouts/WorkoutTrackingScreen';
import { useAppSettingsStore } from '../src/store/appSettingsStore';
import { useWorkoutStore } from '../src/store/workoutStore';

const mockSaid: string[] = [];
jest.mock('react-native-tts', () => ({
  getInitStatus: () => Promise.resolve(),
  setIgnoreSilentSwitch: jest.fn(),
  setDefaultRate: jest.fn(),
  setDefaultPitch: jest.fn(),
  speak: (text: string) => mockSaid.push(text),
  stop: () => mockSaid.push('<stop>'),
}));
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
jest.mock('react-native-fast-image', () => {
  const FastImage = () => null;
  FastImage.resizeMode = {};
  return FastImage;
});
jest.mock('react-native-vector-icons/Ionicons', () => 'Icon');

// Foundation Start, day 1
const navigation = { popTo: jest.fn(), navigate: jest.fn(), goBack: jest.fn() };
let tree: ReactTestRenderer.ReactTestRenderer;

const open = async () => {
  const props: any = { route: { params: { planId: '1', day: 1 } }, navigation };
  await act(async () => {
    tree = ReactTestRenderer.create(<WorkoutTrackingScreen {...props} />);
  });
};
const press = async (handler: 'onDone' | 'onSkip') => {
  await act(async () => tree.root.findAll(n => typeof n.props[handler] === 'function')[0].props[handler]());
};
const resumeAt = (currentStepIndex: number) =>
  useWorkoutStore.getState().startSession({
    planId: '1',
    day: 1,
    currentStepIndex,
    completedWeight: 0,
    accumulatedCalories: 0,
    startTime: new Date().toISOString(),
    restEndTime: null,
  });

beforeEach(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
  useAppSettingsStore.getState().updateSettings({ soundEffects: true, restTimerSound: true });
  useWorkoutStore.getState().clearSession();
  navigation.popTo.mockClear();
  mockSaid.length = 0;
});
afterEach(async () => {
  await act(async () => tree.unmount());
});

it('waits for the rest to end before announcing the next exercise', async () => {
  await open();
  mockSaid.length = 0;
  await press('onDone');
  expect(mockSaid).toEqual(['Rest for 90 seconds']);

  await press('onSkip'); // Skip Rest
  expect(mockSaid).toEqual([
    'Rest for 90 seconds',
    'Rest complete. Get ready for your next set',
    'Barbell Bench Press. 10 reps. 20 kg including the bar',
  ]);
});

it('does not read out a missing weight', async () => {
  resumeAt(5);
  await open();
  expect(mockSaid[mockSaid.length - 1]).toBe('Crunches. 15 reps.');
});

it('announces only the current exercise when a workout is resumed', async () => {
  resumeAt(2);
  await open();
  expect(mockSaid).toEqual(['Barbell Row. 10 reps. 20 kg including the bar']);
});

it('stops the voice when the screen is closed', async () => {
  await open();
  await act(async () => tree.unmount());
  expect(mockSaid[mockSaid.length - 1]).toBe('<stop>');
});

it('returns home after the last set without cutting off the final message', async () => {
  resumeAt(5);
  await open();
  await press('onDone');
  await act(async () => tree.unmount());
  expect(navigation.popTo).toHaveBeenCalledWith('Main');
  expect(mockSaid[mockSaid.length - 1]).toBe('Workout complete. Great job!');
});
