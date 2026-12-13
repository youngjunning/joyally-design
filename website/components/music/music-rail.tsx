'use client';

import { useEffect, useRef } from 'react';
import levels from './track-levels.json';
import './music-rail.css';

const marks = Array.from({ length: 45 }, (_, index) => index / 44);
const sampleRate = 8;

function trackLevel(seconds: number) {
  const frame = Math.max(0, seconds) * sampleRate;
  const index = Math.floor(frame);
  const from = levels[index] ?? 0;
  const to = levels[index + 1] ?? 0;
  return (from + (to - from) * (frame - index)) / 100;
}

type MusicRailProps = {
  active: boolean;
  readPosition?: () => number;
  readFrequencyData?: () => { data: Uint8Array<ArrayBuffer>; sampleRate: number } | null;
};

const minimumFrequency = 40;
const maximumFrequency = 16_000;
const frequencyBands = marks.map((_, index) => {
  const ratio = maximumFrequency / minimumFrequency;
  return {
    from: minimumFrequency * ratio ** (index / marks.length),
    to: minimumFrequency * ratio ** ((index + 1) / marks.length),
  };
});

function spectrumLevel(data: Uint8Array, sampleRate: number, band: { from: number; to: number }) {
  const binWidth = sampleRate / (data.length * 2);
  const start = Math.max(0, Math.floor(band.from / binWidth));
  const end = Math.min(data.length - 1, Math.ceil(band.to / binWidth));
  let total = 0;
  let count = 0;
  for (let index = start; index <= end; index += 1) {
    const level = (data[index] ?? 0) / 255;
    total += level ** 2;
    count += 1;
  }
  return count ? Math.sqrt(total / count) : 0;
}

export default function MusicRail({ active, readPosition, readFrequencyData }: MusicRailProps) {
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || !active) return;

    const railElement = rail;
    const bars = Array.from(rail.children) as HTMLElement[];
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const started = performance.now();
    let frame = 0;
    let last = started;
    let level = 0;

    function paint(position: number, loudness: number) {
      const spectrum = readFrequencyData?.();
      let totalEnergy = 0;
      bars.forEach((bar, index) => {
        // Spectrum plots conventionally run from low to high frequency. This
        // compact vertical rail keeps the same meaning from bottom to top.
        const band = frequencyBands[frequencyBands.length - index - 1]!;
        const energy = spectrum ? spectrumLevel(spectrum.data, spectrum.sampleRate, band) : loudness;
        totalEnergy += energy;
        const extent = Math.min(1, .14 + energy * .86);
        const emphasis = Math.min(.82, .14 + energy * .68);
        bar.style.setProperty('--rail-extent', extent.toFixed(3));
        bar.style.setProperty('--rail-emphasis', emphasis.toFixed(3));
        bar.style.setProperty('--rail-glow', `${(1 + extent * 4).toFixed(2)}px`);
      });
      const presence = totalEnergy / bars.length;
      railElement.style.setProperty('--rail-presence', presence.toFixed(3));
      railElement.style.setProperty('--rail-glow-opacity', (.04 + presence * .3).toFixed(3));
      railElement.style.setProperty('--rail-glow-scale', (.76 + presence * .42).toFixed(3));
      railElement.style.setProperty('--rail-line-opacity', (.16 + presence * .32).toFixed(3));
    }

    function draw(now: number) {
      const elapsed = Math.min(100, now - last);
      last = now;
      const position = readPosition?.() ?? ((now - started) / 1000) % (levels.length / sampleRate);
      const next = trackLevel(position);
      level += (next - level) * (1 - Math.exp(-elapsed / (next > level ? 66 : 130)));
      paint(position, level);
      frame = requestAnimationFrame(draw);
    }

    function reset() {
      cancelAnimationFrame(frame);
      for (const bar of bars) {
        bar.style.removeProperty('--rail-extent');
        bar.style.removeProperty('--rail-emphasis');
        bar.style.removeProperty('--rail-glow');
      }
      railElement.style.removeProperty('--rail-presence');
      railElement.style.removeProperty('--rail-glow-opacity');
      railElement.style.removeProperty('--rail-glow-scale');
      railElement.style.removeProperty('--rail-line-opacity');
    }

    function syncMotion() {
      reset();
      last = performance.now();
      if (preference.matches) {
        const position = readPosition?.() ?? 0;
        paint(position, trackLevel(position));
      } else frame = requestAnimationFrame(draw);
    }

    syncMotion();
    preference.addEventListener('change', syncMotion);
    return () => {
      reset();
      preference.removeEventListener('change', syncMotion);
    };
  }, [active, readFrequencyData, readPosition]);

  return (
    <div className="music-rail" ref={railRef} data-active={active} aria-hidden="true">
      {marks.map((mark) => <i key={mark} />)}
    </div>
  );
}
