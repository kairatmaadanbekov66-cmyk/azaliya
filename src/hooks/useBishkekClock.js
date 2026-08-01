import { useEffect, useState } from 'react';

export function useBishkekClock(intervalMs = 15000) {
  const [time, setTime] = useState('—:—');

  useEffect(() => {
    const tick = () => {
      const now = new Date(
        new Date().toLocaleString('en-US', { timeZone: 'Asia/Bishkek' })
      );
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      setTime(`${hh}:${mm}`);
    };
    tick();
    const id = setInterval(tick, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return time;
}
