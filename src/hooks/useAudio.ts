import { useCallback, useEffect, useState } from 'react';
import { BIRTHDAY_CONFIG } from '../data/birthdayConfig';
import { ambientMusic } from '../utils/ambientMusic';

/**
 * Drives the soothing built-in ambient music engine throughout the entire site.
 * Automatically begins on the first user gesture ("Open Your Surprise" / "Step Inside")
 * and supports play/pause, mute/unmute, and smooth volume control.
 */
export function useAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState<number>(BIRTHDAY_CONFIG.music.defaultVolume);

  useEffect(() => {
    ambientMusic.setVolume(volume);
  }, [volume]);

  useEffect(() => {
    ambientMusic.setMuted(isMuted);
  }, [isMuted]);

  useEffect(() => {
    return () => {
      ambientMusic.pause();
    };
  }, []);

  const startFromGesture = useCallback(() => {
    if (!BIRTHDAY_CONFIG.music.enabled) return;
    ambientMusic.start();
    setIsPlaying(true);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      ambientMusic.pause();
      setIsPlaying(false);
    } else {
      ambientMusic.start();
      setIsPlaying(true);
    }
  }, [isPlaying]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const setVolume = useCallback((nextVolume: number) => {
    const clamped = Math.max(0, Math.min(1, nextVolume));
    setVolumeState(clamped);
    if (clamped > 0) setIsMuted(false);
  }, []);

  return {
    isPlaying,
    isMuted,
    volume,
    hasTrack: true,
    startFromGesture,
    togglePlay,
    toggleMute,
    setVolume,
  };
}
