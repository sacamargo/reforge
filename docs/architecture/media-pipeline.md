# Reforge — Media Ingestion & Processing Pipeline

This document describes how media assets (images, videos, audio) are ingested, processed with FFmpeg, and prepared for analysis.

---

## 1. Media Pipeline Flow

```text
RAW USER UPLOAD (.mp4, .mov, .jpg, .png)
        │
        v
SUPABASE STORAGE BUCKET ("media-assets")
        │
        v
FFMPEG LOCAL METADATA EXTRACTION
 (Resolution, FPS, Duration, Audio Stream)
        │
        v
SCENE & KEYFRAME SAMPLING
 (1 frame every 2s or on scene cuts)
        │
        v
AUDIO EXTRACTION & TRANSCRIPTION
 (.wav audio sample for transcript)
        │
        v
TEMPORARY ASSET DIRECTORY (/tmp/reforge-media)
        │
        v
GEMINI MULTIMODAL INGESTION
```

---

## 2. FFmpeg Command Rules

- **Thumbnail Generation**:
  `ffmpeg -ss 00:00:01 -i input.mp4 -vframes 1 -q:v 2 thumbnail.jpg`
- **Keyframe Extraction**:
  `ffmpeg -i input.mp4 -vf "select='gt(scene\,0.3)',setpts=N/(TB*TB)" -vsync vfr frames/frame_%03d.jpg`
- **Audio Stream Extraction**:
  `ffmpeg -i input.mp4 -vn -acodec pcm_s16le -ar 16000 -ac 1 audio.wav`
