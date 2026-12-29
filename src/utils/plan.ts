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

interface Stats {
  calories: number;
  weight: number;
  minutes: number;
}

// A day's own figures, including real zeros; the plan's when the day has none.
export const dayStats = (day: Stats | undefined, plan: Stats): Stats => day ?? plan;

export const isBarbell = (name: string): boolean => name.startsWith('Barbell ');

export const formatWeight = (name: string, weight: string): string =>
  isBarbell(name) ? `${weight} incl. bar` : weight;

// A "Daily" plan has one day that applies to every weekday (1 = Monday);
// other plans map their day numbers to weekdays.
export const planDayFor = <T extends { day: number }>(
  plan: { frequency: string; schedule: T[] },
  weekday: number,
): T | undefined =>
  plan.frequency === 'Daily' ? plan.schedule[0] : plan.schedule.find(d => d.day === weekday);

// Total kg moved: every rep times its weight. Bodyweight ("-") counts as 0.
export const volume = (exercises: { sets: string; weight: string }[]): number =>
  exercises.reduce(
    (sum, e) =>
      sum + e.sets.split('+').reduce((n, r) => n + (Number(r) || 0), 0) * (parseFloat(e.weight) || 0),
    0,
  );
