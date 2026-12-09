import { useCallback, useEffect, useRef, useState } from "react";

interface AnimatedSvgProps {
  src: string;
  alt: string;
  duration?: number; // loop length in seconds, used by the scrubber
  speedControl?: boolean; // only works for CSS-animated SVGs
}

export default function AnimatedSvg({
  src,
  alt,
  duration = 10,
  speedControl = false,
}: AnimatedSvgProps): React.JSX.Element {
  const ref = useRef<HTMLObjectElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [rate, setRate] = useState(1);
  const [time, setTime] = useState(0);

  const getDoc = useCallback(() => ref.current?.contentDocument ?? null, []);
  const getSvg = useCallback(
    () => (getDoc()?.documentElement as unknown as SVGSVGElement | null),
    [getDoc],
  );

  useEffect(() => {
    if (!loaded) return;
    const svg = getSvg();
    if (playing) svg?.unpauseAnimations?.();
    else svg?.pauseAnimations?.();
    getDoc()?.getAnimations?.().forEach((a) => {
      if (playing) a.play();
      else a.pause();
      a.playbackRate = rate;
    });
  }, [loaded, playing, rate, getDoc, getSvg]);

  const scrub = (value: number): void => {
    setTime(value);
    setPlaying(false);
    const svg = getSvg();
    svg?.pauseAnimations?.();
    svg?.setCurrentTime?.(value);
    getDoc()?.getAnimations?.().forEach((a) => {
      a.pause();
      a.currentTime = value * 1000;
    });
  };

  return (
    <figure>
      <object
        ref={ref}
        data={src}
        type="image/svg+xml"
        aria-label={alt}
        onLoad={() => setLoaded(true)}
        style={{ width: '100%', height: 'auto' }}
      />
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button type="button" onClick={() => setPlaying((p) => !p)}>
          {playing ? 'Pause' : 'Play'}
        </button>
        <input
          type="range"
          min={0}
          max={duration}
          step={0.1}
          value={time}
          onChange={(e) => scrub(Number(e.target.value))}
          aria-label="Scrub animation"
          style={{ flex: 1 }}
        />
        {speedControl && (
          <select
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            aria-label="Speed"
          >
            <option value={0.5}>0.5×</option>
            <option value={1}>1×</option>
            <option value={2}>2×</option>
          </select>
        )}
      </div>
    </figure>
  );
}
