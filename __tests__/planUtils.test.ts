import { formatSets, syncDays } from '../src/utils/plan';

const day = (n: number, exercises: string[] = [], isRestDay = false) => ({
  day: n,
  title: `Day ${n}`,
  exercises,
  isRestDay,
});

describe('syncDays', () => {
  test('keeps exercises already added', () => {
    const days = [day(1, ['curl'])];
    expect(syncDays(days, 1)).toEqual(days);
  });
  test('adds empty days up to the requested count', () => {
    expect(syncDays([day(1, ['curl'])], 3)).toEqual([day(1, ['curl']), day(2), day(3)]);
  });
  test('drops surplus empty days only', () => {
    expect(syncDays([day(1), day(2), day(3)], 1)).toEqual([day(1)]);
    expect(syncDays([day(1), day(2, ['curl']), day(3)], 1)).toEqual([day(1), day(2, ['curl'])]);
    expect(syncDays([day(1), day(2, [], true)], 1)).toEqual([day(1), day(2, [], true)]);
  });
});

describe('formatSets', () => {
  test('a single number is one set of that many reps', () => {
    expect(formatSets('12')).toBe('1 set × 12 reps');
  });
  test('equal reps are collapsed', () => {
    expect(formatSets('10 + 10 + 10')).toBe('3 sets × 10 reps');
  });
  test('different reps are listed', () => {
    expect(formatSets('12 + 10 + 8')).toBe('3 sets: 12 + 10 + 8 reps');
  });
});
