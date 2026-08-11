import { z } from 'zod';

export const ContentAnalysisSchema = z.object({
  id: z.string().uuid(),
  mediaAssetId: z.string().uuid(),
  topic: z.string(),
  niche: z.string(),
  transcript: z.string().optional(),
  onscreenText: z.array(z.string()).default([]),
  detectedKeyframes: z.number().int().nonnegative(),
  rawAnalysisJson: z.record(z.unknown()),
  createdAt: z.string().datetime(),
});

export type ContentAnalysis = z.infer<typeof ContentAnalysisSchema>;
