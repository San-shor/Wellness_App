import type { Program } from "../types/program";
import ProgramCard from "../components/programs/ProgramCard";
import { 
  Flame, 
  ArrowRight, 
  Activity, 
  Zap, 
  Target,
  ChevronRight 
} from "lucide-react";

interface Props {
  programs: Program[];
  onSelect: (id: string) => void;
  onBook: () => void;
}

const HomePage: React.FC<Props> = ({ programs, onSelect, onBook }) => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-6 overflow-hidden">
        {/* Subtle orange gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-white" />
        
        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-full mb-8">
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-medium text-orange-700 uppercase tracking-wider">
                Elite Training Programs
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-7xl font-black tracking-tight mb-6">
              FORGE YOUR
              <br />
              <span className="text-orange-500 italic">BEST SELF</span>
            </h1>
            
            <p className="text-gray-600 text-lg max-w-xl mb-10 leading-relaxed">
              Precision-engineered programs for the modern athlete. 
              No fluff, just results.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={onBook}
                className="group bg-orange-500 text-white px-8 py-4 rounded-full font-medium hover:bg-orange-600 transition-all flex items-center gap-2 shadow-lg shadow-orange-200"
              >
                Start Your Journey
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="px-8 py-4 rounded-full font-medium text-gray-700 hover:text-orange-500 transition-colors flex items-center gap-2">
                Learn More
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12 pt-8 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 text-orange-400" />
                <div>
                  <div className="font-bold text-xl">50+</div>
                  <div className="text-sm text-gray-500">Workouts</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-orange-400" />
                <div>
                  <div className="font-bold text-xl">10k+</div>
                  <div className="text-sm text-gray-500">Active Members</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-orange-400" />
                <div>
                  <div className="font-bold text-xl">3</div>
                  <div className="text-sm text-gray-500">Programs</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Programs</h2>
              <p className="text-gray-500">Choose your path to greatness</p>
            </div>
            <span className="text-sm text-gray-400">{programs.length} programs</span>
          </div>
          
          {/* Programs Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program) => (
              <ProgramCard
                key={program.id}
                program={program}
                onSelect={onSelect}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;