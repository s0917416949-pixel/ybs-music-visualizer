import React from 'react';
import {Audio} from '@remotion/media';
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {ChaseAudioSpectrum} from './components/ChaseAudioSpectrum';
import {ChaseEndCard} from './components/ChaseEndCard';
import {ChaseLyrics} from './components/ChaseLyrics';
import {OpeningTitle} from './components/OpeningTitle';
import {ybsFontFamily} from './fonts';

export const YBSChaseVisualizer: React.FC<{
  title: string;
  series: string;
  artist: string;
}> = ({title, series, artist}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const seconds = frame / fps;

  // Provisional cue map based on lyric alignment. Verify in Studio.
  const ease = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const understandingGlow = interpolate(seconds, [0, 10.8, 12.2, 68.4, 106.3, 160.2, 188.5, 207.8, 210.7, 213.1, 250.9, 266.4, 272, 284.4], [0.16, 0.18, 0.35, 0.58, 0.34, 0.66, 0.35, 0.10, 0.13, 0.72, 1, 0.78, 0.12, 0.02], ease);
  const reflectionDim = interpolate(seconds, [0, 12.2, 203.4, 207.8, 210.7, 213.1, 269.9, 272, 284.4], [0.18, 0, 0, 0.30, 0.30, 0, 0, 0.23, 0.42], ease);
  const finalBloom = interpolate(seconds, [0, 213.1, 250.9, 266.4, 272, 284.4], [0, 0.14, 0.40, 0.30, 0, 0], ease);
  const bridgeGlow = interpolate(seconds, [0, 203.4, 207.8, 210.7, 213.1, 284.4], [0, 0, 1, 1, 0, 0], ease);
  const bridgePulse = 0; // Do not impose an unverified BPM on the dialogue.
  const spectrumOpacity = interpolate(seconds, [0, 0.8, 10.8, 12.2, 207.8, 213.1, 269.9, 272, 282.08, 284.4], [0.32, 0.45, 0.45, 1, 0.55, 1, 0.8, 0.38, 0.16, 0], ease);
  const ambientDrift = interpolate(seconds, [0, 284.4], [-1.2, 1.8], ease);
  const backgroundScale = interpolate(seconds, [0, 284.4], [1.12, 1.17], ease);
  const backgroundX = interpolate(seconds, [0, 284.4], [-0.8, 1.4], ease);

  return (
    <AbsoluteFill style={{backgroundColor: '#050b12', overflow: 'hidden', fontFamily: ybsFontFamily}}>
      <Audio src={staticFile('song.wav')} />

      {/* Cold blue / red urban night foundation */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(135deg,
            rgb(${Math.round(10 + understandingGlow * 12)}, ${Math.round(15 + understandingGlow * 12)}, ${Math.round(25 + understandingGlow * 16)}) 0%,
            rgb(${Math.round(18 + understandingGlow * 18)}, ${Math.round(24 + understandingGlow * 15)}, ${Math.round(35 + understandingGlow * 12)}) 42%,
            rgb(${Math.round(20 + understandingGlow * 25)}, ${Math.round(13 + understandingGlow * 8)}, ${Math.round(30 + understandingGlow * 18)}) 72%,
            rgb(${Math.round(15 + understandingGlow * 12)}, ${Math.round(15 + understandingGlow * 10)}, ${Math.round(20 + understandingGlow * 8)}) 100%)`,
          filter: `brightness(${1 - reflectionDim * 0.46})`,
        }}
      />

      {/* Blurred story layer */}
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img
          src={staticFile('background.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `translateX(${backgroundX}%) scale(${backgroundScale})`,
            filter: `blur(12px) brightness(${0.48 + understandingGlow * 0.14 - reflectionDim * 0.08}) saturate(${0.78 + understandingGlow * 0.16}) contrast(1.04)`,
            opacity: 0.68,
          }}
        />
      </AbsoluteFill>

      {/* Subtle blue and red light drifting through the frame */}
      <AbsoluteFill
        style={{
          translate: `${ambientDrift}% 0`,
          scale: 1.08,
          background: `linear-gradient(112deg,
            rgba(0,0,0,0) 0%,
            rgba(110,142,170,${0.014 + understandingGlow * 0.026}) 32%,
            rgba(205,29,55,${0.020 + understandingGlow * 0.060 + finalBloom * 0.12}) 56%,
            rgba(220,35,65,${0.014 + understandingGlow * 0.044 + finalBloom * 0.13}) 70%,
            rgba(0,0,0,0) 88%)`,
          mixBlendMode: 'screen',
        }}
      />

      {/* Brief pre-final breathing space before the last chorus opens. */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg,
            rgba(6,10,18,${0.13 + reflectionDim * 0.34}) 0%,
            rgba(8,10,16,0.04) 43%,
            rgba(7,8,13,0.48) 100%)`,
        }}
      />

      {/* Restrained cool accent during the dialogue. */}
      <AbsoluteFill style={{
        background: 'radial-gradient(ellipse at 50% 43%, rgba(90,140,215,0.13), rgba(83,116,176,0.08) 46%, transparent 72%)',
        opacity: bridgeGlow * 0.35 + bridgePulse * 0.25,
        mixBlendMode: 'screen',
        pointerEvents: 'none',
      }} />

      <div
        style={{
          position: 'absolute',
          left: 654,
          top: 164,
          width: 612,
          height: 612,
          borderRadius: '50%',
          overflow: 'hidden',
          backgroundColor: '#10151d',
          boxShadow: 'inset 0 0 0 2px rgba(10,14,22,0.55)',
        }}
      >
        <Img
          src={staticFile('center-circle.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1)',
            filter: `brightness(${0.98 + finalBloom * 0.08}) saturate(${0.98 + understandingGlow * 0.08})`,
            display: 'block',
          }}
        />
      </div>

      <div style={{opacity: spectrumOpacity}}>
        <ChaseAudioSpectrum />
      </div>

      <OpeningTitle title={title} series={series} artist={artist} />

      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 58,
          fontSize: 20,
          letterSpacing: '0.14em',
          color: 'rgba(230,241,255,0.64)',
          textShadow: '0 2px 12px rgba(0,0,0,0.75)',
          fontFamily: ybsFontFamily,
          opacity: 0.72,
        }}
      >
        {series}
      </div>

      <div
        style={{
          position: 'absolute',
          top: 44,
          right: 58,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: '0.24em',
          color: 'rgba(235,245,255,0.84)',
          textShadow: '0 2px 12px rgba(0,0,0,0.75)',
          fontFamily: ybsFontFamily,
          opacity: 0.78,
        }}
      >
        Yun
      </div>

      <ChaseLyrics />
      <ChaseEndCard />
    </AbsoluteFill>
  );
};
