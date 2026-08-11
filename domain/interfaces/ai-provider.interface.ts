import { CreativeDna } from '@/schemas/creative-dna.schema';
import { ContentAnalysis } from '@/schemas/analysis.schema';
import { VideoSpecification } from '@/schemas/video-spec.schema';

export interface ImageAnalysisInput {
  imageBufferOrUrl: Buffer | string;
  mimeType: string;
  contextPrompt?: string;
}

export interface VideoFramesAnalysisInput {
  frameBuffers: Buffer[];
  transcript?: string;
  durationSeconds: number;
}

export interface ReforgeContentInput {
  referenceDna: CreativeDna;
  brandContext: {
    name: string;
    niche: string;
    targetAudience: string;
    tone: string[];
  };
  topicIdea: string;
}

export interface AIProvider {
  name: string;
  analyzeImage(input: ImageAnalysisInput): Promise<ContentAnalysis>;
  analyzeVideoFrames(input: VideoFramesAnalysisInput): Promise<ContentAnalysis>;
  extractCreativeDna(analysis: ContentAnalysis): Promise<CreativeDna>;
  generateReforgedContent(input: ReforgeContentInput): Promise<{
    concept: string;
    script: string;
    storyboard: string[];
    videoSpec: VideoSpecification;
  }>;
}
