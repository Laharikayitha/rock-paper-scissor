import type { FC } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CameraView } from '../components/CameraView';
import { CountdownOverlay } from '../components/CountdownOverlay';
import { DetectionPrompt } from '../components/DetectionPrompt';
import { MoveReveal } from '../components/MoveReveal';
import { ScoreHUD } from '../components/ScoreHUD';
import type { GameState, Move } from '../game/gameTypes';
import { AudioManager } from '../audio/AudioManager';

interface GameScreenProps {
  state: GameState;
  onStartMatch: () => void;
  onPlayAgain: () => void;
  onCaptureMove: (move: Move | null) => void;
  onPhaseAdvance: () => void;
  onSetError: (message: string) => void;
}

export const GameScreen: FC<GameScreenProps> = ({ state, onStartMatch, onPlayAgain, onCaptureMove, onPhaseAdvance, onSetError }) => {
  const [countdown, setCountdown] = useState(3);
  const [helpOpen, setHelpOpen] = useState(false);
  const [cameraStatus, setCameraStatus] = useState('Camera ready');
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioManagerRef = useRef<AudioManager | null>(null);

  if (!audioManagerRef.current) {
    audioManagerRef.current = new AudioManager('/');
  }

  useEffect(() => {
    void audioManagerRef.current?.unlock();
  }, []);

  useEffect(() => {
    if (state.currentState === 'matchIntro') {
      void audioManagerRef.current?.play('introduction');
    }
  }, [state.currentState]);

  useEffect(() => {
    if (state.currentState === 'countdown' && state.buddyMove === null) {
      setCountdown(3);
      const timer = window.setInterval(() => {
        setCountdown((previous) => {
          if (previous <= 1) {
            window.clearInterval(timer);
            return 0;
          }
          return previous - 1;
        });
      }, 900);
      return () => window.clearInterval(timer);
    }
  }, [state.currentState, state.buddyMove]);

  useEffect(() => {
    if (state.currentState === 'countdown') {
      void audioManagerRef.current?.play('countdown3');
    }
  }, [state.currentState]);

  useEffect(() => {
    if (state.currentState === 'reveal') {
      const label = state.roundResult === 'playerWin' ? 'YOU WIN THIS ROUND!' : state.roundResult === 'buddyWin' ? 'BUDDY WINS THIS ROUND!' : 'IT\'S A DRAW!';
      onSetError(label);
    }
  }, [onSetError, state.currentState, state.roundResult]);

  useEffect(() => {
    if (state.currentState === 'cameraReady' || state.currentState === 'waitingForStart') {
      setCameraStatus('Show your hand');
    }
  }, [state.currentState]);

  const statusMessage = useMemo(() => {
    switch (state.currentState) {
      case 'cameraSetup':
        return 'Preparing camera';
      case 'cameraReady':
        return 'Camera ready';
      case 'waitingForStart':
        return 'Hand detected. Start when ready.';
      case 'matchIntro':
        return 'Buddy is introducing the match.';
      case 'roundReady':
        return 'Buddy has committed a move. Hold your pose.';
      case 'countdown':
        return 'Get ready';
      case 'capture':
        return 'Capture your move';
      case 'reveal':
        return 'Reveal';
      case 'roundResult':
        return 'Round result';
      case 'matchResult':
        return 'Match complete';
      case 'reward':
        return 'Reward placeholder';
      default:
        return 'Ready';
    }
  }, [state.currentState]);

  const handleGestureSelection = (move: Move) => {
    onCaptureMove(move);
    window.setTimeout(() => onPhaseAdvance(), 250);
  };

  const handleStart = () => {
    if (state.currentState === 'idle' || state.currentState === 'cameraReady' || state.currentState === 'waitingForStart') {
      onStartMatch();
    }
  };

  return (
    <div className="min-h-screen bg-warm-cream p-4 text-slate-900 md:p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-4">
        <div className="flex items-center justify-between gap-3 rounded-full border border-black/10 bg-white/75 px-4 py-3 shadow-sm backdrop-blur">
          <div className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-700">Nutri Delight</div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setHelpOpen((value) => !value)} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold">Help</button>
            <button type="button" onClick={handleStart} className="rounded-full bg-brand-green px-4 py-2 text-sm font-semibold text-white">Start Game</button>
          </div>
        </div>
        <ScoreHUD playerScore={state.playerScore} buddyScore={state.buddyScore} roundNumber={state.roundNumber} />
        <div className="relative overflow-hidden rounded-[2rem] border border-white/40 bg-gradient-to-br from-brand-green/10 via-white to-citrus-orange/15 p-3 shadow-2xl md:p-4">
          <CameraView videoRef={videoRef} status={cameraStatus} isActive={state.currentState !== 'idle'} />
          <CountdownOverlay value={countdown} visible={state.currentState === 'countdown'} />
          <MoveReveal playerMove={state.playerMove} buddyMove={state.buddyMove} resultLabel={state.roundResult === 'playerWin' ? 'YOU WIN THIS ROUND!' : state.roundResult === 'buddyWin' ? 'BUDDY WINS THIS ROUND!' : state.roundResult === 'draw' ? 'IT\'S A DRAW!' : null} />
          <div className="absolute left-4 top-4 max-w-[16rem] rounded-2xl border border-white/40 bg-black/45 p-3 text-sm text-white shadow-lg backdrop-blur">
            <div className="font-black uppercase tracking-[0.2em]">Buddy</div>
            <div className="mt-1 text-sm">{statusMessage}</div>
          </div>
          <div className="absolute bottom-4 right-4 z-30 flex max-w-[14rem] flex-col gap-2 rounded-2xl border border-white/40 bg-black/50 p-3 text-sm text-white shadow-lg backdrop-blur">
            <DetectionPrompt message={statusMessage} />
            <div className="flex gap-2">
              <button type="button" onClick={() => handleGestureSelection('rock')} className="flex-1 rounded-full bg-brand-green px-3 py-2 font-semibold">Rock</button>
              <button type="button" onClick={() => handleGestureSelection('paper')} className="flex-1 rounded-full bg-citrus-orange px-3 py-2 font-semibold">Paper</button>
              <button type="button" onClick={() => handleGestureSelection('scissors')} className="flex-1 rounded-full bg-slate-700 px-3 py-2 font-semibold">Scissors</button>
            </div>
          </div>
        </div>
        {helpOpen ? (
          <div className="rounded-[1.5rem] border border-black/10 bg-white/90 p-5 shadow-xl">
            <h3 className="text-xl font-black uppercase tracking-[0.2em]">How to play</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>• First to 2 wins the match.</li>
              <li>• Rock: closed fist.</li>
              <li>• Paper: open palm.</li>
              <li>• Scissors: index and middle fingers extended.</li>
              <li>• Supported voice phrases: Start the game, Start game, Let’s play.</li>
              <li>• Manual Start Game is always available.</li>
            </ul>
          </div>
        ) : null}
        {state.currentState === 'matchResult' ? (
          <div className="rounded-[1.5rem] border border-brand-green/20 bg-white/90 p-5 shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-green">Match complete</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <button type="button" onClick={onPlayAgain} className="rounded-full bg-brand-green px-5 py-3 font-semibold text-white">Play Again</button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
