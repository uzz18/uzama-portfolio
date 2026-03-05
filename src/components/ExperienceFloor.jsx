import React, { useState } from 'react';
import { motion } from 'framer-motion';

const experiences = [
    {
        company: "Waveaxis",
        role: "Software Engineer",
        duration: "04/2025 – Present",
        description: "Contributed to 96 Meridian enterprise web app, designed and optimized frontend with React.js and Redux, collaborated with backend team on PostgreSQL integration."
    },
    {
        company: "Waveaxis",
        role: "Associate Software Engineer",
        duration: "03/2024 – 03/2025",
        description: "Built scalable UI components, implemented responsive layouts using Tailwind CSS, MUI and Ant Design, integrated REST APIs, assisted in PostgreSQL data management."
    },
    {
        company: "Superior Code Labs",
        role: "Frontend Web Development Intern",
        duration: "08/2022 – 09/2022",
        description: "Created self-portfolio using HTML, CSS and JavaScript, applied responsive design techniques."
    }
];

const ExperienceFloor = ({ setActiveFloor }) => {

    const [lightState, setLightState] = useState('unlit');

    const handleViewportEnter = () => {
        setActiveFloor(3);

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
            id="floor-3"
            className={`relative w-full min-h-screen flex flex-col items-center justify-center pl-4 pr-20 md:px-12 md:pr-24 py-8 md:py-20 overflow-hidden ${bgClass}`}
            viewport={{ amount: 0.3 }}
            onViewportEnter={handleViewportEnter}
        >
            <div className="relative md:absolute mt-4 md:mt-0 mb-4 md:mb-0 md:top-20 md:left-20 border-2 border-gray-500 bg-gray-800 text-gray-300 font-mono text-xl py-2 px-6 rounded-sm shadow-[inset_0px_0px_10px_rgba(0,0,0,0.8),5px_5px_15px_rgba(0,0,0,0.5)] flex items-center gap-4 z-20 self-start md:self-auto">
                <div className="w-2 h-2 rounded-full bg-gray-400 shadow-inner"></div>
                <span className="tracking-widest font-bold">FLOOR: 03</span>
                <div className="w-2 h-2 rounded-full bg-gray-400 shadow-inner"></div>
            </div>

            <motion.h2
                className="text-fluid-h2 font-bold text-cream mb-6 md:mb-16 border-b border-purple-primary pb-4 z-10 text-center tracking-tight"
                variants={{
                    hidden: { y: -30, opacity: 0 },
                    visible: { y: 0, opacity: 1, transition: { delay: 0.8 } }
                }}
            >
                Experience
            </motion.h2>

            <div className="relative z-10 w-full max-w-5xl px-4 py-4 md:py-10">
                <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-1 bg-charcoal-700 rounded z-0 hidden md:block"></div>

                <motion.div
                    className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-1 bg-purple-primary shadow-[0_0_12px_#a855f7] rounded z-0 hidden md:block origin-top"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ amount: 0.1 }}
                    transition={{ duration: 1.5, ease: "easeInOut", delay: 1 }}
                ></motion.div>

                <div className="space-y-8 md:space-y-24 relative z-10 mt-4 md:mt-10">
                    {experiences.map((exp, idx) => (
                        <div key={idx} className={`relative flex flex-col md:flex-row items-center justify-between ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

                            <motion.div
                                className="hidden md:block absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-purple-primary shadow-[0_0_20px_#a855f7] z-20 border-4 border-charcoal-900"
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ amount: 0.8 }}
                                transition={{ delay: 1.2 + (idx * 0.4), type: 'spring', stiffness: 200 }}
                            ></motion.div>

                            <motion.div
                                className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-1 bg-purple-primary shadow-[0_0_10px_#a855f7] z-10
                  ${idx % 2 === 0 ? 'right-1/2 origin-right' : 'left-1/2 origin-left'}
                `}
                                style={{ width: '15%' }}
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ amount: 0.8 }}
                                transition={{ delay: 1.4 + (idx * 0.4), duration: 0.4 }}
                            ></motion.div>

                            <motion.div
                                className="w-full md:w-[42%] bg-charcoal-900 border border-gray-600 p-6 md:p-8 rounded-sm relative shadow-[0_15px_30px_rgba(0,0,0,0.6)] hover:border-purple-primary transition-colors"
                                variants={{
                                    hidden: { opacity: 0, x: idx % 2 === 0 ? 50 : -50 },
                                    visible: { opacity: 1, x: 0, transition: { delay: 1.6 + (idx * 0.4), duration: 0.6, type: "spring" } }
                                }}
                            >
                                <div className="flex flex-col xl:flex-row xl:justify-between xl:items-baseline border-b border-gray-700 pb-4 mb-4 md:mb-6">
                                    <h3 className="text-lg md:text-2xl font-bold text-purple-primary">{exp.role}</h3>
                                    <span className="text-xs md:text-sm text-gray-400 font-mono bg-charcoal-800 px-3 py-1 border border-gray-700 rounded mt-2 xl:mt-0 inline-block">{exp.duration}</span>
                                </div>
                                <h4 className="text-base md:text-xl font-semibold text-cream mb-3 md:mb-4 tracking-wide">{exp.company}</h4>
                                <p className="text-cream opacity-80 leading-relaxed text-fluid-p font-light">
                                    {exp.description}
                                </p>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
};

export default ExperienceFloor;
