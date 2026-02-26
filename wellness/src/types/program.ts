import type { LucideIcon } from "lucide-react";

export type Page = "home" | "workout" | "booking";

export interface WorkoutDay {
  day: string;
  name: string;
  duration: string;
  exercises: string[];
}

export interface WorkoutWeek {
  week: number;
  focus: string;
  workouts: WorkoutDay[];
}

export interface WorkoutProgramDetails {
  weeks: WorkoutWeek[];
}

export interface Program {
  id: string;
  name: string;
  icon: LucideIcon;
  duration: string;
  intensity: string;
  description: string;
  features: string[];
  color: string;
  bgColor: string;
  borderColor: string;
  popular?: boolean;
}