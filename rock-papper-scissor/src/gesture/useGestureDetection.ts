import { useEffect, useRef, useState, type RefObject } from 'react';
import { GestureRecognizerService } from './GestureRecognizerService';
import { gestureConfig } from './gestureConfig';
import { mapGesture } from './gestureMapping';
import { StabilityBuffer } from './stabilityBuffer';
import type { GestureType } from './gestureTypes';

export interface GestureDetectionState {
  currentGesture: GestureType;
  stableGesture: GestureType;
  hasHand: boolean;
  confidence: number;
}

export const useGestureDetection = (
  videoRef: RefObject<HTMLVideoElement | null>,
  enabled: boolean,
): GestureDetectionState => {
  const [currentGesture, setCurrentGesture] = useState<GestureType>('unknown');
  const [stableGesture, setStableGesture] = useState<GestureType>('unknown');
  const [hasHand, setHasHand] = useState(false);
  const [confidence, setConfidence] = useState(0);

  const bufferRef = useRef(new StabilityBuffer(gestureConfig.bufferSize));
  const inferenceInFlightRef = useRef(false);
  const lastInferenceTimeRef = useRef(0);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let cancelled = false;
    const service = GestureRecognizerService.getInstance();

    const scheduleNext = (video: HTMLVideoElement, runLoop: () => void) => {
      if ('requestVideoFrameCallback' in video) {
        video.requestVideoFrameCallback(runLoop);
        return;
      }

      requestAnimationFrame(runLoop);
    };

    const loop = () => {
      if (cancelled) {
        return;
      }

      const video = videoRef.current;
      if (!video || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
        if (video) {
          scheduleNext(video, loop);
        }
        return;
      }

      const now = performance.now();
      const intervalMs = 1000 / gestureConfig.inferenceFps;

      if (now - lastInferenceTimeRef.current < intervalMs || inferenceInFlightRef.current) {
        scheduleNext(video, loop);
        return;
      }

      inferenceInFlightRef.current = true;
      lastInferenceTimeRef.current = now;

      try {
        const result = service.recognize(video, now);
        if (result) {
          const handDetected = Boolean(result.landmarks && result.landmarks.length > 0);
          setHasHand(handDetected);

          let gesture: GestureType = 'unknown';
          let score = 0;

          if (result.gestures && result.gestures.length > 0 && result.gestures[0].length > 0) {
            const topGesture = result.gestures[0][0];
            score = topGesture.score;
            if (score >= gestureConfig.minConfidence) {
              gesture = mapGesture(topGesture.categoryName);
            }
          }

          setCurrentGesture(gesture);
          setConfidence(score);

          if (handDetected) {
            bufferRef.current.add(gesture);
            setStableGesture(bufferRef.current.getStableGesture());
          }
        }
      } catch {
        // Skip failed frames and continue the loop.
      } finally {
        inferenceInFlightRef.current = false;
      }

      scheduleNext(video, loop);
    };

    void service.init().then(() => {
      if (!cancelled && videoRef.current) {
        scheduleNext(videoRef.current, loop);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [enabled, videoRef]);

  return {
    currentGesture,
    stableGesture,
    hasHand,
    confidence,
  };
};
