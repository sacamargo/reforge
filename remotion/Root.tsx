import React from 'react';
import { Composition } from 'remotion';
import { MainComposition } from './compositions/MainComposition';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainComposition"
        component={MainComposition}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          spec: {
            id: 'demo-spec',
            title: 'Analyze. Deconstruct. Reforge.',
            canvas: { width: 1080, height: 1920, fps: 30, durationInFrames: 300 },
            brand: { primaryColor: '#0F172A', accentColor: '#38BDF8', fontFamily: 'Inter' },
            scenes: [
              {
                id: 's1',
                type: 'hook',
                startFrame: 0,
                durationInFrames: 300,
                text: 'Your creative process is about to change.',
                textAnimation: 'scale_in',
                background: { type: 'color', value: '#0F172A' },
              },
            ],
          },
        }}
      />
    </>
  );
};
