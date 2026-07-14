import React from 'react';

interface CountdownOverlayProps {
  value: string | number;
  visible: boolean;
}

export const CountdownOverlay: React.FC<CountdownOverlayProps> = ({ value, visible }) => {
  if (!visible) {
    return null;
  }

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center rounded-[2rem] bg-black/25 backdrop-blur-[2px]">
      <div className="rounded-full border border-white/30 bg-white/80 px-10 py-8 text-7xl font-black text-slate-900 shadow-2xl md:text-8xl">
        {value}
      </div>
    </div>
  );
};
