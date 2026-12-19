import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, VolumeX } from 'lucide-react';

interface CinemaVideoLoopProps {
  videoSrc: string;
  posterSrc: string;
  label?: string;
  locationTag?: string;
  aspectClass?: string;
  className?: string;
}

/**
 * 4D/3D-style animated travel video player with muted seamless looping,
 * smooth Ken Burns poster fallback, and accessible play/pause control.
 */
export const CinemaVideoLoop: React.FC<CinemaVideoLoopProps> = ({
  videoSrc,
  posterSrc,
  label,
  locationTag,
  aspectClass = 'aspect-[16/10] md:aspect-[16/9]',
  className = '',
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    const playPromise = video.play();
    if (playPromise) {
      playPromise
        .then(() => setPlaying(true))
        .catch(() => {
          setPlaying(false);
        });
    }
  }, [videoSrc]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <div
      className={`group relative w-full overflow-hidden rounded-3xl bg-navy-950 shadow-depth-deep ring-1 ring-white/15 ${aspectClass} ${className}`}
    >
      {/* Animated 4D depth poster fallback visible until video renders */}
      <img
        src={posterSrc}
        alt={label || 'Cinematic travel vista'}
        className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
          loaded ? 'scale-105 opacity-0' : 'animate-ken-burns opacity-100'
        }`}
      />

      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        autoPlay
        loop
        muted
        playsInline
        onLoadedData={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Atmospheric color grade matching Navy + Sunset Amber palette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-navy-950/25" />

      {/* Top 4D Live Badge */}
      <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
        {locationTag && (
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-navy-950/55 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-sand-100 backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sunset-400" />
            {locationTag}
          </span>
        )}
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-navy-950/50 px-2.5 py-1 text-[10px] uppercase tracking-widest text-white/80 backdrop-blur-md">
          <VolumeX className="h-3 w-3 text-sunset-400" />
          4D Motion
        </span>
      </div>

      {/* Bottom Caption + Motion Toggle */}
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
        {label && (
          <p className="font-display text-xl font-medium tracking-wide text-white drop-shadow md:text-2xl">
            {label}
          </p>
        )}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause motion clip' : 'Play motion clip'}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition hover:scale-105 hover:bg-sunset-400 hover:text-navy-950"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
        </button>
      </div>
    </div>
  );
};
