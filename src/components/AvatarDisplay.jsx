import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Balasaheb Thackeray as agent avatar
import agentAvatar from '../assets/agent_avatar.png';

const AvatarDisplay = ({ activeSpeaker, status }) => {

    // Agent avatar (Balasaheb) ONLY when agent speaks
    // User avatar shown otherwise
    const IMAGES = {
        user: "https://api.dicebear.com/7.x/avataaars/svg?seed=Caller&backgroundColor=ffdfbf",
        agent: agentAvatar
    };

    // Determine which image to show - Agent ONLY when speaking
    let imageSrc = IMAGES.user;
    let borderColor = "border-[#FF9933]/30";
    let glowStyle = "";

    if (status === 'connecting') {
        imageSrc = IMAGES.agent; // Show Balasaheb when connecting
        borderColor = "border-[#FF9933]/50";
        glowStyle = "shadow-[0_0_30px_rgba(255,153,51,0.25)]";
    } else if (status === 'active') {
        if (activeSpeaker === 'agent') {
            // ONLY show Balasaheb when agent is speaking
            imageSrc = IMAGES.agent;
            borderColor = "border-[#FF9933]";
            glowStyle = "shadow-[0_0_40px_rgba(255,153,51,0.35)]";
        } else if (activeSpeaker === 'user') {
            // User speaking
            imageSrc = IMAGES.user;
            borderColor = "border-[#34C759]";
            glowStyle = "shadow-[0_0_30px_rgba(52,199,89,0.3)]";
        } else {
            // Listening state - show user
            imageSrc = IMAGES.user;
            borderColor = "border-[#FF9933]/40";
            glowStyle = "shadow-[0_8px_24px_rgba(0,0,0,0.1)]";
        }
    }

    return (
        <div className="relative w-[140px] h-[140px] flex items-center justify-center">
            <AnimatePresence mode="wait">
                <motion.div
                    key={imageSrc}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className={`w-full h-full rounded-full border-[3px] ${borderColor} ${glowStyle}
                               overflow-hidden bg-white/80 backdrop-blur-[20px] relative z-10`}
                >
                    <img 
                        src={imageSrc} 
                        alt={activeSpeaker === 'agent' ? 'Shiv Sena AI' : 'You'} 
                        className="w-full h-full object-cover" 
                    />
                </motion.div>
            </AnimatePresence>

            {/* Connecting Spinner */}
            {status === 'connecting' && (
                <motion.div 
                    className="absolute inset-[-8px] rounded-full border-t-[3px] border-[#FF9933] z-0"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
            )}

            {/* Pulse ring when agent speaking */}
            {status === 'active' && activeSpeaker === 'agent' && (
                <motion.div
                    className="absolute inset-[-6px] rounded-full border-2 border-[#FF9933]/50 z-0"
                    animate={{ scale: [1, 1.12, 1], opacity: [0.7, 0.2, 0.7] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                />
            )}

            {/* Pulse ring when user speaking */}
            {status === 'active' && activeSpeaker === 'user' && (
                <motion.div
                    className="absolute inset-[-6px] rounded-full border-2 border-[#34C759]/50 z-0"
                    animate={{ scale: [1, 1.12, 1], opacity: [0.7, 0.2, 0.7] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                />
            )}
        </div>
    );
};

export default AvatarDisplay;
