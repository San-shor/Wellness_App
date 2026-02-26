import React, { useState } from "react";
import HomePage from "./pages/HomePage";
import WorkoutDetailPage from "./pages/WorkoutDetails";
import BookingPage from "./pages/BookingPage";
import Footer from "./components/layout/Footer";
import { programs } from "./data/program";
import { workoutDetails } from "./data/workoutDetails";
import "./App.css";

type View = "home" | "details" | "booking";

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>("home");
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);

  const handleProgramSelect = (id: string) => {
    setSelectedProgramId(id);
    setCurrentView("details");
  };

  const handleBookNow = () => {
    setCurrentView("booking");
  };

  const handleBack = () => {
    setCurrentView("home");
    setSelectedProgramId(null);
  };

  const selectedProgram = programs.find(p => p.id === selectedProgramId);
  const selectedDetails = selectedProgramId ? workoutDetails[selectedProgramId] : null;

  return (
    <div className="min-h-screen bg-white">
      {currentView === "home" && (
        <HomePage 
          programs={programs} 
          onSelect={handleProgramSelect}
          onBook={handleBookNow}
        />
      )}
      
      {currentView === "details" && selectedProgram && selectedDetails && (
        <WorkoutDetailPage
          program={selectedProgram}
          details={selectedDetails}
          onBack={handleBack}
        />
      )}
      
      {currentView === "booking" && (
        <BookingPage onBack={handleBack} />
      )}
      
      <Footer />
    </div>
  );
};

export default App;