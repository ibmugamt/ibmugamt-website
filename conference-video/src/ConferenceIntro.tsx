import React from 'react';
import { AbsoluteFill, Audio, Sequence } from 'remotion';
import { publicAsset, SCENES } from './theme';
import { Scene01Spark } from './scenes/Scene01Spark';
import { Scene02WhyCommunity } from './scenes/Scene02WhyCommunity';
import { Scene03WhatWeBuild } from './scenes/Scene03WhatWeBuild';
import { Scene04HowItWorks } from './scenes/Scene04HowItWorks';
import { Scene05Momentum } from './scenes/Scene05Momentum';
import { Scene06PeopleAction } from './scenes/Scene06PeopleAction';
import { Scene07StageOpen } from './scenes/Scene07StageOpen';

export interface ConferenceIntroProps {
  withAudio?: boolean;
}

export const ConferenceIntro: React.FC<ConferenceIntroProps> = ({ withAudio = true }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#ffffff' }}>
      {withAudio && <Audio src={publicAsset('audio/keynote-soundtrack.wav')} volume={0.9} />}

      <Sequence from={SCENES.spark.start} durationInFrames={SCENES.spark.duration}>
        <Scene01Spark />
      </Sequence>

      <Sequence from={SCENES.why.start} durationInFrames={SCENES.why.duration}>
        <Scene02WhyCommunity />
      </Sequence>

      <Sequence from={SCENES.what.start} durationInFrames={SCENES.what.duration}>
        <Scene03WhatWeBuild />
      </Sequence>

      <Sequence from={SCENES.how.start} durationInFrames={SCENES.how.duration}>
        <Scene04HowItWorks />
      </Sequence>

      <Sequence from={SCENES.momentum.start} durationInFrames={SCENES.momentum.duration}>
        <Scene05Momentum />
      </Sequence>

      <Sequence from={SCENES.crew.start} durationInFrames={SCENES.crew.duration}>
        <Scene06PeopleAction />
      </Sequence>

      <Sequence from={SCENES.finale.start} durationInFrames={SCENES.finale.duration}>
        <Scene07StageOpen />
      </Sequence>
    </AbsoluteFill>
  );
};
