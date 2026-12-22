import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Music, VolumeX } from 'lucide-react';

export interface MusicToggleHandle {
  play: () => void;
}

function resolveAssetPath(path: string) {
  if (/^(https?:|data:|blob:)/i.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}

const MusicToggle = forwardRef<MusicToggleHandle>(function MusicToggle(_, ref) {
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(resolveAssetPath('/music.mp3'));
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const play = () => {
    const audio = audioRef.current;
    if (!audio || playing) return;
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setAvailable(false));
  };

  useImperativeHandle(ref, () => ({ play }), [playing]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      play();
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={playing ? 'Matikan musik' : 'Nyalakan musik'}
      className={`fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all duration-300 active:scale-90 ${
        playing
          ? 'bg-sage-500 text-cream-50 shadow-sage-600/30 animate-soft-float'
          : 'bg-cream-50 text-terracotta-600 shadow-ink/20 border border-terracotta-200'
      } ${available ? '' : 'opacity-60'}`}
    >
      {playing ? <Music size={26} strokeWidth={2.2} /> : <VolumeX size={26} strokeWidth={2.2} />}
    </button>
  );
});

export default MusicToggle;
