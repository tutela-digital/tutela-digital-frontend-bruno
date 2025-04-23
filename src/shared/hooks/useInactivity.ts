import { useCallback, useEffect, useState } from 'react';

interface UseInactivityOptions {
  timeout?: number;
  onLogout?: () => void;
}

interface InactivityState {
  timeLeft: number;
  isActive: boolean;
}

const useInactivity = ({
  timeout = 300000, // 5 minutes
  onLogout,
}: UseInactivityOptions = {}) => {
  const [state, setState] = useState<InactivityState>({
    timeLeft: timeout,
    isActive: true,
  });

  const resetTimer = useCallback(() => {
    setState({ timeLeft: timeout, isActive: true });
  }, [timeout]);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    const events = [
      'mousedown',
      'mousemove',
      'keypress',
      'scroll',
      'touchstart',
    ];
    const startTimer = () => {
      intervalId = setInterval(() => {
        setState(prev => {
          if (!prev.isActive || prev.timeLeft <= 1000) {
            onLogout?.();
            return { ...prev, isActive: false };
          }
          return { ...prev, timeLeft: prev.timeLeft - 1000 };
        });
      }, 1000);
    };

    events.forEach(event => window.addEventListener(event, resetTimer));
    startTimer();

    return () => {
      clearInterval(intervalId);
      events.forEach(event => window.removeEventListener(event, resetTimer));
    };
  }, [resetTimer, timeout, onLogout]);

  return state;
};

export default useInactivity;
