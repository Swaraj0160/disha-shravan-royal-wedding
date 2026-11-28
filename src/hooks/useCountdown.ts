import { useState, useEffect, useCallback } from 'react';

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
  formatted: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
}

export function useCountdown(targetDateIso: string): CountdownTime {
  const calculateRemaining = useCallback((): CountdownTime => {
    const target = new Date(targetDateIso).getTime();
    const now = Date.now();
    const diff = Math.max(0, target - now);

    if (diff <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isExpired: true,
        formatted: {
          days: '00',
          hours: '00',
          minutes: '00',
          seconds: '00',
        },
      };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return {
      days,
      hours,
      minutes,
      seconds,
      isExpired: false,
      formatted: {
        days: days < 10 ? `0${days}` : `${days}`,
        hours: hours < 10 ? `0${hours}` : `${hours}`,
        minutes: minutes < 10 ? `0${minutes}` : `${minutes}`,
        seconds: seconds < 10 ? `0${seconds}` : `${seconds}`,
      },
    };
  }, [targetDateIso]);

  const [timeLeft, setTimeLeft] = useState<CountdownTime>(calculateRemaining);

  useEffect(() => {
    const update = () => setTimeLeft(calculateRemaining());

    update();
    const timer = setInterval(update, 1000);

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        update();
      }
    };

    const handleFocus = () => {
      update();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleFocus);

    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleFocus);
    };
  }, [calculateRemaining]);

  return timeLeft;
}
