import React, { useState } from 'react';
import { motion } from 'framer-motion';

const AboutFloor = ({ setActiveFloor }) => {

    const [lightState, setLightState] = useState('unlit');

    const handleViewportEnter = () => {
        setActiveFloor(1);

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
            id="floor-1"
            className={`relative w-full min-h-screen flex flex-col md:flex-row md:items-center md:justify-center pl-4 pr-20 md:px-12 md:pr-24 pt-8 pb-10 md:py-20 overflow-hidden ${bgClass}`}
            viewport={{ amount: 0.4 }}
            onViewportEnter={handleViewportEnter}
        >
            <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[60vh] bg-purple-primary opacity-10 blur-[120px] rounded-full pointer-events-none"
                variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 0.15, transition: { delay: 1, duration: 2 } }
                }}
            />

            <div className="relative md:absolute mb-4 md:mb-0 md:top-20 md:left-20 border-2 border-gray-500 bg-gray-800 text-gray-300 font-mono text-xl py-2 px-6 rounded-sm shadow-[inset_0px_0px_10px_rgba(0,0,0,0.8),5px_5px_15px_rgba(0,0,0,0.5)] flex items-center gap-4 z-20 self-start">
                <div className="w-2 h-2 rounded-full bg-gray-400 shadow-inner"></div>
                <span className="tracking-widest font-bold">FLOOR: 01</span>
                <div className="w-2 h-2 rounded-full bg-gray-400 shadow-inner"></div>
            </div>

            <div className="relative z-10 w-full max-w-4xl md:mx-auto md:px-12 flex flex-col items-start md:items-center">
                <div className="w-full text-left pr-2">
                    <motion.h2
                        className="text-fluid-h2 font-bold text-cream mb-6 border-b border-purple-primary pb-4 inline-block tracking-tight"
                        variants={{
                            hidden: { y: 20, opacity: 0 },
                            visible: { y: 0, opacity: 1, transition: { delay: 0.6, duration: 0.6 } }
                        }}
                    >
                        About Me
                    </motion.h2>

                    <motion.div
                        className="text-fluid-p text-cream opacity-90 leading-relaxed space-y-6 font-light"
                        variants={{
                            hidden: { y: 20, opacity: 0 },
                            visible: { y: 0, opacity: 1, transition: { delay: 0.9, duration: 0.6 } }
                        }}
                    >
                        <p>
                            Frontend-focused Software Engineer with hands-on experience building responsive, scalable, and user-friendly applications using React.js, JavaScript (ES6+), HTML, CSS, and modern UI frameworks (Tailwind CSS, MUI, Ant Design). Skilled in developing reusable UI components, integrating REST APIs, and managing backend data with PostgreSQL. Familiar with backend development in C# and experienced in debugging, optimization, and delivering clean code.
                        </p>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
};

export default AboutFloor;