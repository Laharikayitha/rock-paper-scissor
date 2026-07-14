import React from 'react';

interface MoveRevealProps {
  playerMove: string | null;
  buddyMove: string | null;
  resultLabel: string | null;
}

export const MoveReveal: React.FC<MoveRevealProps> = ({ playerMove, buddyMove, resultLabel }) => {
  return (
    <div className="absolute inset-x-4 bottom-4 z-20 rounded-[1.5rem] border border-white/35 bg-black/60 p-4 text-white shadow-xl backdrop-blur md:inset-x-8 md:bottom-6 md:p-6">
      <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <div className="rounded-2xl bg-brand-green/20 p-3 text-center">
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green">You</div>
          <div className="text-2xl font-black capitalize">{playerMove ?? '—'}</div>
        </div>
        <div className="text-center text-xl font-black uppercase tracking-[0.3em]">Vs</div>
        <div className="rounded-2xl bg-citrus-orange/20 p-3 text-center">
          <div className="text-xs uppercase tracking-[0.25em] text-citrus-orange">Buddy</div>
          <div className="text-2xl font-black capitalize">{buddyMove ?? '—'}</div>
        </div>
      </div>
      {resultLabel ? <div className="mt-3 text-center text-lg font-black uppercase tracking-[0.25em]">{resultLabel}</div> : null}
    </div>
  );
};
