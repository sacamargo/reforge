import { z } from 'zod';

export const ContentDnaSchema = z.object({
  hookType: z.enum(['contrarian', 'question', 'bold_claim', 'visual_interrupt', 'curiosity_gap']),
  hookDurationSeconds: z.number().positive(),
  narrativeStructure: z.array(z.string()),
  emotionalMechanism: z.enum(['urgency', 'relief', 'ambition', 'humor', 'shock']),
  ctaType: z.enum(['comment', 'save', 'share', 'follow', 'click_link']),
  keyTakeaway: z.string(),
});

export const VisualDnaSchema = z.object({
  style: z.enum(['minimal_editorial', 'dark_mode_tech', 'vibrant_bold', 'organic_lifestyle']),
  colorPalette: z.object({
    primary: z.string(),
    secondary: z.string(),
    accent: z.string(),
    background: z.string(),
  }),
  typography: z.object({
    fontFamily: z.string(),
    weight: z.string(),
    textPlacement: z.enum(['top_center', 'middle_center', 'bottom_third']),
    textDensity: z.enum(['low', 'medium', 'high']),
  }),
  composition: z.object({
    cameraFraming: z.enum(['close_up', 'medium_shot', 'wide_shot']),
    subjectPositioning: z.enum(['centered', 'rule_of_thirds']),
    lighting: z.enum(['cinematic_dark', 'bright_flat', 'high_contrast']),
  }),
});

export const EditingDnaSchema = z.object({
  averageCutDurationSeconds: z.number().positive(),
  patternInterruptFrequencySeconds: z.number().positive(),
  captionStyle: z.object({
    highlightKeywords: z.boolean(),
    animation: z.enum(['pop_in', 'word_by_word', 'fade']),
  }),
  transitions: z.array(z.string()),
  audioStructure: z.object({
    hasMusic: z.boolean(),
    musicPacing: z.enum(['fast', 'moderate', 'slow']),
    hasVoiceover: z.boolean(),
    hasSoundEffects: z.boolean(),
  }),
});

export const CreativeDnaSchema = z.object({
  id: z.string().uuid(),
  version: z.string().default('1.0'),
  contentType: z.enum(['reel', 'carousel', 'single_image']),
  content: ContentDnaSchema,
  visual: VisualDnaSchema,
  editing: EditingDnaSchema,
  createdAt: z.string().datetime(),
});

export type CreativeDna = z.infer<typeof CreativeDnaSchema>;
export type ContentDna = z.infer<typeof ContentDnaSchema>;
export type VisualDna = z.infer<typeof VisualDnaSchema>;
export type EditingDna = z.infer<typeof EditingDnaSchema>;
