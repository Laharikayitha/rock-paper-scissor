import React from 'react';

interface DetectionPromptProps {
  message: string;
}

export const DetectionPrompt: React.FC<DetectionPromptProps> = ({ message }) => {
  return (
    <div className="rounded-2xl border border-white/30 bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700 shadow-lg backdrop-blur">
      {message}
    </div>
  );
};
