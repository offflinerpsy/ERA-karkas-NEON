import React from 'react';
import { Feature } from '../types';

interface NeonCardProps {
  feature: Feature;
}

export const NeonCard: React.FC<NeonCardProps> = ({ feature }) => {
  const { icon: Icon, title, description } = feature;

  // The visual content of the card (shared between main card and reflection)
  const CardContent = () => (
    <div className="flex flex-col items-center justify-start h-full pt-8 px-2 gap-4">
      <div className="relative group mb-2">
        {/* Icon Glow Effect */}
        <div className="absolute inset-0 bg-fuchsia-500 blur-[30px] opacity-30 group-hover:opacity-70 group-hover:blur-[40px] transition-all duration-500 rounded-full"></div>
        <Icon 
          className="relative w-20 h-20 text-transparent transition-transform duration-500 group-hover:scale-110" 
          strokeWidth={1.5}
          style={{ 
            stroke: '#d946ef', // fuchsia-500
            filter: 'drop-shadow(0 0 10px rgba(217, 70, 239, 0.8))'
          }} 
        />
        {/* Inner detail lines for icon style match */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <Icon className="w-20 h-20 stroke-white/40 stroke-[0.5] absolute" />
        </div>
      </div>
      
      <div className="flex flex-col items-center gap-3 text-center w-full">
        <h3 className="text-white font-bold text-2xl leading-none drop-shadow-[0_2px_10px_rgba(255,255,255,0.3)] tracking-wide uppercase">
          {title.split('\n').map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </h3>
        
        <p className="text-gray-400 text-sm leading-relaxed font-medium opacity-80 max-w-[90%]">
          {description}
        </p>
      </div>
    </div>
  );

  return (
    <div className="relative w-full max-w-[300px] mx-auto perspective-1000 group">
      {/* Main Card */}
      <div className="
        relative z-10 
        h-[420px] w-full 
        rounded-[2rem] 
        bg-gradient-to-b from-white/5 to-transparent 
        backdrop-blur-md
        border border-white/10 border-t-white/30 border-b-transparent
        shadow-[0_0_20px_rgba(168,85,247,0.05)]
        hover:shadow-[0_0_50px_rgba(217,70,239,0.25)]
        hover:border-fuchsia-500/40
        transition-all duration-500 ease-out
        overflow-hidden
      ">
        {/* Inner gradient/shine */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/90 z-0"></div>
        
        {/* Hover Highlight Gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-500/0 via-fuchsia-500/0 to-fuchsia-500/0 group-hover:to-fuchsia-500/10 transition-all duration-700 z-1"></div>

        {/* Content Wrapper */}
        <div className="relative z-10 h-full p-4">
          <CardContent />
        </div>
        
        {/* Glass Reflection Shine (Top Left) */}
        <div className="absolute -left-10 -top-10 w-48 h-48 bg-white/5 blur-3xl rounded-full pointer-events-none group-hover:bg-fuchsia-500/10 transition-colors duration-500"></div>
      </div>

      {/* Reflection Effect */}
      <div className="
        absolute top-[98%] left-0 w-full h-[420px] 
        scale-y-[-1] opacity-20 mask-gradient-b pointer-events-none z-0
        blur-[3px] group-hover:opacity-30 transition-opacity duration-500
      ">
        <div className="
          h-full w-full 
          rounded-[2rem] 
          bg-gradient-to-b from-white/10 to-transparent 
          border border-white/20
        ">
           <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
           <div className="relative h-full p-4">
             <CardContent />
           </div>
        </div>
      </div>
    </div>
  );
};