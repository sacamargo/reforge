# Reforge — Video Rendering Architecture (Remotion Integration)

This document specifies the integration architecture between Reforge and Remotion for deterministic programmatic video generation.

---

## 1. The Video Specification DSL

The AI outputs a structured JSON DSL (`VideoSpecification`) defined in `schemas/video-spec.schema.ts`.

```json
{
  "canvas": {
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 450
  },
  "brand": {
    "primaryColor": "#0F172A",
    "accentColor": "#38BDF8",
    "fontFamily": "Inter"
  },
  "scenes": [
    {
      "id": "scene-1",
      "type": "hook",
      "startFrame": 0,
      "durationInFrames": 90,
      "text": "Your architecture is probably wrong.",
      "textAnimation": "scale_in",
      "background": {
        "type": "color | image | video",
        "value": "#000000"
      }
    }
  ],
  "audio": {
    "voiceoverUrl": "https://...",
    "backgroundMusicUrl": "https://..."
  }
}
```

---

## 2. Rendering Component Flow

```text
VideoSpecification JSON
          │
          v
Remotion <Player /> (In-Browser Real-Time Preview)
          │
          v (User Approves / Triggers Export)
          │
Headless Remotion CLI Render Service (@remotion/cli)
          │
          v
Final High-Resolution MP4 File
          │
          v
Supabase Storage ("renders" bucket)
```
