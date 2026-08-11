export interface MediaMetadata {
  width: number;
  height: number;
  durationSeconds: number;
  fps: number;
  hasAudio: boolean;
  codec: string;
}

export interface FrameExtractionResult {
  framePaths: string[];
  totalExtracted: number;
}

export interface MediaProcessor {
  getMetadata(filePath: string): Promise<MediaMetadata>;
  extractThumbnail(filePath: string, outputJpgPath: string, timestampSeconds?: number): Promise<string>;
  extractKeyframes(filePath: string, outputDir: string, intervalSeconds?: number): Promise<FrameExtractionResult>;
  extractAudio(filePath: string, outputWavPath: string): Promise<string>;
}
