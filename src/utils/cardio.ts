// A countdown kept as timestamps, so it stays right after the app is backgrounded.
export interface CardioTimer {
  endTime: number | null; // set while running
  left: number; // seconds left while paused
}

export const newTimer = (minutes: number): CardioTimer => ({ endTime: null, left: minutes * 60 });

export const secondsLeft = (timer: CardioTimer, now: number): number =>
  timer.endTime === null ? timer.left : Math.max(0, Math.ceil((timer.endTime - now) / 1000));

export const startTimer = (timer: CardioTimer, now: number): CardioTimer => ({
  endTime: now + timer.left * 1000,
  left: timer.left,
});

export const pauseTimer = (timer: CardioTimer, now: number): CardioTimer => ({
  endTime: null,
  left: secondsLeft(timer, now),
});

export const formatClock = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
