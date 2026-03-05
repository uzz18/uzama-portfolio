import React, { useState } from 'react';
import { motion } from 'framer-motion';

const skills = [
    { category: "Frontend", items: ["React.js", "Redux", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "MUI", "Ant Design"] },
    { category: "Backend", items: ["C# (Basics)", "REST APIs"] },
    { category: "Database", items: ["PostgreSQL (pgAdmin)"] },
    { category: "Tools", items: ["Git", "GitHub", "Fork", "Visual Studio", "VS Code"] },
];

const SkillsFloor = ({ setActiveFloor }) => {

    const [lightState, setLightState] = useState('unlit');

    const handleViewportEnter = () => {
        setActiveFloor(2);

        if (lightState === 'unlit') {
            setLightState('flicker');
            setTimeout(() => setLightState('lit'), 400);
        }
    };

    let bgClass = "floor-unlit";
    if (lightState === 'flicker') bgClass = "floor-flicker";
    if (lightState === 'lit') bgClass = "floor-lit";

    return (
        <motion.section
            id="floor-2"
            className={`relative w-full min-h-screen flex flex-col items-center justify-center pl-4 pr-20 md:px-12 md:pr-24 py-8 md:py-20 overflow-hidden ${bgClass}`}
            viewport={{ amount: 0.3 }}
            onViewportEnter={handleViewportEnter}
        >
            <div className="relative md:absolute mb-3 md:mb-0 md:top-20 md:left-20 border-2 border-gray-500 bg-gray-800 text-gray-300 font-mono text-xl py-2 px-6 rounded-sm shadow-[inset_0px_0px_10px_rgba(0,0,0,0.8),5px_5px_15px_rgba(0,0,0,0.5)] flex items-center gap-4 z-20 self-start md:self-auto">
                <div className="w-2 h-2 rounded-full bg-gray-400 shadow-inner"></div>
                <span className="tracking-widest font-bold">FLOOR: 02</span>
                <div className="w-2 h-2 rounded-full bg-gray-400 shadow-inner"></div>
            </div>

            <motion.h2
                className="text-fluid-h2 font-bold text-cream mb-4 md:mb-12 border-b border-purple-primary pb-4 z-10 text-center tracking-tight"
                variants={{
                    hidden: { y: -30, opacity: 0 },
                    visible: { y: 0, opacity: 1, transition: { delay: 0.8 } }
                }}
            >
                Technical Skills
            </motion.h2>

            <div className="relative z-10 w-full max-w-6xl px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {skills.map((skillGroup, idx) => (
                    <motion.div
                        key={idx}
                        className="bg-charcoal-800 border-2 border-gray-600 rounded-md p-4 md:p-6 relative overflow-hidden group shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col min-h-55 md:min-h-65"
                        variants={{
                            hidden: { y: 50, opacity: 0 },
                            visible: {
                                y: 0,
                                opacity: 1,
                                transition: { delay: 1 + (idx * 0.2), duration: 0.5, type: 'spring' }
                            }
                        }}
                        whileHover={{ scale: 1.02, borderColor: '#a855f7' }}
                    >
                        <div className="absolute top-0 left-0 w-full h-1 bg-purple-primary shadow-[0_0_12px_#a855f7] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        <h3 className="text-base font-semibold text-purple-primary mb-4 uppercase tracking-widest flex items-center border-b border-gray-600 pb-2">
                            <span className="w-2 h-2 rounded-full bg-green-500 mr-2 shadow-[0_0_8px_#22c55e] shrink-0"></span>
                            {skillGroup.category}
                        </h3>

                        <ul className="space-y-3 flex-1">
                            {skillGroup.items.map((item, itemIdx) => (
                                <li key={itemIdx} className="flex items-start text-cream opacity-90 font-mono text-sm">
                                    <span className="text-purple-primary mr-2 shrink-0">⚡</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
};

export default SkillsFloor;
