import { useState, useRef } from 'react';

export const useActivityTimer = () => {
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const intervalRef = useRef(null);
  const remainingRef = useRef(0);
  const totalSecondsRef = useRef(0);

  const clearTimerInterval = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const runInterval = (onComplete) => {
    clearTimerInterval();

    intervalRef.current = setInterval(() => {
      if (remainingRef.current <= 1) {
        remainingRef.current = 0;
        setTimeRemaining(0);
        setProgress(100);
        completeTimer();
        onComplete?.();
        return;
      }

      remainingRef.current -= 1;
      const total = totalSecondsRef.current || 1;
      const newProgress = ((total - remainingRef.current) / total) * 100;

      setTimeRemaining(remainingRef.current);
      setProgress(newProgress);
    }, 1000);
  };

  const startTimer = (durationInMinutes, onComplete) => {
    const totalSeconds = durationInMinutes * 60;
    totalSecondsRef.current = totalSeconds;
    remainingRef.current = totalSeconds;

    setIsActive(true);
    setIsCompleted(false);
    setIsPaused(false);
    setTimeRemaining(totalSeconds);
    setProgress(0);

    runInterval(onComplete);
  };

  const pauseTimer = () => {
    setIsPaused(true);
    clearTimerInterval();
  };

  const resumeTimer = (durationInMinutes, onComplete) => {
    if (!totalSecondsRef.current) {
      totalSecondsRef.current = durationInMinutes * 60;
    }
    setIsPaused(false);
    runInterval(onComplete);
  };

  const completeTimer = () => {
    setIsCompleted(true);
    setIsPaused(false);
    clearTimerInterval();
  };

  const stopTimer = () => {
    clearTimerInterval();
    remainingRef.current = 0;
    totalSecondsRef.current = 0;
    setIsActive(false);
    setIsPaused(false);
    setIsCompleted(false);
    setTimeRemaining(0);
    setProgress(0);
  };

  return {
    isActive,
    isPaused,
    isCompleted,
    timeRemaining,
    progress,
    startTimer,
    pauseTimer,
    resumeTimer,
    completeTimer,
    stopTimer,
  };
};

