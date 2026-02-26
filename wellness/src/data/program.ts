import { Zap, Trophy, Target } from "lucide-react";
import type { Program } from "../types/program";

export const programs: Program[] = [
  {
    id: "shred",
    icon: Zap,
    name: "Fat Shred",
    duration: "8 weeks",
    intensity: "High",
    description: "High-intensity metabolic conditioning designed to maximize caloric burn and improve cardiovascular endurance through explosive movements.",
    features: ["High-Intensity HIIT", "Metabolic Conditioning", "Fat Loss Nutrition Guide", "Progressive Cardio Scrutiny"],
    color: "from-orange-500 to-red-600",
    bgColor: "bg-zinc-900",
    borderColor: "border-orange-500/20",
  },
  {
    id: "transform",
    icon: Trophy,
    name: "Total Transform",
    duration: "12 weeks",
    intensity: "Medium-High",
    description: "The ultimate body recomposition blueprint. Build lean muscle while simultaneously dropping body fat percentages through calculated resistance training.",
    features: ["Hypertrophy Focus", "Strength Progressions", "Custom Macro Calculator", "Bi-weekly Check-ins"],
    color: "from-amber-400 to-orange-500",
    bgColor: "bg-zinc-900",
    borderColor: "border-amber-500/20",
    popular: true,
  },
  {
    id: "beast",
    icon: Target,
    name: "Beast Mode",
    duration: "16 weeks",
    intensity: "Extreme",
    description: "Elite-level performance training. Focuses on explosive power, maximum strength, and athletic agility for those who want to perform like pros.",
    features: ["Powerlifting Staples", "Plyometric Drills", "Advanced Recovery Protocols", "Elite Performance Coaching"],
    color: "from-rose-500 to-red-700",
    bgColor: "bg-zinc-900",
    borderColor: "border-rose-500/20",
  },
];