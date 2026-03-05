import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Lobby = ({ setActiveFloor }) => {

    const [lightState, setLightState] = useState('unlit');

    const handleViewportEnter = () => {
        setActiveFloor(0);

        if (lightState === 'unlit') {
            setLightState('flicker');
            setTimeout(() => {
                setLightState('lit');
            }, 400);
        }
    };

    let bgClass = "floor-unlit";
    if (lightState === 'flicker') bgClass = "floor-flicker";
    if (lightState === 'lit') bgClass = "floor-lit";

    return (
        <motion.section
            id="floor-0"
            className={`relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden pl-4 pr-20 md:pr-24 py-10 md:py-0 ${bgClass}`}
            viewport={{ amount: 0.5 }}
            onViewportEnter={handleViewportEnter}
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-charcoal-800),transparent)] opacity-40 pointer-events-none"></div>

            <div className="relative md:absolute mb-4 md:mb-0 md:top-20 md:left-20 border-2 border-gray-500 bg-gray-800 text-gray-300 font-mono text-xl md:text-2xl py-2 px-6 rounded-sm shadow-[inset_0_0_10px_rgba(0,0,0,0.8),5px_5px_15px_rgba(0,0,0,0.5)] flex items-center gap-4 z-20 self-start md:self-auto">
                <div className="w-2 h-2 rounded-full bg-gray-400 shadow-inner"></div>
                <span className="tracking-widest font-bold">LOBBY / GF</span>
                <div className="w-2 h-2 rounded-full bg-gray-400 shadow-inner"></div>
            </div>

            <div className="relative z-10 text-center flex flex-col items-center">
                <motion.h1
                    className="text-[clamp(3rem,10vw,5rem)] md:text-7xl font-extrabold text-cream mb-4 tracking-tighter"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                >
                    Uzama Fatima
                </motion.h1>

                <motion.p
                    className="text-[clamp(1rem,4vw,1.5rem)] text-purple-primary mb-8 font-light tracking-wide uppercase px-2"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                >
                    Software Engineer | React.js
                </motion.p>

                <motion.p
                    className="text-cream opacity-80 max-w-lg mb-6 md:mb-12 text-fluid-p leading-relaxed px-4 md:px-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                >
                    Building dynamic, responsive, and visually engaging web experiences.
                </motion.p>

                <motion.a
                    href="#floor-1"
                    className="px-8 py-4 bg-purple-primary hover:bg-purple-hover text-cream font-bold rounded-sm uppercase tracking-widest transition-colors shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.8)]"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    Enter Building
                </motion.a>
            </div>
        </motion.section>
    );
};

export default Lobby;
