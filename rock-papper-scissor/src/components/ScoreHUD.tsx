import React from 'react';

interface ScoreHUDProps {
  playerScore: number;
  buddyScore: number;
  roundNumber: number;
}

export const ScoreHUD: React.FC<ScoreHUDProps> = ({ playerScore, buddyScore, roundNumber }) => {
  return (
    <div className="flex items-center justify-between rounded-full border border-white/35 bg-black/50 px-4 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white shadow-lg backdrop-blur md:px-6">
      <div className="text-center">
        <div className="text-[0.65rem] text-white/70">You</div>
        <div className="text-2xl text-brand-green">{playerScore}</div>
      </div>
      <div className="text-center">
        <div className="text-[0.65rem] text-white/70">Round</div>
        <div className="text-xl">{roundNumber}</div>
      </div>
      <div className="text-center">
        <div className="text-[0.65rem] text-white/70">Buddy</div>
        <div className="text-2xl text-citrus-orange">{buddyScore}</div>
      </div>
    </div>
  );
};
