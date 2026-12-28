import React from 'react';
import { Composition } from 'remotion';
import { ConferenceIntro } from './ConferenceIntro';
import { FPS, HEIGHT, TOTAL_DURATION_FRAMES, WIDTH } from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ConferenceIntro"
        component={ConferenceIntro}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ withAudio: true }}
      />
      <Composition
        id="ConferenceIntroSilent"
        component={ConferenceIntro}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ withAudio: false }}
      />
    </>
  );
};
