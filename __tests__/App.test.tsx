/**
 * @format
 */

import React from 'react';
import { Text } from 'react-native';
import ReactTestRenderer, { act } from 'react-test-renderer';
import App from '../App';

// Native modules that do not exist under Jest
jest.mock('@react-native-firebase/analytics', () => () => ({
  logEvent: jest.fn(),
  logScreenView: jest.fn(),
}));
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
jest.mock('react-native-pager-view', () => 'PagerView');
jest.mock('react-native-tts', () => ({}));
jest.mock('react-native-fast-image', () => {
  const FastImage = () => null;
  FastImage.resizeMode = {};
  return FastImage;
});
jest.mock('react-native-vector-icons/Ionicons', () => 'Icon');

test('shows onboarding to a new user', async () => {
  jest.useFakeTimers();
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await act(async () => {
    tree = ReactTestRenderer.create(<App />);
  });
  await act(async () => jest.runOnlyPendingTimers());

  const text = tree.root.findAllByType(Text).map(t => [t.props.children].flat().join(''));
  expect(text).toContain('Welcome to Dumbbells');

  await act(async () => tree.unmount());
  jest.useRealTimers();
});
