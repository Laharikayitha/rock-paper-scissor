import React from 'react';

interface CameraViewProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  status: string;
  isActive: boolean;
}

export const CameraView: React.FC<CameraViewProps> = ({ videoRef, status, isActive }) => {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/30 bg-black/80 shadow-2xl" style={{ minHeight: 280 }}>
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="h-full w-full object-cover"
        style={{ transform: 'scaleX(-1)' }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
      <div className="pointer-events-none absolute inset-x-4 top-4 rounded-full bg-black/55 px-4 py-2 text-sm font-semibold text-white backdrop-blur md:top-6 md:px-5">
        {isActive ? status : 'Camera pending'}
      </div>
    </div>
  );
};
