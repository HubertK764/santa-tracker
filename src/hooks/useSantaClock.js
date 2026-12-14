import { useCallback, useEffect, useState } from 'react';

const DEMO_SPEED = 600; // 1 sekunda = 10 minut lotu
const TICK = 100;

/** Zegar trackera: czas rzeczywisty albo przyspieszona symulacja lotu. */
export function useSantaClock() {
  const [now, setNow] = useState(() => Date.now());
  const [demo, setDemo] = useState(null); // null = na żywo
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setNow(Date.now());
      if (playing) setDemo((d) => (d && d.time < d.end ? { ...d, time: Math.min(d.end, d.time + TICK * DEMO_SPEED) } : d));
    }, TICK);
    return () => clearInterval(id);
  }, [playing]);

  const startDemo = useCallback(({ start, end }) => {
    setDemo({ time: start, start, end });
    setPlaying(true);
  }, []);
  const seek = useCallback((time) => setDemo((d) => d && { ...d, time }), []);
  const goLive = useCallback(() => {
    setDemo(null);
    setPlaying(false);
  }, []);
  const togglePlay = useCallback(() => setPlaying((p) => !p), []);

  return { now, time: demo ? demo.time : now, demo, playing, startDemo, seek, goLive, togglePlay };
}
