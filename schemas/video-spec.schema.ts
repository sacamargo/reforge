import { z } from 'zod';

export const VideoSceneSchema = z.object({
  id: z.string(),
  type: z.enum(['hook', 'problem', 'insight', 'example', 'cta']),
  startFrame: z.number().int().nonnegative(),
  durationInFrames: z.number().int().positive(),
  text: z.string(),
  textAnimation: z.enum(['scale_in', 'fade_in', 'typewriter', 'slide_up']),
  background: z.object({
    type: z.enum(['color', 'image', 'video']),
    value: z.string(),
  }),
});

export const VideoSpecificationSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  canvas: z.object({
    width: z.number().int().default(1080),
    height: z.number().int().default(1920),
    fps: z.number().int().default(30),
    durationInFrames: z.number().int().positive(),
  }),
  brand: z.object({
    primaryColor: z.string(),
    accentColor: z.string(),
    fontFamily: z.string(),
  }),
  scenes: z.array(VideoSceneSchema),
  audio: z.object({
    voiceoverUrl: z.string().url().optional(),
    backgroundMusicUrl: z.string().url().optional(),
  }).optional(),
});

export type VideoSpecification = z.infer<typeof VideoSpecificationSchema>;
export type VideoScene = z.infer<typeof VideoSceneSchema>;
