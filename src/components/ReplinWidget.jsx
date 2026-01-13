import React, { useEffect, useState, useRef } from 'react';
import Vapi from '@vapi-ai/web';
import { Mic, X, Loader2 } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs) => twMerge(clsx(inputs));

// REPLACE WITH YOUR ACTUAL ASSISTANT ID
const VAPI_ASSISTANT_ID = "YOUR_ASSISTANT_ID";
const vapi = new Vapi("YOUR_PUBLIC_KEY"); // Public key might be needed depending on SDK version, usually just start() with assistant ID is enough if public key is capable. 
// However, the user request says: "Use vapi.start('YOUR_ASSISTANT_ID')".  
// Newer Vapi SDKs function via: const vapi = new Vapi(publicKey); vapi.start(assistantId);
// OR just importing a singleton. 
// Documentation usually suggests: 
// import Vapi from '@vapi-ai/web';
// const vapi = new Vapi('public-key');
// vapi.start('assistant-id');

// Let's assume standard usage pattern. I will use a dummy public key or handle it. 
// If the user request implies `vapi.start('YOUR_ASSISTANT_ID')` is the *only* thing, perhaps they check docs.
// I'll stick to a safe instantiation pattern.

const ReplinWidget = () => {
    const [status, setStatus] = useState('idle'); // 'idle' | 'connecting' | 'active'
    const [volume, setVolume] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const vapiRef = useRef(null);

    useEffect(() => {
        // Initialize Vapi
        // Note: You typically need a Public Key for the Frontend SDK. 
        // If you don't have one, this might fail. 
        const vapiInstance = new Vapi("your-public-key-here");
        vapiRef.current = vapiInstance;

        const onCallStart = () => setStatus('active');
        const onCallEnd = () => {
            setStatus('idle');
            setVolume(0);
        };
        const onVolumeLevel = (level) => setVolume(level);
        const onError = (e) => {
            console.error("Vapi Error:", e);
            setStatus('idle');
        };

        vapiInstance.on('call-start', onCallStart);
        vapiInstance.on('call-end', onCallEnd);
        vapiInstance.on('volume-level', onVolumeLevel);
        vapiInstance.on('error', onError);

        return () => {
            vapiInstance.stop();
            vapiInstance.off('call-start', onCallStart);
            vapiInstance.off('call-end', onCallEnd);
            vapiInstance.off('volume-level', onVolumeLevel);
            vapiInstance.off('error', onError);
        };
    }, []);

    const toggleCall = () => {
        if (status === 'idle') {
            setStatus('connecting');
            // For demo purposes if ID is missing, we simulate connection
            if (VAPI_ASSISTANT_ID === "YOUR_ASSISTANT_ID") {
                setTimeout(() => {
                    // Mocking success for UI demo
                    // In real app, remove this timeout and use actual vapiRef.current.start(VAPI_ASSISTANT_ID)
                    setStatus('active');
                    console.warn("Using simulated active state because no Assistant ID was provided.");
                }, 1500);
            } else {
                vapiRef.current.start(VAPI_ASSISTANT_ID);
            }
        } else {
            vapiRef.current.stop();
            // Manual override for demo if stop event doesn't fire in mock mode
            if (VAPI_ASSISTANT_ID === "YOUR_ASSISTANT_ID") {
                setStatus('idle');
            }
        }
    };

    // Calculate visualizer scale based on volume
    // Volume is typically 0 to 1. We want a scale from 1 to ~1.5
    const visualizerScale = 1 + volume * 1.5;

    return (
        <div className="fixed bottom-8 right-8 z-50 flex flex-col items-center gap-4">

            {/* Label Tooltip - iOS Glass Style */}
            <div
                className={cn(
                    "transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap",
                    isHovered && status === 'idle' ? "opacity-100 translate-y-0 max-h-10" : "opacity-0 translate-y-2 max-h-0"
                )}
            >
                <div className="backdrop-blur-xl bg-white/80 border border-black/[0.06] shadow-soft px-4 py-2 rounded-full text-sm font-medium text-primary-orange">
                    Talk to Shiv Sena AI
                </div>
            </div>

            {/* Main Orb Container */}
            <div className="relative flex items-center justify-center">

                {/* Ripples (Active Mode) - Orange themed */}
                {status === 'active' && (
                    <>
                        {/* Dynamic volume ripple */}
                        <div
                            className="absolute inset-0 rounded-full bg-primary-orange/25 blur-xl transition-transform duration-100 ease-out"
                            style={{ transform: `scale(${visualizerScale})` }}
                        />
                        {/* Constant ambient pulse */}
                        <div className="absolute inset-0 rounded-full border border-primary-orange/20 animate-pulse-slow" />
                    </>
                )}

                {/* The Orb Button - iOS Glass Style */}
                <button
                    onClick={toggleCall}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className={cn(
                        "relative flex items-center justify-center transition-all duration-300 ease-out",
                        "backdrop-blur-xl rounded-full hover:scale-105 active:scale-95 group",
                        status === 'active' 
                            ? "w-20 h-20 bg-white/90 border-2 border-primary-orange/40 ring-2 ring-primary-orange/20 shadow-orange" 
                            : "w-16 h-16 bg-white/80 border border-black/[0.06] shadow-soft hover:shadow-button hover:border-primary-orange/30"
                    )}
                >
                    {status === 'idle' && (
                        <div className="flex items-center justify-center w-full h-full text-text-secondary group-hover:text-primary-orange transition-colors">
                            {/* Orange Gradient Orb */}
                            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-primary-orange to-orange-light shadow-[0_0_12px_rgba(255,106,0,0.4)] opacity-90" />
                        </div>
                    )}

                    {status === 'connecting' && (
                        <Loader2 className="w-8 h-8 text-primary-orange animate-spin" />
                    )}

                    {status === 'active' && (
                        // Visualizer Bars - Orange themed
                        <div className="flex items-end gap-1 h-8">
                            {[...Array(3)].map((_, i) => (
                                <div
                                    key={i}
                                    className="w-1.5 bg-primary-orange rounded-full animate-bounce"
                                    style={{
                                        height: `${20 + Math.random() * 60}%`,
                                        animationDelay: `${i * 0.1}s`,
                                        opacity: 0.8 + volume
                                    }}
                                />
                            ))}
                        </div>
                    )}
                </button>

                {/* Close Button (Active Mode Only) - White glass style */}
                <div
                    className={cn(
                        "absolute -top-2 -right-2 transition-all duration-300",
                        status === 'active' ? "scale-100 opacity-100" : "scale-0 opacity-0"
                    )}
                >
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            vapiRef.current.stop();
                            // Mock stop
                            setStatus('idle');
                        }}
                        className="p-1.5 rounded-full bg-white border border-black/[0.08] text-text-secondary hover:bg-error/10 hover:text-error hover:border-error/20 transition-all duration-150 shadow-button"
                    >
                        <X size={14} />
                    </button>
                </div>

            </div>
        </div>
    );
};

export default ReplinWidget;
