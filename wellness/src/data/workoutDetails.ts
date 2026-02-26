import type { WorkoutProgramDetails } from "../types/program";

export const workoutDetails: Record<string, WorkoutProgramDetails> = {
  shred: {
    weeks: [
      {
        week: 1,
        focus: "Metabolic Foundation",
        workouts: [
          {
            day: "Monday",
            name: "Full Body Ignite",
            duration: "45 min",
            exercises: ["Goblet Squats 4x15", "Burpees 3x45s", "Mountain Climbers 3x1min", "Plank Tap 3x20"],
          },
          {
            day: "Wednesday",
            name: "Upper Body Blast",
            duration: "40 min",
            exercises: ["Pushups 4xMax", "Dumbbell Rows 4x12", "Shoulder Press 3x15", "Tricep Dips 3x12"],
          },
          {
            day: "Friday",
            name: "Lower Body Burn",
            duration: "50 min",
            exercises: ["Lunges 4x20", "Kettlebell Swings 4x25", "Box Jumps 3x10", "Wall Sits 3x1min"],
          }
        ],
      },
      {
        week: 2,
        focus: "Intensity Ramp",
        workouts: [
          {
            day: "Monday",
            name: "Tabata Chaos",
            duration: "30 min",
            exercises: ["Jumping Jacks", "High Knees", "Sprawls", "Shadow Boxing"],
          },
          {
            day: "Thursday",
            name: "Core & Cardio",
            duration: "45 min",
            exercises: ["Hanging Leg Raises 4x12", "Russian Twists 4x40", "Sprints 10x100m"],
          }
        ],
      }
    ],
  },

  transform: {
    weeks: [
      {
        week: 1,
        focus: "Strength Base",
        workouts: [
          {
            day: "Monday",
            name: "Push A",
            duration: "60 min",
            exercises: ["Bench Press 4x8", "Incline DB Press 3x12", "Lateral Raises 4x15", "Skull Crushers 3x12"],
          },
          {
            day: "Tuesday",
            name: "Pull A",
            duration: "60 min",
            exercises: ["Deadlifts 3x5", "Pull-ups 4x8", "Barbell Rows 3x10", "Face Pulls 3x15"],
          },
          {
            day: "Thursday",
            name: "Legs A",
            duration: "75 min",
            exercises: ["Back Squats 4x6", "Leg Press 3x12", "Leg Curls 3x15", "Calf Raises 5x20"],
          }
        ],
      }
    ],
  },

  beast: {
    weeks: [
      {
        week: 1,
        focus: "Maximum Output",
        workouts: [
          {
            day: "Monday",
            name: "Explosive Power",
            duration: "90 min",
            exercises: ["Power Cleans 5x3", "Front Squats 5x5", "Weighted Pullups 4x6", "Med Ball Slams 4x10"],
          },
          {
            day: "Wednesday",
            name: "Max Effort Upper",
            duration: "90 min",
            exercises: ["Close Grip Bench 5x5", "Weighted Dips 4x8", "Hammer Curls 3x10", "Farmer Walks 4x40m"],
          }
        ],
      },
    ],
  },
};