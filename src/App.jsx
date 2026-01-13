import React from 'react';
import VoiceCard from './components/VoiceCard';

function App() {
  // iPhone 17 dimensions ratio: 2622x1206 (screen) ≈ 2.17:1 aspect ratio
  // Display size: 300px width → 651px height for screen, plus frame
  
  return (
    <div className="min-h-screen w-full bg-[#F5F5F7] flex items-center justify-center p-4">
      
      {/* iPhone 17 Frame - Correct Aspect Ratio */}
      <div className="relative" style={{ width: '318px', height: '688px' }}>
        
        {/* iPhone Outer Frame - Titanium */}
        <div 
          className="absolute inset-0 rounded-[52px]"
          style={{ 
            background: 'linear-gradient(180deg, #78787C 0%, #5C5C60 20%, #48484A 50%, #3A3A3C 80%, #2C2C2E 100%)',
            boxShadow: `
              0 0 0 1px rgba(255,255,255,0.1),
              0 25px 50px -12px rgba(0,0,0,0.5),
              0 12px 24px -8px rgba(0,0,0,0.4),
              inset 0 1px 1px rgba(255,255,255,0.1)
            `
          }}
        >
          {/* Side Buttons - Left */}
          <div className="absolute left-[-2.5px] top-[120px] w-[3px] h-[28px] rounded-l-sm" 
               style={{ background: 'linear-gradient(180deg, #6C6C70 0%, #48484A 100%)' }} />
          <div className="absolute left-[-2.5px] top-[165px] w-[3px] h-[56px] rounded-l-sm"
               style={{ background: 'linear-gradient(180deg, #6C6C70 0%, #48484A 100%)' }} />
          <div className="absolute left-[-2.5px] top-[235px] w-[3px] h-[56px] rounded-l-sm"
               style={{ background: 'linear-gradient(180deg, #6C6C70 0%, #48484A 100%)' }} />
          
          {/* Side Button - Right (Power) */}
          <div className="absolute right-[-2.5px] top-[180px] w-[3px] h-[80px] rounded-r-sm"
               style={{ background: 'linear-gradient(180deg, #6C6C70 0%, #48484A 100%)' }} />

          {/* Inner Frame Border */}
          <div className="absolute inset-[3px] rounded-[49px] bg-[#1C1C1E]">
            
            {/* Screen Bezel */}
            <div className="absolute inset-[3px] rounded-[46px] overflow-hidden bg-black">
              
              {/* Actual Screen Content */}
              <div className="w-full h-full relative">
                <VoiceCard />
              </div>

              {/* Dynamic Island */}
              <div 
                className="absolute top-[12px] left-1/2 -translate-x-1/2 w-[120px] h-[34px] bg-black rounded-[17px] z-50"
                style={{ boxShadow: 'inset 0 0 2px rgba(255,255,255,0.1)' }}
              >
                {/* Camera */}
                <div className="absolute left-[20px] top-1/2 -translate-y-1/2 w-[10px] h-[10px] rounded-full bg-[#1C1C1E]">
                  <div className="absolute inset-[2px] rounded-full bg-[#0D0D0F]" />
                </div>
                {/* Sensors */}
                <div className="absolute right-[24px] top-1/2 -translate-y-1/2 w-[8px] h-[8px] rounded-full bg-[#151517]" />
              </div>

              {/* Home Indicator */}
              <div className="absolute bottom-[6px] left-1/2 -translate-x-1/2 w-[120px] h-[4px] bg-white/30 rounded-full z-50" />
            </div>
          </div>
        </div>
        
        {/* Frame Highlights */}
        <div className="absolute top-0 left-[20px] right-[20px] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full" />
      </div>

      {/* Brand Footer */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <p className="text-[#8E8E93] text-[10px] tracking-[0.2em] font-medium">POWERED BY VAPI</p>
      </div>
    </div>
  );
}

export default App;
