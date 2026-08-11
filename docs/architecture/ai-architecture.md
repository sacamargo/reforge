# Reforge — AI Provider Architecture

This document details the AI provider abstraction, prompt strategies, Gemini SDK integration, and cost optimization techniques.

---

## 1. Provider Abstraction

Reforge abstracts all LLM and Multimodal AI operations through an `AIProvider` interface located in the core domain layer (`domain/interfaces/ai-provider.interface.ts`).

```typescript
export interface AIProvider {
  analyzeImage(input: ImageAnalysisInput): Promise<ContentAnalysis>;
  analyzeVideoFrames(input: VideoFramesAnalysisInput): Promise<ContentAnalysis>;
  extractCreativeDNA(analysis: ContentAnalysis): Promise<CreativeDNA>;
  generateContentStrategy(input: ContentStrategyInput): Promise<GeneratedContent>;
  generateVideoSpecification(storyboard: StoryboardInput): Promise<VideoSpecification>;
}
```

The concrete implementation `GeminiProvider` (`infrastructure/ai/gemini-provider.ts`) uses the official `@google/genai` SDK.

---

## 2. Model Selection & Cost Optimization Strategy

To keep operating costs minimal while utilizing Google AI Pro benefits:

1. **Gemini 2.5 Flash / Flash-Lite**:
   - Used for primary frame analysis, visual style tagging, OCR keyword extraction, and initial script draft generation.
   - Fast execution speed and low input token costs for image payloads.

2. **Gemini 2.5 Pro**:
   - Reserved strictly for complex multi-reference synthesis, deep Creative DNA aggregation, and final Video Specification DSL generation.

3. **Deterministic Pre-Processing**:
   - Downsampling image frames to 720p or 1080p prior to Gemini upload.
   - Sampling 1 frame per scene or every 2 seconds rather than full 30 FPS video streaming.
