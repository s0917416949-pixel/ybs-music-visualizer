import React from 'react';
import {Composition} from 'remotion';
import {YBSMusicVisualizer} from './YBSMusicVisualizer';
import {YBSMusicVisualizerImage} from './YBSMusicVisualizerImage';
import {YBSMusicVisualizerC} from './YBSMusicVisualizerC';

import {YBSChaseVisualizer} from './YBSChaseVisualizer';

const FPS = 30;
const DURATION_SECONDS = 289.2;

const defaultProps = {
  title: '未來到了，而我還在往前',
  series: '未來系列 FINAL Vol.05',
  artist: 'Yun',
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="YBSChaseVisualizer"
        component={YBSChaseVisualizer}
        durationInFrames={8532}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{title: '追', series: 'Standalone Single 001', artist: 'Yun'}}
      />
      <Composition
        id="YBSMusicVisualizer"
        component={YBSMusicVisualizer}
        durationInFrames={Math.ceil(DURATION_SECONDS * FPS)}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={defaultProps}
      />
      <Composition
        id="YBSMusicVisualizerImage"
        component={YBSMusicVisualizerImage}
        durationInFrames={Math.ceil(DURATION_SECONDS * FPS)}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={defaultProps}
      />
      <Composition
        id="YBSMusicVisualizerC"
        component={YBSMusicVisualizerC}
        durationInFrames={Math.ceil(DURATION_SECONDS * FPS)}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={defaultProps}
      />
    </>
  );
};
