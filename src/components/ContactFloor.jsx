import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin } from 'lucide-react';

const ContactFloor = ({ setActiveFloor }) => {

    const [lightState, setLightState] = useState('unlit');

    const handleViewportEnter = () => {
        setActiveFloor(4);

        if (lightState === 'unlit') {
            setLightState('flicker');
            setTimeout(() => setLightState('lit'), 400);
        }
    };

    let bgClass = "floor-unlit";
    if (lightState === 'flicker') bgClass = "floor-flicker";
    if (lightState === 'lit') bgClass = "floor-lit bg-[#0a0a0f]";

    return (
        <motion.section
            id="floor-5"
            className={`relative w-full min-h-screen flex flex-col items-center justify-center pl-4 pr-20 md:pr-24 overflow-hidden ${bgClass}`}
            viewport={{ amount: 0.5 }}
            onViewportEnter={handleViewportEnter}
        >
            <div className="relative md:absolute mt-4 md:mt-0 mb-4 md:mb-0 md:top-20 md:left-20 border-2 border-gray-500 bg-gray-800 text-gray-300 font-mono text-xl py-2 px-6 rounded-sm shadow-[inset_0px_0px_10px_rgba(0,0,0,0.8),5px_5px_15px_rgba(0,0,0,0.5)] flex items-center gap-4 z-20 self-start md:self-auto">
                <div className="w-2 h-2 rounded-full bg-gray-400 shadow-inner"></div>
                <span className="tracking-widest font-bold">ROOFTOP</span>
                <div className="w-2 h-2 rounded-full bg-gray-400 shadow-inner"></div>
            </div>

            <div className="absolute inset-0 z-0 opacity-60 bg-[radial-gradient(ellipse_at_top,var(--color-charcoal-700),transparent)] pointer-events-none"></div>

            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                {[...Array(50)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full bg-cream"
                        style={{
                            width: Math.random() * 3 + 'px',
                            height: Math.random() * 3 + 'px',
                            top: Math.random() * 100 + '%',
                            left: Math.random() * 100 + '%',
                        }}
                        animate={{
                            opacity: [0.1, 0.8, 0.1],
                            scale: [0.8, 1.2, 0.8],
                        }}
                        transition={{
                            duration: Math.random() * 4 + 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: Math.random() * 3,
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 text-center flex flex-col items-center">
                <motion.h2
                    className="text-[clamp(2.5rem,8vw,4.5rem)] font-extrabold text-purple-primary mb-8 drop-shadow-[0_0_15px_rgba(168,85,247,0.4)] tracking-tighter"
                    variants={{
                        hidden: { y: 50, opacity: 0 },
                        visible: { y: 0, opacity: 1, transition: { delay: 0.8, type: 'spring' } }
                    }}
                >
                    Let's Connect
                </motion.h2>

                <motion.p
                    className="text-cream opacity-80 text-fluid-p px-2 mb-6 md:mb-16 max-w-xl leading-relaxed font-light"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { delay: 1 } }
                    }}
                >
                    Have a project in mind or want to discuss frontend engineering? Reach out through the channels below.
                </motion.p>

                <div className="flex flex-col md:flex-row gap-8">
                    <motion.a
                        href="mailto:uzamafatima1828@gmail.com"
                        className="flex items-center justify-center gap-4 bg-charcoal-800 hover:bg-charcoal-700 border border-gray-600 px-10 py-5 rounded-sm transition-colors text-cream box-border w-full md:w-auto min-w-50"
                        variants={{
                            hidden: { x: -50, opacity: 0 },
                            visible: { x: 0, opacity: 1, transition: { delay: 1.2, type: 'spring' } }
                        }}
                        whileHover={{ scale: 1.05, borderColor: '#a855f7', boxShadow: "0px 0px 20px rgba(168, 85, 247, 0.3)" }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Mail className="text-purple-primary w-6 h-6" />
                        <span className="font-bold text-xl uppercase tracking-widest">Email</span>
                    </motion.a>

                    <motion.a
                        href="https://linkedin.com/in/uzama-fatima"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-4 bg-charcoal-800 hover:bg-charcoal-700 border border-gray-600 px-10 py-5 rounded-sm transition-colors text-cream box-border w-full md:w-auto min-w-50"
                        variants={{
                            hidden: { x: 50, opacity: 0 },
                            visible: { x: 0, opacity: 1, transition: { delay: 1.4, type: 'spring' } }
                        }}
                        whileHover={{ scale: 1.05, borderColor: '#a855f7', boxShadow: "0px 0px 20px rgba(168, 85, 247, 0.3)" }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Linkedin className="text-purple-primary w-6 h-6" />
                        <span className="font-bold text-xl uppercase tracking-widest">LinkedIn</span>
                    </motion.a>
                </div>
            </div>

        </motion.section>
    );
};

export default ContactFloor;