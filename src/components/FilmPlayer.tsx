import { useRef, useState } from 'react';
import { BG, LINE, TEXT } from '../theme';

/* The studio film: a poster with a play button. Nothing downloads until it is played, then it plays with sound. */
export const FILM = { src: '/work/film-studio.mp4', poster: '/work/film-studio-poster.webp', length: '2:09' };

export default function FilmPlayer({ label = 'Watch the film' }: { label?: string }) {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  return (
    <div className="relative rounded-2xl overflow-hidden" style={{
      aspectRatio: '16 / 9', background: BG, border: `1px solid ${LINE}`,
      boxShadow: '0 40px 90px rgba(0,0,0,0.5), 0 0 60px rgba(107,143,255,0.10)',
    }}>
      {playing ? (
        <video ref={ref} src={FILM.src} poster={FILM.poster} controls autoPlay playsInline preload="auto"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', background: '#000' }} />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`${label} (${FILM.length}, with sound)`}
          className="group absolute inset-0 w-full h-full">
          <img src={FILM.poster} alt="" loading="lazy" className="transition-transform duration-700 group-hover:scale-[1.02]"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <span className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(9,15,37,0.15) 0%, rgba(9,15,37,0.55) 100%)' }} />
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <span className="flex items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
              style={{ width: 84, height: 84, background: 'rgba(255,255,255,0.95)', color: BG, boxShadow: '0 12px 40px rgba(0,0,0,0.45)' }}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ marginLeft: 4 }}>
                <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
              </svg>
            </span>
            <span className="rounded-full px-4 py-1.5 font-semibold" style={{
              background: 'rgba(9,15,37,0.78)', color: TEXT, fontSize: '0.85rem', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(6px)',
            }}>
              {label} · {FILM.length}
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
