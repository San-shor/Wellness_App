import type { Program, WorkoutProgramDetails } from "../types/program";
import WorkoutWeekCard from "../components/programs/WorkoutWeekCard";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Dumbbell,
  Target,
  Trophy,
  Download
} from "lucide-react";

interface Props {
  program: Program;
  details: WorkoutProgramDetails;
  onBack: () => void;
}

const WorkoutDetailPage: React.FC<Props> = ({ program, details, onBack }) => {
  const Icon = program.icon;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-b from-orange-50 to-white border-b border-orange-100">
        <div className="max-w-5xl mx-auto px-6 py-12">
          {/* Back button */}
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-orange-500 transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Programs
          </button>

          {/* Program info */}
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center">
              <Icon className="w-8 h-8 text-orange-500" />
            </div>
            
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-3">
                {program.name}
              </h1>
              <p className="text-gray-600 max-w-2xl mb-6">
                {program.description}
              </p>
              
              {/* Stats */}
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4 text-orange-400" />
                  {details.weeks.length} Weeks
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4 text-orange-400" />
                  45-60 min/session
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Dumbbell className="w-4 h-4 text-orange-400" />
                  Equipment Required
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Target className="w-4 h-4 text-orange-400" />
                  Intermediate
                </div>
              </div>
            </div>

            {/* Action button */}
            <button className="bg-orange-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-orange-600 transition-colors flex items-center gap-2 shadow-lg shadow-orange-200">
              <Trophy className="w-4 h-4" />
              Start Program
            </button>
          </div>
        </div>
      </header>

      {/* Schedule */}
      <main className="max-w-5xl mx-auto px-6 py-16">
        {/* Download option */}
        <div className="flex justify-end mb-8">
          <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-orange-500 transition-colors">
            <Download className="w-4 h-4" />
            Download Schedule
          </button>
        </div>

        {/* Weeks */}
        <div className="space-y-12">
          {details.weeks.map((week) => (
            <WorkoutWeekCard key={week.week} week={week} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default WorkoutDetailPage;