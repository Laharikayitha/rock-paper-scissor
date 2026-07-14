import React from 'react';

interface DetectionPromptProps {
  message: string;
  gesture?: string | null;
}

export const DetectionPrompt: React.FC<DetectionPromptProps> = ({ message, gesture }) => {
  return (
    <div className="rounded-2xl border border-white/30 bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700 shadow-lg backdrop-blur">
      <div>{message}</div>
      {gesture ? (
        <div className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-brand-green">
          Detected: {gesture}
        </div>
      ) : null}
    </div>
  );
};
