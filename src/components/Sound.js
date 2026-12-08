import { useRef, useCallback } from 'react';

export default function useSound() {
  const sounds = useRef({
    incorrect: new Audio('/sounds/incorrect.wav'),
    correct: new Audio('/sounds/correct.wav'),
    countdown: new Audio('/sounds/countdown-click.wav'),
    fail: new Audio('/sounds/fail.mp3'),
    win: new Audio('/sounds/victory.wav'),
  });

  const stopAudio = useCallback((soundName) => {
    const audio = sounds.current[soundName];
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  }, []);

  const stopAllSounds = useCallback(() => {
    Object.values(sounds.current).forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
    });
  }, []);

  const playSound = useCallback((soundName) => {
    const audio = sounds[soundName];
    if (!audio) return;
    stopAudio(soundName);
    sounds.current[soundName]?.play().catch((error) => {
      console.error(`Could not play ${soundName}: `, error);
    });
  }, [stopAudio]);

  return { playSound, stopAudio, stopAllSounds };
}