import React from 'react';

interface BuddyWinScreenProps {
  onPlayAgain: () => void;
}

export const BuddyWinScreen: React.FC<BuddyWinScreenProps> = ({ onPlayAgain }) => {
  return (
    <section className="flex min-h-screen items-center justify-center bg-warm-cream px-4 py-10 text-slate-900">
      <div className="w-full max-w-3xl rounded-[2rem] border border-citrus-orange/20 bg-white/90 p-8 text-center shadow-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-citrus-orange">Match complete</p>
        <h2 className="mt-4 text-4xl font-black uppercase sm:text-5xl">BUDDY WINS!</h2>
        <p className="mt-4 text-xl font-semibold">Better luck next time!</p>
        <div className="mt-6 rounded-[1.5rem] border border-citrus-orange/30 bg-citrus-orange/10 p-6 text-sm text-slate-700">
          Buddy is still ready for another round. Keep your hand steady and try again.
        </div>
        <button type="button" onClick={onPlayAgain} className="mt-8 rounded-full bg-citrus-orange px-7 py-3 text-lg font-black uppercase tracking-[0.2em] text-white shadow-lg">Play Again</button>
      </div>
    </section>
  );
};
