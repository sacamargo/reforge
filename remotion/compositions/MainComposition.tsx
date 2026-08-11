import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { VideoSpecification } from '@/schemas/video-spec.schema';

export const MainComposition: React.FC<{ spec?: VideoSpecification }> = ({ spec }) => {
  const frame = useCurrentFrame();

  const title = spec?.title || 'Reforge Video Generator';
  const brandColor = spec?.brand?.accentColor || '#38BDF8';
  const scenes = spec?.scenes || [];

  // Calculate opacity for smooth intro
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: 'clamp' });

  return (
    <AbsoluteFill className="bg-slate-950 text-white flex flex-col items-center justify-center p-8 font-sans">
      <div style={{ opacity }} className="text-center space-y-6 max-w-md">
        <div className="inline-block px-4 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-sm font-semibold tracking-wide uppercase" style={{ color: brandColor }}>
          Reforge Render Engine
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight leading-tight">
          {title}
        </h1>
        {scenes.length > 0 && (
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl text-left space-y-3 shadow-2xl">
            <span className="text-xs uppercase tracking-widest text-slate-400 font-bold block">Current Scene (Dynamic DSL)</span>
            <p className="text-xl font-bold text-slate-100">{scenes[0].text}</p>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
