interface DraftDay {
  day: number;
  title: string;
  exercises: unknown[];
  isRestDay?: boolean;
}

// Match the draft to the requested number of days without losing work:
// surplus days are dropped only while they are still empty.
export const syncDays = <T extends DraftDay>(days: T[], count: number): T[] => {
  const result = [...days];
  while (result.length > count) {
    const last = result[result.length - 1];
    if (last.exercises.length > 0 || last.isRestDay) {
      break;
    }
    result.pop();
  }
  while (result.length < count) {
    const day = result.length + 1;
    result.push({ day, title: `Day ${day}`, exercises: [], isRestDay: false } as unknown as T);
  }
  return result;
};

// "12" is one set of 12 reps; "12 + 12 + 10" is three sets.
export const formatSets = (sets: string): string => {
  const reps = sets.split('+').map((s) => s.trim());
  const count = `${reps.length} ${reps.length === 1 ? 'set' : 'sets'}`;
  return reps.every((r) => r === reps[0])
    ? `${count} × ${reps[0]} reps`
    : `${count}: ${reps.join(' + ')} reps`;
};
