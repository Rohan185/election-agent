import React from 'react';
import { motion } from 'framer-motion';

const AudioWaveform = ({ isActive, volume }) => {
    return (
        <div className="flex items-center justify-center gap-[6px] h-full w-full">
            {[...Array(7)].map((_, i) => (
                <Bar key={i} index={i} isActive={isActive} volume={volume} />
            ))}
        </div>
    );
};

const Bar = ({ isActive, volume, index }) => {
    const isAnimating = isActive && volume > 0;
    const baseHeight = 8;
    const maxHeight = 40;

    return (
        <motion.div
            className="w-[4px] rounded-full bg-[#FF9933]"
            style={{
                boxShadow: isAnimating ? '0 0 10px rgba(255,153,51,0.5)' : 'none'
            }}
            animate={isAnimating ? {
                height: [baseHeight, baseHeight + (volume * maxHeight * (0.8 + Math.random() * 0.4)), baseHeight],
            } : {
                height: baseHeight
            }}
            transition={isAnimating ? {
                duration: 0.35,
                repeat: Infinity,
                repeatType: "reverse",
                delay: index * 0.04,
                ease: "easeInOut"
            } : { duration: 0.2 }}
        />
    );
};

export default AudioWaveform;
