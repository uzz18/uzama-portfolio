import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const ElevatorShaft = ({ activeFloor, totalFloors }) => {
    const floorLabels = ['G', '1', '2', '3', 'R'];
    const floorIds = ['floor-0', 'floor-1', 'floor-2', 'floor-3', 'floor-4', 'floor-5'];

    const [labelPositions, setLabelPositions] = useState(
        floorLabels.map((_, i) => (i / (floorLabels.length - 1)) * 100)
    );

    useEffect(() => {
        const calculatePositions = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (totalHeight <= 0) return;

            const positions = floorIds.map((id) => {
                const el = document.getElementById(id);
                if (!el) return null;
                const sectionTop = el.offsetTop;
                const scrollFraction = sectionTop / totalHeight;
                return scrollFraction * 100;
            });

            const validPositions = positions.map((p) => (p !== null ? Math.min(Math.max(p, 0), 100) : 0));
            setLabelPositions(validPositions);
        };

        calculatePositions();
        window.addEventListener('resize', calculatePositions);
        return () => window.removeEventListener('resize', calculatePositions);
    }, []);

    const elevatorBottomPercent = labelPositions[activeFloor] ?? (activeFloor / (totalFloors - 1)) * 100;

    return (
        <div className="fixed right-0 top-0 bottom-0 w-16 md:w-24 bg-black border-l-4 border-purple-primary z-50 flex flex-col items-center justify-between py-10 shadow-[-10px_0_30px_rgba(0,0,0,0.8)]">

            <div className="absolute top-10 bottom-10 w-2 bg-charcoal-800 left-1/2 -translate-x-1/2 z-0"></div>

            {floorLabels.map((label, idx) => {
                const posPercent = labelPositions[idx];
                const isActive = activeFloor === idx;
                return (
                    <div
                        key={label}
                        className={`absolute text-[10px] md:text-xs font-mono font-bold left-2 md:left-4 z-0 transition-colors duration-300 ${isActive
                            ? 'text-purple-primary drop-shadow-[0_0_6px_rgba(168,85,247,0.9)] scale-110'
                            : 'text-gray-600'
                            }`}
                        style={{
                            bottom: `calc(10% + ${posPercent * 0.8}%)`,
                            transform: 'translateY(50%)',
                        }}
                    >
                        {label}
                    </div>
                );
            })}

            <div className="relative z-10 w-full h-full my-10 bg-transparent overflow-hidden">
                <motion.div
                    className="absolute w-12 h-16 md:w-16 md:h-20 bg-charcoal-700 border-2 border-purple-primary left-1/2 -translate-x-1/2 rounded shadow-[0_0_15px_rgba(168,85,247,0.5)] flex items-center justify-center"
                    animate={{
                        bottom: `${elevatorBottomPercent * 0.8}%`,
                        y: [0, -4, 0],
                    }}
                    transition={{
                        bottom: { type: "spring", stiffness: 50, damping: 20 },
                        y: { repeat: Infinity, duration: 1.5, ease: "easeInOut" }
                    }}
                >
                    <div className="w-8 h-12 md:w-10 md:h-14 bg-purple-primary/20 shadow-[inset_0_0_20px_rgba(168,85,247,0.8)] rounded-sm"></div>
                </motion.div>
            </div>

        </div>
    );
};

export default ElevatorShaft;
