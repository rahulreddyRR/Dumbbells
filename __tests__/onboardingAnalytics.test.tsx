import React from 'react';
import { TextInput } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';

const mockLogEvent = jest.fn();
const mockSetUserProperties = jest.fn();
jest.mock('@react-native-firebase/analytics', () => () => ({
  logEvent: mockLogEvent,
  setUserProperties: mockSetUserProperties,
}));
jest.mock('react-native-vector-icons/Ionicons', () => 'Icon');
jest.mock('../src/components/common/Screen', () => ({ Screen: ({ children }: any) => children }));

import { OnboardingScreen } from '../src/screens/onboarding/OnboardingScreen';
import { Button } from '../src/components/common/Button';

test('onboarding sends no personal details to analytics', async () => {
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <OnboardingScreen navigation={{ replace: jest.fn() } as any} route={{} as any} />,
    );
  });
  const inputs = tree.root.findAllByType(TextInput);
  await ReactTestRenderer.act(() => {
    ['Test User', '30', '75', '175'].forEach((v, i) => inputs[i].props.onChangeText(v));
  });
  await ReactTestRenderer.act(async () => {
    await tree.root.findByType(Button).props.onPress();
  });

  expect(mockSetUserProperties).not.toHaveBeenCalled();
  expect(mockLogEvent.mock.calls).toEqual([['onboarding_complete']]);
});
