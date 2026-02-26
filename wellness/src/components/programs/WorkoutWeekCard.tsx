import type { WorkoutWeek } from "../../types/program";
import { Calendar, Clock, ChevronRight } from "lucide-react";

interface Props { week: WorkoutWeek; }

const WorkoutWeekCard: React.FC<Props> = ({ week }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      {/* Week header */}
      <div className="bg-orange-50 px-6 py-4 border-b border-orange-100">
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold text-orange-500 bg-white px-3 py-1 rounded-full">
            Week {String(week.week).padStart(2, '0')}
          </span>
          <h2 className="font-semibold text-gray-900">{week.focus}</h2>
        </div>
      </div>

      {/* Workouts */}
      <div className="divide-y divide-gray-100">
        {week.workouts.map((workout, index) => (
          <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-medium text-orange-500 bg-orange-50 px-3 py-1 rounded-full">
                    {workout.day}
                  </span>
                  <h3 className="font-semibold text-gray-900">
                    {workout.name}
                  </h3>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {workout.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {workout.exercises.length} exercises
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {workout.exercises.map((ex, i) => (
                    <span 
                      key={i} 
                      className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full"
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
              
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkoutWeekCard;