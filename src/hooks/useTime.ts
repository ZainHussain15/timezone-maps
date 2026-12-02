import { useState, useEffect } from 'react';

export function useTime(timezone: string, format: '12' | '24' = '12') {
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        new Intl.DateTimeFormat('en-US', {
          timeZone: timezone,
          hour: 'numeric',
          minute: '2-digit',
          second: '2-digit',
          hour12: format === '12',
        }).format(now)
      );
      setDate(
        new Intl.DateTimeFormat('en-US', {
          timeZone: timezone,
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        }).format(now).toUpperCase()
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [timezone, format]);

  return { time, date };
}

export function useCurrentTimes(format: '12' | '24' = '12') {
  const [times, setTimes] = useState<Record<string, { time: string; date: string }>>({});

  useEffect(() => {
    const zones = [
      'America/Los_Angeles', 'America/Denver', 'America/Phoenix',
      'America/Boise', 'America/Chicago', 'America/New_York',
      'America/Detroit', 'America/Indiana/Indianapolis',
      'America/Anchorage', 'Pacific/Honolulu', 'America/Puerto_Rico',
    ];
    const tick = () => {
      const now = new Date();
      const result: Record<string, { time: string; date: string }> = {};
      zones.forEach(tz => {
        result[tz] = {
          time: new Intl.DateTimeFormat('en-US', {
            timeZone: tz, hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: format === '12',
          }).format(now),
          date: new Intl.DateTimeFormat('en-US', {
            timeZone: tz, weekday: 'short', month: 'short', day: 'numeric',
          }).format(now).toUpperCase(),
        };
      });
      setTimes(result);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [format]);

  return times;
}
