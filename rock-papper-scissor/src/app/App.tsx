import { useEffect, useMemo, useReducer } from 'react';
import { gameReducer, initialState } from '../game/gameReducer';
import { GameScreen } from '../screens/GameScreen';
import { WelcomeScreen } from '../screens/WelcomeScreen';
import { PlayerWinScreen } from '../screens/PlayerWinScreen';
import { BuddyWinScreen } from '../screens/BuddyWinScreen';
import { generateBuddyMove } from '../game/gameEngine';
import { useVoiceStart } from '../voice/useVoiceStart';
import { speechSupport } from '../voice/speechSupport';
import './App.css';

function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const voice = useVoiceStart(() => {
    if (state.currentState === 'idle' || state.currentState === 'cameraReady' || state.currentState === 'waitingForStart') {
      dispatch({ type: 'START_MATCH' });
    }
  });

  useEffect(() => {
    if (state.currentState === 'cameraSetup') {
      dispatch({ type: 'CAMERA_SETUP_SUCCESS' });
    }
  }, [state.currentState]);

  useEffect(() => {
    if (state.currentState === 'matchIntro') {
      const timer = window.setTimeout(() => {
        dispatch({ type: 'FINISH_MATCH_INTRO' });
      }, 1200);
      return () => window.clearTimeout(timer);
    }
  }, [state.currentState]);

  useEffect(() => {
    if (state.currentState === 'roundReady' && state.buddyMove === null && state.matchWinner === null) {
      const move = generateBuddyMove();
      dispatch({ type: 'COMMIT_BUDDY_MOVE', payload: { move } });
      const countdownTimer = window.setTimeout(() => {
        dispatch({ type: 'START_COUNTDOWN' });
      }, 400);
      return () => window.clearTimeout(countdownTimer);
    }
  }, [state.currentState, state.buddyMove, state.matchWinner]);

  useEffect(() => {
    if (state.currentState === 'countdown') {
      const timer = window.setTimeout(() => {
        dispatch({ type: 'START_CAPTURE' });
      }, 1400);
      return () => window.clearTimeout(timer);
    }
  }, [state.currentState]);

  useEffect(() => {
    if (state.currentState === 'capture') {
      const timer = window.setTimeout(() => {
        dispatch({ type: 'CAPTURE_PLAYER_MOVE', payload: { move: 'rock' } });
      }, 300);
      return () => window.clearTimeout(timer);
    }
  }, [state.currentState]);

  useEffect(() => {
    if (state.currentState === 'reveal') {
      const timer = window.setTimeout(() => {
        dispatch({ type: 'RESOLVE_ROUND' });
      }, 1200);
      return () => window.clearTimeout(timer);
    }
  }, [state.currentState]);

  useEffect(() => {
    if (state.currentState === 'roundResult') {
      const timer = window.setTimeout(() => {
        dispatch({ type: 'PREPARE_ROUND' });
      }, 1200);
      return () => window.clearTimeout(timer);
    }
  }, [state.currentState]);

  const voiceStatus = useMemo(() => {
    if (!speechSupport.isSupported()) {
      return 'Voice unavailable';
    }
    if (voice.isListening) {
      return 'Listening';
    }
    return 'Voice ready';
  }, [voice.isListening]);

  const handleStartMatch = () => {
    dispatch({ type: 'INITIALIZE_CAMERA' });
    window.setTimeout(() => {
      dispatch({ type: 'CAMERA_SETUP_SUCCESS' });
      window.setTimeout(() => {
        dispatch({ type: 'SET_HAND_DETECTION', payload: { hasHand: true } });
        window.setTimeout(() => {
          dispatch({ type: 'START_MATCH' });
        }, 300);
      }, 400);
    }, 300);
  };

  const handlePlayAgain = () => {
    dispatch({ type: 'PLAY_AGAIN' });
    window.setTimeout(() => {
      dispatch({ type: 'START_MATCH' });
    }, 200);
  };

  const handleCaptureMove = (move: 'rock' | 'paper' | 'scissors' | null) => {
    dispatch({ type: 'CAPTURE_PLAYER_MOVE', payload: { move } });
  };

  const handlePhaseAdvance = () => {
    dispatch({ type: 'RESOLVE_ROUND' });
  };

  const handleSetError = () => undefined;

  if (state.currentState === 'reward') {
    return <PlayerWinScreen onPlayAgain={handlePlayAgain} />;
  }

  if (state.currentState === 'matchResult' && state.matchWinner === 'buddy') {
    return <BuddyWinScreen onPlayAgain={handlePlayAgain} />;
  }

  if (state.currentState === 'matchResult' && state.matchWinner === 'player') {
    return <PlayerWinScreen onPlayAgain={handlePlayAgain} />;
  }

  if (state.currentState === 'idle') {
    return <WelcomeScreen onStart={handleStartMatch} voiceStatus={voiceStatus} onVoiceStart={() => voice.startListening()} />;
  }

  return (
    <GameScreen
      state={state}
      onStartMatch={handleStartMatch}
      onPlayAgain={handlePlayAgain}
      onCaptureMove={handleCaptureMove}
      onPhaseAdvance={handlePhaseAdvance}
      onSetError={handleSetError}
    />
  );
}

export default App;
