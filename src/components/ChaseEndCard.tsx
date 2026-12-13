import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {ybsFontFamily} from '../fonts';

export const ChaseEndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const seconds = frame / fps;
  const start = 282.08;
  if (seconds < start) return null;

  const opacity = interpolate(seconds, [282.08, 282.55, 283.95, 284.4], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        textAlign: 'center',
        opacity,
        color: '#eaf3ff',
        background: 'rgba(4,9,17,0.42)',
        textShadow: '0 4px 24px rgba(0,0,0,0.82)',
        fontFamily: ybsFontFamily,
      }}
    >
      <div style={{fontSize: 38, letterSpacing: '0.35em', opacity: 0.9}}>Yun</div>
    </div>
  );
};
