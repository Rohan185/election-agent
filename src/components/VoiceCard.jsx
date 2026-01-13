import React, { useEffect, useState, useRef } from 'react';
import Vapi from '@vapi-ai/web';
import { Phone, PhoneOff, Volume2, MicOff, Video, MoreHorizontal, Grid3X3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import agentAvatar from '../assets/agent_avatar.png';

const VAPI_PUBLIC_KEY = "1004fe4f-16f4-4853-9236-0cc95ae6d086";
const VAPI_ASSISTANT_ID = "da9728f7-a2d0-469f-b2b0-684aa25e44e6";

// Saffron orange from logo
const SAFFRON = '#FF9933';
const PHONE_NUMBER = '+91 (XXX) XXX-XXXX';

// Background gradients for smooth transition: Saffron → White
const BACKGROUNDS = {
    incoming: `linear-gradient(180deg, ${SAFFRON} 0%, #F5A623 30%, #E8912D 60%, #D4802A 100%)`,
    connecting: `linear-gradient(180deg, ${SAFFRON} 0%, #F5B041 25%, #E8D5B7 50%, #F5F5F7 100%)`,
    active: `linear-gradient(180deg, #F5F5F7 0%, #FAFAFA 50%, #FFFFFF 100%)`
};

const VoiceCard = () => {
    const [callState, setCallState] = useState('incoming');
    const [activeSpeaker, setActiveSpeaker] = useState('none');
    const [volumeLevel, setVolumeLevel] = useState(0);
    const [isMuted, setIsMuted] = useState(false);
    const [callDuration, setCallDuration] = useState(0);

    const vapiRef = useRef(null);
    const timerRef = useRef(null);

    useEffect(() => {
        const vapi = new Vapi(VAPI_PUBLIC_KEY);
        vapiRef.current = vapi;

        const onCallStart = () => {
            setCallState('active');
            setActiveSpeaker('none');
            timerRef.current = setInterval(() => setCallDuration(prev => prev + 1), 1000);
        };

        const onCallEnd = () => {
            setCallState('incoming');
            setActiveSpeaker('none');
            setVolumeLevel(0);
            setCallDuration(0);
            if (timerRef.current) clearInterval(timerRef.current);
        };

        const onSpeechStart = () => setActiveSpeaker('agent');
        const onSpeechEnd = () => setActiveSpeaker('none');
        const onVolumeLevel = (level) => setVolumeLevel(level);

        const onError = (e) => {
            console.error("Vapi Error:", e);
            setCallState('incoming');
            if (timerRef.current) clearInterval(timerRef.current);
        };

        vapi.on('call-start', onCallStart);
        vapi.on('call-end', onCallEnd);
        vapi.on('speech-start', onSpeechStart);
        vapi.on('speech-end', onSpeechEnd);
        vapi.on('volume-level', onVolumeLevel);
        vapi.on('error', onError);

        return () => {
            vapi.stop();
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    const acceptCall = () => {
        setCallState('connecting');
        vapiRef.current?.start(VAPI_ASSISTANT_ID);
    };

    const declineCall = () => setCallState('incoming');
    const endCall = () => vapiRef.current?.stop();
    const toggleMute = () => { setIsMuted(!isMuted); vapiRef.current?.setMuted(!isMuted); };

    const formatDuration = (s) => `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;

    // iOS Call Control Button - adapts to light/dark background
    const CallControl = ({ icon: Icon, label, onClick, active = false, lightBg = false }) => (
        <button onClick={onClick} className="flex flex-col items-center gap-1">
            <div className={`w-[52px] h-[52px] rounded-full flex items-center justify-center backdrop-blur-xl transition-all duration-300
                ${active ? (lightBg ? 'bg-[#007AFF]' : 'bg-white') : (lightBg ? 'bg-black/10' : 'bg-white/20')}`}>
                <Icon size={22} className={active ? 'text-white' : (lightBg ? 'text-gray-700' : 'text-white')} />
            </div>
            <span className={`text-[10px] font-medium ${lightBg ? 'text-gray-700' : 'text-white/90'}`}>{label}</span>
        </button>
    );

    // Dynamic text color based on call state
    const isLightBg = callState === 'active';
    const textColor = isLightBg ? 'text-gray-800' : 'text-white';
    const textColorMuted = isLightBg ? 'text-gray-500' : 'text-white/80';

    return (
        <div className="w-full h-full relative overflow-hidden" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif' }}>
            
            {/* Animated Background - Smooth transition between states */}
            <motion.div
                className="absolute inset-0"
                animate={{
                    background: BACKGROUNDS[callState]
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
            />

            {/* Content Layer */}
            <div className="relative w-full h-full flex flex-col">
                
                {/* iOS Status Bar - At Dynamic Island level */}
                <motion.div 
                    className="flex justify-between items-center px-5 pt-[12px]"
                    animate={{ color: isLightBg ? '#1C1C1E' : '#FFFFFF' }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Left side - Time */}
                    <div className="flex items-center gap-1 min-w-[60px]">
                        <span className="text-[15px] font-semibold tracking-tight">9:41</span>
                    </div>
                    
                    {/* Center - Space for Dynamic Island (handled by App.jsx) */}
                    <div className="flex-1" />
                    
                    {/* Right side - Signal, WiFi, Battery */}
                    <div className="flex items-center gap-[5px] min-w-[68px] justify-end">
                        {/* Signal Bars */}
                        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
                            <rect x="0" y="9" width="3" height="3" rx="0.5"/>
                            <rect x="4.5" y="6" width="3" height="6" rx="0.5"/>
                            <rect x="9" y="3" width="3" height="9" rx="0.5"/>
                            <rect x="13.5" y="0" width="3" height="12" rx="0.5"/>
                        </svg>
                        {/* WiFi */}
                        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
                            <path d="M8 9.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3z"/>
                            <path d="M4.5 7.5c1-.8 2.2-1.2 3.5-1.2s2.5.4 3.5 1.2" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                            <path d="M2 4.5c1.7-1.4 3.8-2.2 6-2.2s4.3.8 6 2.2" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                        </svg>
                        {/* Battery */}
                        <div className="flex items-center gap-[2px]">
                            <svg width="25" height="12" viewBox="0 0 25 12">
                                <rect x="0" y="0.5" width="22" height="11" rx="2.5" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.4"/>
                                <rect x="2" y="2.5" width="18" height="7" rx="1.5" fill="currentColor"/>
                                <path d="M23 3.5v5c1.1 0 2-.9 2-2v-1c0-1.1-.9-2-2-2z" fill="currentColor" opacity="0.5"/>
                            </svg>
                        </div>
                    </div>
                </motion.div>

                {/* INCOMING STATE */}
                <AnimatePresence mode="wait">
                    {callState === 'incoming' && (
                        <motion.div
                            key="incoming-content"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="flex-1 flex flex-col"
                        >
                            {/* Caller Info */}
                            <div className="flex-1 flex flex-col items-center justify-center -mt-6">
                                <motion.p 
                                    className="text-white/80 text-[13px] font-medium tracking-wide mb-1"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.1 }}
                                >
                                    incoming
                                </motion.p>
                                <motion.h1 
                                    className="text-white text-[30px] font-light tracking-tight"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.15 }}
                                >
                                    {PHONE_NUMBER}
                                </motion.h1>
                            </div>

                            {/* Middle Actions */}
                            <motion.div 
                                className="flex justify-center gap-14 mb-6"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <button className="flex flex-col items-center gap-1">
                                    <div className="w-[52px] h-[52px] rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"/></svg>
                                    </div>
                                    <span className="text-white/80 text-[10px] font-medium">Message</span>
                                </button>
                                <button className="flex flex-col items-center gap-1">
                                    <div className="w-[52px] h-[52px] rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
                                    </div>
                                    <span className="text-white/80 text-[10px] font-medium">Voicemail</span>
                                </button>
                            </motion.div>

                            {/* Accept/Decline Buttons */}
                            <motion.div 
                                className="flex justify-center gap-16 pb-10"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.25 }}
                            >
                                <button onClick={declineCall} className="flex flex-col items-center gap-2">
                                    <div className="w-[62px] h-[62px] rounded-full bg-[#FF3B30] flex items-center justify-center shadow-lg">
                                        <PhoneOff size={28} className="text-white" />
                                    </div>
                                    <span className="text-white/90 text-[11px] font-medium">Decline</span>
                                </button>
                                <button onClick={acceptCall} className="flex flex-col items-center gap-2">
                                    <div className="w-[62px] h-[62px] rounded-full bg-[#34C759] flex items-center justify-center shadow-lg">
                                        <Phone size={28} className="text-white" />
                                    </div>
                                    <span className="text-white/90 text-[11px] font-medium">Accept</span>
                                </button>
                            </motion.div>
                        </motion.div>
                    )}

                    {/* CONNECTING STATE */}
                    {callState === 'connecting' && (
                        <motion.div
                            key="connecting-content"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="flex-1 flex flex-col"
                        >
                            {/* Caller Info */}
                            <div className="flex-1 flex flex-col items-center justify-center gap-3">
                                <motion.p 
                                    className="text-white/80 text-[13px] font-medium"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    connecting
                                </motion.p>
                                <motion.h1 
                                    className="text-white text-[28px] font-light"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                >
                                    {PHONE_NUMBER}
                                </motion.h1>
                                
                                {/* Pulsing Ring */}
                                <motion.div 
                                    className="w-[80px] h-[80px] rounded-full border-2 border-white/40 mt-6"
                                    animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.2, 0.6] }}
                                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                                />
                            </div>

                            {/* End Button */}
                            <motion.div 
                                className="flex justify-center pb-12"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <button onClick={endCall} className="flex flex-col items-center gap-2">
                                    <div className="w-[62px] h-[62px] rounded-full bg-[#FF3B30] flex items-center justify-center shadow-lg">
                                        <PhoneOff size={28} className="text-white" />
                                    </div>
                                    <span className="text-white/90 text-[11px] font-medium">End</span>
                                </button>
                            </motion.div>
                        </motion.div>
                    )}

                    {/* ACTIVE CALL STATE - White background with dark text */}
                    {callState === 'active' && (
                        <motion.div
                            key="active-content"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="flex-1 flex flex-col mt-8"
                        >
                            {/* Caller Info with Timer */}
                            <div className="text-center mt-2">
                                <p className="text-gray-500 text-[13px] font-medium">{formatDuration(callDuration)}</p>
                                <h1 className="text-gray-800 text-[28px] font-light mt-0.5">{PHONE_NUMBER}</h1>
                            </div>

                            {/* Center - Small Avatar when speaking */}
                            <div className="flex-1 flex items-center justify-center">
                                <AnimatePresence>
                                    {activeSpeaker === 'agent' && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                            transition={{ duration: 0.3 }}
                                            className="relative"
                                        >
                                            <div className="w-[80px] h-[80px] rounded-full overflow-hidden border-2 border-[#FF9933] shadow-xl">
                                                <img src={agentAvatar} alt="Agent" className="w-full h-full object-cover" />
                                            </div>
                                            <motion.div
                                                className="absolute -inset-2 rounded-full border-2 border-[#FF9933]/40"
                                                animate={{ scale: [1, 1.12, 1], opacity: [0.6, 0.2, 0.6] }}
                                                transition={{ duration: 1, repeat: Infinity }}
                                            />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* iOS Call Controls Grid - Light background style */}
                            <motion.div 
                                className="px-6 pb-6"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <div className="grid grid-cols-3 gap-y-4 gap-x-4 justify-items-center mb-5">
                                    <CallControl icon={Volume2} label="Speaker" onClick={() => {}} lightBg={true} />
                                    <CallControl icon={Video} label="FaceTime" onClick={() => {}} lightBg={true} />
                                    <CallControl icon={MicOff} label="Mute" onClick={toggleMute} active={isMuted} lightBg={true} />
                                    <CallControl icon={MoreHorizontal} label="Add" onClick={() => {}} lightBg={true} />
                                    
                                    {/* End Call Button */}
                                    <button onClick={endCall} className="flex flex-col items-center gap-1">
                                        <div className="w-[52px] h-[52px] rounded-full bg-[#FF3B30] flex items-center justify-center shadow-md">
                                            <PhoneOff size={22} className="text-white" />
                                        </div>
                                        <span className="text-gray-700 text-[10px] font-medium">End</span>
                                    </button>
                                    
                                    <CallControl icon={Grid3X3} label="Keypad" onClick={() => {}} lightBg={true} />
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default VoiceCard;
