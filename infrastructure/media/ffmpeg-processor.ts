import ffmpeg from 'fluent-ffmpeg';
import { MediaProcessor, MediaMetadata, FrameExtractionResult } from '@/domain/interfaces/media-processor.interface';

export class FFmpegProcessor implements MediaProcessor {
  constructor(ffmpegPath?: string) {
    if (ffmpegPath || process.env.FFMPEG_PATH) {
      ffmpeg.setFfmpegPath(ffmpegPath || process.env.FFMPEG_PATH || '/usr/local/bin/ffmpeg');
    }
  }

  async getMetadata(filePath: string): Promise<MediaMetadata> {
    return new Promise((resolve, reject) => {
      ffmpeg.ffprobe(filePath, (err, metadata) => {
        if (err) return reject(err);

        const videoStream = metadata.streams.find((s) => s.codec_type === 'video');
        const audioStream = metadata.streams.find((s) => s.codec_type === 'audio');

        resolve({
          width: videoStream?.width || 1080,
          height: videoStream?.height || 1920,
          durationSeconds: metadata.format.duration || 0,
          fps: eval(videoStream?.r_frame_rate || '30'),
          hasAudio: !!audioStream,
          codec: videoStream?.codec_name || 'h264',
        });
      });
    });
  }

  async extractThumbnail(filePath: string, outputJpgPath: string, timestampSeconds: number = 1): Promise<string> {
    return new Promise((resolve, reject) => {
      ffmpeg(filePath)
        .screenshots({
          timestamps: [timestampSeconds],
          filename: outputJpgPath,
          folder: '.',
        })
        .on('end', () => resolve(outputJpgPath))
        .on('error', (err) => reject(err));
    });
  }

  async extractKeyframes(filePath: string, outputDir: string, intervalSeconds: number = 2): Promise<FrameExtractionResult> {
    return new Promise((resolve, reject) => {
      ffmpeg(filePath)
        .fps(1 / intervalSeconds)
        .output(`${outputDir}/frame_%03d.jpg`)
        .on('end', () => resolve({ framePaths: [`${outputDir}/frame_001.jpg`], totalExtracted: 1 }))
        .on('error', (err) => reject(err))
        .run();
    });
  }

  async extractAudio(filePath: string, outputWavPath: string): Promise<string> {
    return new Promise((resolve, reject) => {
      ffmpeg(filePath)
        .noVideo()
        .audioCodec('pcm_s16le')
        .output(outputWavPath)
        .on('end', () => resolve(outputWavPath))
        .on('error', (err) => reject(err))
        .run();
    });
  }
}
