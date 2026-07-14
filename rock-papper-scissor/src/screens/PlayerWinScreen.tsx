import React from 'react';

interface PlayerWinScreenProps {
  onPlayAgain: () => void;
}

export const PlayerWinScreen: React.FC<PlayerWinScreenProps> = ({ onPlayAgain }) => {
  return (
    <section className="flex min-h-screen items-center justify-center bg-warm-cream px-4 py-10 text-slate-900">
      <div className="w-full max-w-3xl rounded-[2rem] border border-brand-green/20 bg-white/90 p-8 text-center shadow-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-green">Reward Placeholder</p>
        <h2 className="mt-4 text-4xl font-black uppercase sm:text-5xl">YOU WIN!</h2>
        <p className="mt-4 text-xl font-semibold">YOU WON A REWARD!</p>
        <div className="mt-6 rounded-[1.5rem] border border-dashed border-brand-green/40 bg-brand-green/10 p-6 text-left text-slate-700">
          <p className="font-black uppercase tracking-[0.2em] text-brand-green">Generic reward placeholder</p>
          <p className="mt-2 text-sm">A future seller integration can replace this placeholder with a real reward experience. No coupon, QR, or inventory logic is included in this MVP.</p>
        </div>
        <button type="button" onClick={onPlayAgain} className="mt-8 rounded-full bg-brand-green px-7 py-3 text-lg font-black uppercase tracking-[0.2em] text-white shadow-lg">Play Again</button>
      </div>
    </section>
  );
};
