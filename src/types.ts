export type EvolutionCategory = 'muscle' | 'weight' | 'endurance' | 'none';

export interface UserStats {
  weight: number; // in kg or lbs
  isMetric: boolean;
  height: number; // in cm
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'intense';
  intensityLevel: 'low' | 'medium' | 'high';
}

export interface MealItem {
  name: string;
  macros: string;
  timing: string;
}

export interface MealPlan {
  id: string;
  title: string;
  calories: number;
  protein: number;
  fats: number;
  carbs: number;
  cycle: string;
  tag: string;
  tagColor: string;
  image: string;
  iconName: string;
  meals: MealItem[];
  description: string;
}

export interface WorkoutExercise {
  name: string;
  sets: number;
  reps: string;
  description: string;
  tempo?: string;
  load?: string;
}

export interface EvolutionGoal {
  id: EvolutionCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  icon: string;
  colorClass: string;
  borderActiveColorClass: string;
  exercises: WorkoutExercise[];
}
