export interface PlanExercise {
  id: string;
  name: string;
  sets: string; // e.g. "12 + 12 + 12"
  weight: string; // e.g. "8 kg"
  image?: any; // Placeholder for exercise image
  durationMinutes?: number; // Timed cardio: shown as a countdown instead of sets
}

export interface DayPlan {
  day: number;
  title: string;
  stats?: {
    calories: number;
    weight: number;
    minutes: number;
  };
  exercises: PlanExercise[];
}

export interface WorkoutPlan {
  id: string;
  title: string;
  subtitle: string;
  frequency: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  image?: any;
  restBetweenSets?: number; // Configurable rest in seconds
  restBetweenExercises?: number; // Configurable rest in seconds
  stats: {
    calories: number;
    weight: number;
    minutes: number;
  };
  schedule: DayPlan[];
}

export const WORKOUT_PLANS: WorkoutPlan[] = [
  {
    id: '1',
    title: 'Foundation Start',
    subtitle: 'Start your journey',
    frequency: 'Daily',
    difficulty: 'Beginner',
    image: require('../assets/workouts/foundation_start_cover.jpg'),
    restBetweenSets: 60,
    restBetweenExercises: 90,
    stats: {
      calories: 72,
      weight: 900,
      minutes: 15,
    },
    schedule: [
      {
        day: 1,
        title: 'Full Body',
        exercises: [
          { id: '1', name: 'Barbell Squat', sets: '12', weight: '20 kg', image: require('../assets/barbell/back_squat.webp') },
          { id: '2', name: 'Barbell Bench Press', sets: '10', weight: '20 kg', image: require('../assets/barbell/bench_press.webp') },
          { id: '3', name: 'Barbell Row', sets: '10', weight: '20 kg', image: require('../assets/barbell/bent_over.webp') },
          { id: '4', name: 'Barbell Overhead Press', sets: '10', weight: '20 kg', image: require('../assets/barbell/overhead_press.webp') },
          { id: '5', name: 'Bicep Curl', sets: '12', weight: '5 kg', image: require('../assets/workouts/bicep_curl.webp') },
          { id: '6', name: 'Crunches', sets: '15', weight: '-', image: require('../assets/workouts/crunches.webp') },
        ],
      },
    ],
  },
  {
    id: '3',
    title: 'Total Strength',
    subtitle: 'Compound movements',
    frequency: '3 days/week',
    difficulty: 'Intermediate',
    image: require('../assets/workouts/total_strength_cover.jpg'),
    restBetweenSets: 60,
    restBetweenExercises: 120,
    stats: {
        calories: 277,
        weight: 4506,
        minutes: 50
    },
    schedule: [
        {
            day: 1,
            title: 'Day 1',
            stats: { calories: 265, weight: 3340, minutes: 45 },
            exercises: [
                { id: '1', name: 'Barbell Bench Press', sets: '10 + 8 + 8', weight: '30 kg', image: require('../assets/barbell/bench_press.webp') },
                { id: '2', name: 'Bench Fly', sets: '10 + 10 + 10', weight: '10 kg', image: require('../assets/workouts/bench_flyes.webp') },
                { id: '3', name: 'Lunges', sets: '10 + 10 + 10 + 10', weight: '12 kg', image: require('../assets/workouts/lunges.webp') },
                { id: '4', name: 'Bicep Curl', sets: '10 + 8 + 8', weight: '10 kg', image: require('../assets/workouts/bicep_curl.webp') },
                { id: '5', name: 'Hammer Curl', sets: '10 + 8 + 8', weight: '10 kg', image: require('../assets/workouts/hammer_curl.webp') },
                { id: '6', name: 'Barbell Squat', sets: '8 + 8 + 8', weight: '40 kg', image: require('../assets/barbell/back_squat.webp') },
                { id: '7', name: 'French Press', sets: '10 + 10 + 10', weight: '10 kg', image: require('../assets/workouts/french_press.webp') },
            ]
        },
        {
            day: 2,
            title: 'Day 2',
            stats: { calories: 251, weight: 4506, minutes: 45 },
            exercises: [
                { id: '1', name: 'Barbell Overhead Press', sets: '10 + 8 + 8', weight: '25 kg', image: require('../assets/barbell/overhead_press.webp') },
                { id: '2', name: 'Barbell Row', sets: '10 + 8 + 8', weight: '30 kg', image: require('../assets/barbell/bent_over.webp') },
                { id: '3', name: 'Lateral Raise', sets: '12 + 10 + 10', weight: '8 kg', image: require('../assets/workouts/lateral_raise.webp') },
                { id: '4', name: 'Arnold Press', sets: '10 + 8 + 8', weight: '10 kg', image: require('../assets/workouts/arnold_press.webp') },
                { id: '5', name: 'Bench Bent-Over', sets: '10 + 10 + 10 + 10', weight: '12 kg', image: require('../assets/workouts/bench_bent_over.webp') },
                { id: '6', name: 'Barbell High Pull', sets: '12 + 10 + 10', weight: '20 kg', image: require('../assets/barbell/high_pull.webp') },
                { id: '7', name: 'Barbell Shrugs', sets: '12 + 12 + 12', weight: '40 kg', image: require('../assets/barbell/shrug.webp') },
            ]
        },
        {
            day: 3,
            title: 'Day 3',
            stats: { calories: 277, weight: 3190, minutes: 50 },
            exercises: [
                { id: '1', name: 'Barbell Bench Press', sets: '8 + 8 + 6', weight: '35 kg', image: require('../assets/barbell/bench_press.webp') },
                { id: '2', name: 'Lying French Press', sets: '10 + 8 + 8', weight: '10 kg', image: require('../assets/workouts/lying_french_press.webp') },
                { id: '3', name: 'Barbell Front Squat', sets: '8 + 8 + 8', weight: '30 kg', image: require('../assets/barbell/front_squat.webp') },
                { id: '4', name: 'Triceps Kickback', sets: '10 + 10 + 10 + 10', weight: '8 kg', image: require('../assets/workouts/tricep_kickback.webp') },
                { id: '5', name: 'Alternate Bicep Curl', sets: '10 + 8 + 8', weight: '10 kg', image: require('../assets/workouts/alt_bicep_curl.webp') },
                { id: '6', name: 'One Arm Triceps Extension', sets: '10 + 10 + 10 + 10', weight: '8 kg', image: require('../assets/workouts/one_arm_triceps_extension.webp') },
                { id: '7', name: 'Calf Raise', sets: '15 + 15 + 15', weight: '12 kg', image: require('../assets/workouts/calf_raise.webp') },
            ]
        }
    ]
  },
  {
    id: '6',
    title: 'Upper/Lower Power',
    subtitle: 'Balanced 4-day split',
    frequency: '4 days/week',
    difficulty: 'Intermediate',
    image: require('../assets/workouts/muscle_split_cover.jpg'), // Reusing cover or need a new one? Using placeholder for now or existing reasonable one.
    restBetweenSets: 90,
    restBetweenExercises: 120,
    stats: {
        calories: 320,
        weight: 3456,
        minutes: 45
    },
    schedule: [
        {
            day: 1,
            title: 'Upper Power',
            stats: { calories: 310, weight: 3030, minutes: 45 },
            exercises: [
                { id: '1', name: 'Barbell Bench Press', sets: '8 + 8 + 8', weight: '35 kg', image: require('../assets/barbell/bench_press.webp') },
                { id: '2', name: 'Barbell Row', sets: '8 + 8 + 8', weight: '35 kg', image: require('../assets/barbell/bent_over.webp') },
                { id: '3', name: 'Barbell Overhead Press', sets: '10 + 10 + 10', weight: '25 kg', image: require('../assets/barbell/overhead_press.webp') },
                { id: '4', name: 'Pull-Ups', sets: '8 + 8 + 8', weight: '-', image: require('../assets/workouts/bw_pull_ups.webp') },
                { id: '5', name: 'Bicep Curl', sets: '10 + 10 + 10', weight: '10 kg', image: require('../assets/workouts/bicep_curl.webp') },
                { id: '6', name: 'French Press', sets: '10 + 10 + 10', weight: '10 kg', image: require('../assets/workouts/french_press.webp') },
            ]
        },
        {
            day: 2,
            title: 'Lower Power',
            stats: { calories: 340, weight: 3060, minutes: 45 },
            exercises: [
                { id: '1', name: 'Barbell Squat', sets: '8 + 8 + 8', weight: '40 kg', image: require('../assets/barbell/back_squat.webp') },
                { id: '2', name: 'Barbell Deadlift', sets: '8 + 8 + 8', weight: '50 kg', image: require('../assets/barbell/deadlift.webp') },
                { id: '3', name: 'Lunges', sets: '10 + 10 + 10', weight: '12 kg', image: require('../assets/workouts/lunges.webp') },
                { id: '4', name: 'Calf Raise', sets: '15 + 15 + 15', weight: '12 kg', image: require('../assets/workouts/calf_raise.webp') },
                { id: '5', name: 'Hang Leg Raises', sets: '12 + 12 + 12', weight: '-', image: require('../assets/workouts/hang_leg_raises.webp') },
            ]
        },
        {
            day: 3,
            title: 'Upper Hypertrophy',
            stats: { calories: 290, weight: 3456, minutes: 40 },
            exercises: [
                { id: '1', name: 'Barbell Incline Bench Press', sets: '12 + 12 + 12', weight: '30 kg', image: require('../assets/barbell/incline_bench_press.webp') },
                { id: '2', name: 'Barbell Reverse-Grip Row', sets: '12 + 12 + 12', weight: '30 kg', image: require('../assets/barbell/reverse_grip_bent_over.webp') },
                { id: '3', name: 'Lateral Raise', sets: '15 + 15 + 15', weight: '8 kg', image: require('../assets/workouts/lateral_raise.webp') },
                { id: '4', name: 'Bench Fly', sets: '12 + 12 + 12', weight: '10 kg', image: require('../assets/workouts/bench_flyes.webp') },
                { id: '5', name: 'Hammer Curl', sets: '12 + 12 + 12', weight: '8 kg', image: require('../assets/workouts/hammer_curl.webp') },
                { id: '6', name: 'Triceps Kickback', sets: '12 + 12 + 12', weight: '8 kg', image: require('../assets/workouts/tricep_kickback.webp') },
            ]
        },
        {
            day: 4,
            title: 'Lower Hypertrophy',
            stats: { calories: 300, weight: 1860, minutes: 40 },
            exercises: [
                { id: '1', name: 'Lunges', sets: '12 + 12 + 12', weight: '10 kg', image: require('../assets/workouts/lunges.webp') },
                { id: '2', name: 'Barbell Front Squat', sets: '12 + 12 + 12', weight: '25 kg', image: require('../assets/barbell/front_squat.webp') },
                { id: '3', name: 'Calf Raise', sets: '20 + 20 + 20', weight: '10 kg', image: require('../assets/workouts/calf_raise.webp') },
                { id: '4', name: 'Crunches', sets: '20 + 20 + 20', weight: '-', image: require('../assets/workouts/crunches.webp') },
                { id: '5', name: 'Bicycle', sets: '20 + 20 + 20', weight: '-', image: require('../assets/workouts/bw_bicycle.webp') },
            ]
        }
    ]
  },
  {
    id: '7',
    title: 'Power Pairs',
    subtitle: 'Two muscle groups a day, plus cardio',
    frequency: '6 days/week',
    difficulty: 'Intermediate',
    image: require('../assets/workouts/ultimate_shred_cover.jpg'),
    restBetweenSets: 90,
    restBetweenExercises: 120,
    stats: { calories: 320, weight: 3596, minutes: 45 },
    schedule: [
      {
        day: 1,
        title: 'Chest + Triceps',
        stats: { calories: 280, weight: 2860, minutes: 45 },
        exercises: [
          { id: '1', name: 'Barbell Bench Press', sets: '10 + 8 + 8', weight: '30 kg', image: require('../assets/barbell/bench_press.webp') },
          { id: '2', name: 'Incline Bench Press', sets: '12 + 10 + 10', weight: '12 kg', image: require('../assets/workouts/incline_bench_press.webp') },
          { id: '3', name: 'Bench Fly', sets: '12 + 10 + 10', weight: '10 kg', image: require('../assets/workouts/bench_flyes.webp') },
          { id: '4', name: 'Barbell Close-Grip Bench Press', sets: '12 + 10 + 10', weight: '25 kg', image: require('../assets/barbell/close_grip_bench_press.webp') },
          { id: '5', name: 'French Press', sets: '12 + 10 + 10', weight: '10 kg', image: require('../assets/workouts/french_press.webp') },
          { id: '6', name: 'Triceps Kickback', sets: '12 + 10 + 10', weight: '8 kg', image: require('../assets/workouts/tricep_kickback.webp') },
          { id: '7', name: 'Crunches', sets: '15 + 15 + 15', weight: '-', image: require('../assets/workouts/crunches.webp') },
        ],
      },
      {
        day: 2,
        title: 'Back + Biceps',
        stats: { calories: 290, weight: 3596, minutes: 45 },
        exercises: [
          { id: '1', name: 'Barbell Row', sets: '10 + 8 + 8', weight: '30 kg', image: require('../assets/barbell/bent_over.webp') },
          { id: '2', name: 'Pull-Ups', sets: '12 + 10 + 10', weight: '-', image: require('../assets/workouts/bw_pull_ups.webp') },
          { id: '3', name: 'Wide Row', sets: '12 + 10 + 10', weight: '10 kg', image: require('../assets/workouts/wide_row.webp') },
          { id: '4', name: 'Barbell Shrugs', sets: '12 + 10 + 10', weight: '40 kg', image: require('../assets/barbell/shrug.webp') },
          { id: '5', name: 'Barbell Bicep Curl', sets: '12 + 10 + 10', weight: '20 kg', image: require('../assets/barbell/bicep_curl.webp') },
          { id: '6', name: 'Alternate Bicep Curl', sets: '12 + 10 + 10', weight: '10 kg', image: require('../assets/workouts/alt_bicep_curl.webp') },
          { id: '7', name: 'Concentration Bicep Curl', sets: '12 + 10 + 10', weight: '8 kg', image: require('../assets/workouts/concentration_bicep_curl.webp') },
        ],
      },
      {
        day: 3,
        title: 'Treadmill',
        stats: { calories: 240, weight: 0, minutes: 30 },
        exercises: [
          { id: '1', name: 'Treadmill', sets: '1', weight: '-', durationMinutes: 30 },
        ],
      },
      {
        day: 4,
        title: 'Shoulders + Forearms',
        stats: { calories: 260, weight: 2698, minutes: 45 },
        exercises: [
          { id: '1', name: 'Barbell Overhead Press', sets: '10 + 8 + 8', weight: '25 kg', image: require('../assets/barbell/overhead_press.webp') },
          { id: '2', name: 'Arnold Press', sets: '12 + 10 + 10', weight: '10 kg', image: require('../assets/workouts/arnold_press.webp') },
          { id: '3', name: 'Lateral Raise', sets: '12 + 10 + 10', weight: '8 kg', image: require('../assets/workouts/lateral_raise.webp') },
          { id: '4', name: 'Front Raise', sets: '12 + 10 + 10', weight: '8 kg', image: require('../assets/workouts/front_raise.webp') },
          { id: '5', name: 'Reverse Fly', sets: '12 + 10 + 10', weight: '8 kg', image: require('../assets/workouts/reverse_fly.webp') },
          { id: '6', name: 'Barbell Reverse Curl', sets: '12 + 10 + 10', weight: '20 kg', image: require('../assets/barbell/reverse_bicep_curl.webp') },
          { id: '7', name: 'Hammer Curl', sets: '12 + 10 + 10', weight: '10 kg', image: require('../assets/workouts/hammer_curl.webp') },
        ],
      },
      {
        day: 5,
        title: 'Legs + Abs',
        stats: { calories: 320, weight: 3264, minutes: 45 },
        exercises: [
          { id: '1', name: 'Barbell Squat', sets: '10 + 8 + 8', weight: '40 kg', image: require('../assets/barbell/back_squat.webp') },
          { id: '2', name: 'Barbell Deadlift', sets: '10 + 8 + 8', weight: '50 kg', image: require('../assets/barbell/deadlift.webp') },
          { id: '3', name: 'Lunges', sets: '12 + 10 + 10', weight: '12 kg', image: require('../assets/workouts/lunges.webp') },
          { id: '4', name: 'Calf Raise', sets: '15 + 15 + 15', weight: '12 kg', image: require('../assets/workouts/calf_raise.webp') },
          { id: '5', name: 'Hang Leg Raises', sets: '12 + 10 + 10', weight: '-', image: require('../assets/workouts/hang_leg_raises.webp') },
          { id: '6', name: 'Lying Leg Raises', sets: '15 + 15 + 15', weight: '-', image: require('../assets/workouts/bw_lying_leg_rises.webp') },
        ],
      },
      {
        day: 6,
        title: 'Treadmill',
        stats: { calories: 130, weight: 0, minutes: 20 },
        exercises: [
          { id: '1', name: 'Treadmill', sets: '1', weight: '-', durationMinutes: 20 },
        ],
      },
    ],
  },
  {
    id: '4',
    title: 'Muscle Split',
    subtitle: 'Focused muscle isolation',
    frequency: '5 days/week',
    difficulty: 'Advanced',
    image: require('../assets/workouts/muscle_split_cover.jpg'),
    restBetweenSets: 75,
    restBetweenExercises: 120,
    stats: {
        calories: 186,
        weight: 3960,
        minutes: 30
    },
    schedule: [
        {
            day: 1,
            title: 'Chest',
            stats: { calories: 172, weight: 2400, minutes: 30 },
            exercises: [
                { id: '1', name: 'Barbell Bench Press', sets: '12 + 10 + 10 + 8', weight: '30 kg', image: require('../assets/barbell/bench_press.webp') },
                { id: '2', name: 'Bench Fly', sets: '12 + 10 + 10 + 8', weight: '10 kg', image: require('../assets/workouts/bench_flyes.webp') },
                { id: '3', name: 'Pullover', sets: '12 + 10 + 10 + 8', weight: '10 kg', image: require('../assets/workouts/pullover.webp') },
                { id: '4', name: 'Squeeze Press', sets: '12 + 10 + 10 + 8', weight: '10 kg', image: require('../assets/workouts/squeeze_press.webp') },
            ]
        },
        {
            day: 2,
            title: 'Back',
            stats: { calories: 181, weight: 3960, minutes: 30 },
            exercises: [
                { id: '1', name: 'Reverse Fly', sets: '12 + 10 + 10 + 8', weight: '10 kg', image: require('../assets/workouts/reverse_fly.webp') },
                { id: '2', name: 'Barbell Row', sets: '12 + 10 + 10 + 8', weight: '30 kg', image: require('../assets/barbell/bent_over.webp') },
                { id: '3', name: 'Wide Row', sets: '12 + 10 + 10 + 8', weight: '10 kg', image: require('../assets/workouts/wide_row.webp') },
                { id: '4', name: 'Barbell Shrugs', sets: '15 + 12 + 12 + 10', weight: '40 kg', image: require('../assets/barbell/shrug.webp') },
            ]
        },
        {
            day: 3,
            title: 'Arms',
            stats: { calories: 203, weight: 2690, minutes: 40 },
            exercises: [
                { id: '1', name: 'Bicep Curl', sets: '12 + 10 + 8', weight: '10 kg', image: require('../assets/workouts/bicep_curl.webp') },
                { id: '2', name: 'Hammer Curl', sets: '12 + 10 + 8', weight: '10 kg', image: require('../assets/workouts/hammer_curl.webp') },
                { id: '3', name: 'Barbell Reverse Curl', sets: '12 + 10 + 8', weight: '20 kg', image: require('../assets/barbell/reverse_bicep_curl.webp') },
                { id: '4', name: 'Triceps Kickback', sets: '12 + 12 + 10 + 10', weight: '10 kg', image: require('../assets/workouts/tricep_kickback.webp') },
                { id: '5', name: 'Lying French Press', sets: '12 + 10 + 8', weight: '10 kg', image: require('../assets/workouts/lying_french_press.webp') },
                { id: '6', name: 'Barbell Close-Grip Bench Press', sets: '12 + 10 + 8', weight: '25 kg', image: require('../assets/barbell/close_grip_bench_press.webp') },
            ]
        },
        {
            day: 4,
            title: 'Shoulders',
            stats: { calories: 172, weight: 2200, minutes: 30 },
            exercises: [
                { id: '1', name: 'Barbell Overhead Press', sets: '12 + 10 + 10 + 8', weight: '25 kg', image: require('../assets/barbell/overhead_press.webp') },
                { id: '2', name: 'Lateral Raise', sets: '12 + 10 + 10 + 8', weight: '10 kg', image: require('../assets/workouts/lateral_raise.webp') },
                { id: '3', name: 'Arnold Press', sets: '12 + 10 + 10 + 8', weight: '10 kg', image: require('../assets/workouts/arnold_press.webp') },
                { id: '4', name: 'Front Raise', sets: '12 + 10 + 10 + 8', weight: '10 kg', image: require('../assets/workouts/front_raise.webp') },
            ]
        },
        {
            day: 5,
            title: 'Legs',
            stats: { calories: 186, weight: 3730, minutes: 30 },
            exercises: [
                { id: '1', name: 'Barbell Deadlift', sets: '12 + 10 + 10 + 8', weight: '40 kg', image: require('../assets/barbell/deadlift.webp') },
                { id: '2', name: 'Lunges', sets: '12 + 12 + 10 + 10', weight: '10 kg', image: require('../assets/workouts/lunges.webp') },
                { id: '3', name: 'Barbell Squat', sets: '12 + 10 + 10 + 8', weight: '30 kg', image: require('../assets/barbell/back_squat.webp') },
                { id: '4', name: 'Calf Raise', sets: '15 + 12 + 12 + 10', weight: '10 kg', image: require('../assets/workouts/calf_raise.webp') },
            ]
        }
    ] 
  },
];
