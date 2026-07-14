import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
  voiceStatus: string;
  onVoiceStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart, voiceStatus, onVoiceStart }) => {
  return (
    <section className="flex min-h-screen items-center justify-center bg-warm-cream px-4 py-10 text-slate-800">
      <div className="w-full max-w-5xl rounded-[2rem] border border-black/10 bg-white/80 p-6 shadow-2xl backdrop-blur md:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="text-left">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-brand-green">Nutri Delight</p>
            <h1 className="text-4xl font-black uppercase leading-tight text-slate-900 sm:text-5xl">Virtual Rock Paper Scissors</h1>
            <p className="mt-4 max-w-xl text-lg text-slate-600">Play against Buddy, beat the countdown, and win a playful reward placeholder.</p>
            <ul className="mt-6 space-y-3 text-sm font-medium text-slate-700">
              <li>• Show your hand clearly in front of the camera.</li>
              <li>• First to 2 wins the match.</li>
              <li>• Voice start is supported on compatible browsers.</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={onStart} className="rounded-full bg-brand-green px-6 py-3 text-lg font-black uppercase tracking-[0.2em] text-white shadow-lg transition hover:scale-[1.02]">Start Game</button>
              <button type="button" onClick={onVoiceStart} className="rounded-full border border-brand-green/20 bg-white px-6 py-3 text-lg font-semibold text-brand-green shadow-sm">Voice Start</button>
            </div>
            <p className="mt-4 text-sm text-slate-500">Voice status: {voiceStatus}</p>
          </div>
          <div className="rounded-[2rem] border border-citrus-orange/30 bg-gradient-to-br from-citrus-orange/15 to-brand-green/10 p-6 text-center">
            <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-full border-4 border-white bg-white/80 text-6xl shadow-xl">🧑‍🍳</div>
            <p className="mt-5 text-lg font-black uppercase tracking-[0.2em] text-slate-900">Buddy is ready</p>
            <p className="mt-2 text-sm text-slate-600">Tap Start Game or say “Start the game”.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
