import { EXERCISES } from '../data/exercises';
import { WorkoutPlan } from '../data/workoutPlans';
import { volume } from './plan';

const images = new Map(EXERCISES.map(e => [e.name.toLowerCase(), e.image]));

// Applied to custom plans when saved and when loaded, so older ones are fixed too:
// - a saved require() number can point at a different file after an update,
//   so animations are looked up again by exercise name;
// - every exercise gets its own id, even if the same one was added twice;
// - "Kg Lifted" is worked out from sets, reps and weight.
export const repairCustomPlans = (plans: WorkoutPlan[]): WorkoutPlan[] =>
  plans.map(plan => {
    const schedule = plan.schedule.map(day => ({
      ...day,
      stats: day.stats && { ...day.stats, weight: volume(day.exercises) },
      exercises: day.exercises.map((ex, index) => ({
        ...ex,
        id: String(index + 1),
        image: images.get(ex.name.toLowerCase()) ?? ex.image,
      })),
    }));
    return {
      ...plan,
      schedule,
      stats: plan.stats && { ...plan.stats, weight: Math.max(0, ...schedule.map(d => volume(d.exercises))) },
    };
  });
