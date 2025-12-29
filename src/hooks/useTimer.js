import { useState, useEffect, useCallback, useRef } from 'react';

export function useTimer(initialSeconds = 300) {
  const [totalSeconds, setTotalSeconds] = useState(initialSeconds);
  const [remainingSeconds, setRemainingSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const intervalRef = useRef(null);

  // Format time values
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const progress = totalSeconds > 0 ? (remainingSeconds / totalSeconds) * 100 : 0;

  // Cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Handle countdown
  useEffect(() => {
    if (isRunning && remainingSeconds > 0) {
      intervalRef.current = setInterval(() => {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsComplete(true);
            clearInterval(intervalRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const start = useCallback(() => {
    if (remainingSeconds > 0 && !isRunning) {
      setIsComplete(false);
      setIsRunning(true);
    }
  }, [remainingSeconds, isRunning]);

  const stop = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setIsComplete(false);
    setRemainingSeconds(totalSeconds);
  }, [totalSeconds]);

  const setTime = useCallback((newSeconds) => {
    setIsRunning(false);
    setIsComplete(false);
    setTotalSeconds(newSeconds);
    setRemainingSeconds(newSeconds);
  }, []);

  const toggleRunning = useCallback(() => {
    if (isRunning) {
      stop();
    } else {
      start();
    }
  }, [isRunning, start, stop]);

  const clearComplete = useCallback(() => {
    setIsComplete(false);
  }, []);

  return {
    minutes,
    seconds,
    remainingSeconds,
    totalSeconds,
    isRunning,
    isComplete,
    progress,
    start,
    stop,
    reset,
    setTime,
    toggleRunning,
    clearComplete,
  };
}
