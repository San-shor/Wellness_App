import type { Program } from "../../types/program";
import { ArrowRight, Clock, Users, Star } from "lucide-react";

interface Props {
  program: Program;
  onSelect: (id: string) => void;
}

const ProgramCard: React.FC<Props> = ({ program, onSelect }) => {
  const Icon = program.icon;

  return (
    <div
      onClick={() => onSelect(program.id)}
      className="group relative bg-white rounded-2xl p-8 cursor-pointer hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-orange-200"
    >
      {/* Icon */}
      <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-100 transition-colors">
        <Icon className="w-7 h-7 text-orange-500" />
      </div>

      {/* Content */}
      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-orange-500 transition-colors">
        {program.name}
      </h3>
      
      <p className="text-gray-600 text-sm leading-relaxed mb-6">
        {program.description}
      </p>

      {/* Features */}
      <ul className="space-y-3 mb-8">
        {program.features.slice(0, 3).map((feature, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
            <Star className="w-4 h-4 text-orange-400" />
            {feature}
          </li>
        ))}
      </ul>

      {/* Meta Info */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" /> 12 weeks
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4" /> 24 sessions
          </span>
        </div>
        
        <div className="flex items-center gap-1 text-orange-500 font-medium">
          View Details
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
};

export default ProgramCard;