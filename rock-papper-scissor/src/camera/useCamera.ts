import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { CameraManager } from './CameraManager';

export const useCamera = (videoRef: RefObject<HTMLVideoElement | null>) => {
  const managerRef = useRef<CameraManager | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [hasPermission, setHasPermission] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const start = useCallback(async () => {
    const videoElement = videoRef.current;
    if (!videoElement) {
      return;
    }

    if (!managerRef.current) {
      managerRef.current = new CameraManager();
    }

    try {
      await managerRef.current.start(videoElement);
      setHasPermission(true);
      setIsReady(true);
      setError(null);
    } catch (cameraError) {
      const message =
        cameraError instanceof DOMException && cameraError.name === 'NotAllowedError'
          ? 'Camera permission denied. Please allow camera access and try again.'
          : 'Camera unavailable. Check that a camera is connected and try again.';

      setError(message);
      setHasPermission(false);
      setIsReady(false);
    }
  }, [videoRef]);

  const stop = useCallback(() => {
    managerRef.current?.stop();
    setIsReady(false);
  }, []);

  useEffect(() => {
    return () => {
      managerRef.current?.stop();
    };
  }, []);

  return { isReady, hasPermission, error, start, stop };
};
