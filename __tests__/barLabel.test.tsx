import React from 'react';
import { Text } from 'react-native';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { formatWeight } from '../src/utils/plan';
import { CurrentStats } from '../src/components/workouts/CurrentStats';

it('says that barbell weight includes the bar', () => {
  expect(formatWeight('Barbell Squat', '40 kg')).toBe('40 kg incl. bar');
  expect(formatWeight('Squats', '6 kg')).toBe('6 kg');
});

it.each([
  ['Barbell Deadlift', 'WEIGHT INCL. BAR'],
  ['Bicep Curl', 'WEIGHT'],
])('labels the tracking card for %s', async (name, label) => {
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await act(async () => {
    tree = ReactTestRenderer.create(<CurrentStats exerciseName={name} weight="50 kg" reps={8} />);
  });
  expect(tree.root.findAllByType(Text)[0].props.children).toBe(label);
});
