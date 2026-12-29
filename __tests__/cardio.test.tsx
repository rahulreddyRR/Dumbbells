import React from 'react';
import { Text } from 'react-native';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { formatClock, newTimer, pauseTimer, secondsLeft, startTimer } from '../src/utils/cardio';
import { CardioView } from '../src/components/workouts/CardioView';

jest.mock('react-native-vector-icons/Ionicons', () => 'Icon');

it('counts down only while running', () => {
  const paused = newTimer(30);
  expect(secondsLeft(paused, 99_000)).toBe(1800);
  const running = startTimer(paused, 1_000);
  expect(secondsLeft(running, 61_000)).toBe(1740);
  expect(secondsLeft(pauseTimer(running, 61_000), 500_000)).toBe(1740);
  expect(secondsLeft(running, 9_999_000)).toBe(0);
});

it('formats the clock', () => {
  expect(formatClock(1800)).toBe('30:00');
  expect(formatClock(65)).toBe('1:05');
});

it('starts on tap and completes once when time is up', async () => {
  jest.useFakeTimers();
  const onComplete = jest.fn();
  const Harness = () => {
    const [timer, setTimer] = React.useState(newTimer(1));
    return <CardioView name="Treadmill" timer={timer} onChange={setTimer} onComplete={onComplete} />;
  };
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await act(async () => {
    tree = ReactTestRenderer.create(<Harness />);
  });
  const shown = () => tree.root.findAllByType(Text).map(t => [t.props.children].flat().join(''));

  await act(async () => jest.advanceTimersByTime(5000));
  expect(shown()).toContain('1:00');

  await act(async () => tree.root.findByProps({ testID: 'cardio-toggle' }).props.onPress());
  await act(async () => jest.advanceTimersByTime(20_000));
  expect(shown()).toContain('0:40');

  await act(async () => jest.advanceTimersByTime(60_000));
  expect(onComplete).toHaveBeenCalledTimes(1);
  await act(async () => tree.unmount());
  jest.useRealTimers();
});
