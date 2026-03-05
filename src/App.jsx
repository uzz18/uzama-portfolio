import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ElevatorShaft from './components/ElevatorShaft';
import Lobby from './components/Lobby';
import AboutFloor from './components/AboutFloor';
import SkillsFloor from './components/SkillsFloor';
import ExperienceFloor from './components/ExperienceFloor';
import ContactFloor from './components/ContactFloor';

function App() {
  const [activeFloor, setActiveFloor] = useState(0);
  const totalFloors = 5;

  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full bg-charcoal-900 min-h-screen font-sans text-white overflow-x-hidden">

      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-purple-primary text-cream px-6 py-3 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.5)] z-100 pointer-events-none font-bold tracking-wide flex items-center gap-2"
          >
            Scroll to ride the elevator <span className="text-xl leading-none">↓</span>
          </motion.div>
        )}
      </AnimatePresence>

      <ElevatorShaft activeFloor={activeFloor} totalFloors={totalFloors} />

      <main className="flex flex-col w-full relative">
        <Lobby setActiveFloor={setActiveFloor} />
        <AboutFloor setActiveFloor={setActiveFloor} />
        <SkillsFloor setActiveFloor={setActiveFloor} />
        <ExperienceFloor setActiveFloor={setActiveFloor} />
        <ContactFloor setActiveFloor={setActiveFloor} />
      </main>

    </div>
  );
}

export default App;
