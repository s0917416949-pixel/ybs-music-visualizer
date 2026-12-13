import React from 'react';
import {interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useWindowedAudioData, visualizeAudio} from '@remotion/media-utils';

const AUDIO = staticFile('song.wav');

// Provisional cues from alignment, pending WAV preview.
const getSectionBoost = (seconds: number) => interpolate(
  seconds,
  [0, 10.8, 12.2, 67, 68.4, 86.9, 105.8, 106.3, 150, 159.8, 160.2, 188.5, 203.4, 207.8, 210.7, 213.1, 250.9, 266.4, 269.9, 272, 284.4],
  [0.38, 0.44, 0.82, 0.96, 1.16, 1.10, 1.15, 0.88, 0.95, 1.0, 1.22, 0.95, 0.73, 0.40, 0.46, 1.25, 1.40, 1.32, 0.55, 0.36, 0.22],
  {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
);

const average = (values: number[]) => {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
};

export const ChaseAudioSpectrum: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const {audioData, dataOffsetInSeconds} = useWindowedAudioData({
    src: AUDIO,
    frame,
    fps,
    windowInSeconds: 5,
  });

  if (!audioData) return null;

  const values = visualizeAudio({
    fps,
    frame,
    audioData,
    numberOfSamples: 128,
    dataOffsetInSeconds,
  });

  const seconds = frame / fps;
  const boost = getSectionBoost(seconds);
  const pressure = interpolate(seconds, [0, 12.2, 68.4, 106.3, 160.2, 188.5, 207.8, 213.1, 250.9, 266.4, 272], [0, 0.10, 0.32, 0.12, 0.43, 0.18, 0.04, 0.53, 0.82, 0.65, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const globalEnergy = average(values);

  const lowEnergy = average(values.slice(0, 24));
  const midEnergy = average(values.slice(24, 72));
  const highEnergy = average(values.slice(72, 128));

  const cx = 960;
  const cy = 470;
  const baseRadius = 318;

  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{position: 'absolute', inset: 0}}
    >
      <defs>
        <filter id="spectrumGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {Array.from({length: 256}).map((_, i) => {
        // Smoothly cycle the usable spectrum around the circle twice.
        // This spreads low/mid/high energy across all four directions without
        // introducing hard quadrant seams or changing the radial bar angles.
        const groupSize = 5;
        const groupIndex = Math.floor(i / groupSize);
        const withinGroup = i % groupSize;

        // Scatter frequency bins around the whole ring instead of mapping them
        // sequentially from top to bottom. 29 is coprime with 128, so every
        // group walks through a different part of the spectrum before repeating.
        const baseIndex = (groupIndex * 29 + withinGroup * 7) % 128;

        // Blend three separated bins so each area of the circle can react to
        // low/mid/high energy, not just whichever quiet band lands there.
        const a = values[baseIndex] ?? 0;
        const b = values[(baseIndex + 43) % 128] ?? 0;
        const d = values[(baseIndex + 86) % 128] ?? 0;
        const localEnergy = Math.max(a, b * 0.88, d * 0.76);

        const angle = (Math.PI * 2 * i) / 256 - Math.PI / 2;

        // Gentle frequency-band rotation around the circle so no quadrant
        // depends only on quiet high frequencies.
        const phase = angle + Math.PI / 2;
        const lowWeight = 0.30 + 0.18 * (0.5 + 0.5 * Math.sin(phase));
        const midWeight = 0.28 + 0.16 * (0.5 + 0.5 * Math.sin(phase + 2.1));
        const highWeight = 0.12 + 0.08 * (0.5 + 0.5 * Math.sin(phase + 4.2));
        const bandBreath =
          lowEnergy * lowWeight +
          midEnergy * midWeight +
          highEnergy * highWeight;

        const groupPulse = 0.92 + ((groupIndex % 6) * 0.022);

        const reactiveEnergy =
          (localEnergy * 0.66 +
            bandBreath * 0.18 +
            globalEnergy * 0.16) *
          groupPulse;

        const baseBreath = Math.min(0.22, globalEnergy * 1.70 * boost);
        const amplitude = Math.min(
          1,
          Math.max(baseBreath, reactiveEnergy * 3.35 * boost),
        );

        // YBS Circular Spectrum 2.1: fixed inner radius, outward-only motion.
        const totalLength = 18 + amplitude * 118;
        const inner = baseRadius;
        const outer = baseRadius + totalLength;

        const x1 = cx + Math.cos(angle) * inner;
        const y1 = cy + Math.sin(angle) * inner;
        const x2 = cx + Math.cos(angle) * outer;
        const y2 = cy + Math.sin(angle) * outer;

        const alpha = 0.28 + amplitude * 0.72;
        const redMix = pressure * (0.25 + 0.75 * Math.pow(Math.max(0, Math.sin(angle)), 2)) * (0.3 + amplitude * 0.7);
        const r = Math.round(205 + 50 * redMix);
        const g = Math.round(232 - 155 * redMix);
        const blue = Math.round(255 - 140 * redMix);

        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={`rgba(${r},${g},${blue},${alpha})`}
            strokeWidth={1.9 + amplitude * 2.1}
            strokeLinecap="butt"
            filter="url(#spectrumGlow)"
          />
        );
      })}
    </svg>
  );
};
