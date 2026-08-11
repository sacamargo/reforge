# Reforge — Engineering Development Roadmap

This document serves as the master engineering roadmap for **Reforge**. Each phase is divided into discrete, actionable tasks with clear objectives and acceptance criteria.

---

## Phase 0 — Technical Foundation & Architecture Scaffolding

- [x] **0.1 Repository & Architecture Initialization**
  - **Objective**: Establish repository, Git workflow, directory scaffolding, core domain interfaces, and architecture documentation.
  - **Acceptance Criteria**: Repository connected to `https://github.com/sacamargo/reforge.git`, `git-flow.md`, `task.md`, complete `docs/` suite, and initial Next.js + Remotion scaffolding committed and pushed to `main`.

- [ ] **0.2 Database & Storage Foundation (Supabase)**
  - **Objective**: Configure Supabase PostgreSQL schema, migrations, `pgvector` extension, and Supabase Storage buckets.
  - **Acceptance Criteria**: Database migration scripts created for `workspaces`, `brands`, `content_sources`, `content_items`, `analyses`, `creative_dna`, and `video_specs` with RLS policies enabled.

- [ ] **0.3 Authentication & Workspace Management Base**
  - **Objective**: Implement user sign-up/login flows and tenant context resolution (`Workspace` & `Brand` selection).
  - **Acceptance Criteria**: User can authenticate via Supabase Auth and active workspace state is managed in session context.

---

## Phase 1 — Media Ingestion & Processing Engine

- [ ] **1.1 Upload Media Asset Handler**
  - **Objective**: Build direct image/video asset upload to Supabase Storage with size and MIME validation.
  - **Acceptance Criteria**: Users can upload `.mp4`, `.mov`, `.jpg`, `.png`, and `.webp` files, returning a normalized `MediaAsset` domain object.

- [ ] **1.2 FFmpeg Processing Service**
  - **Objective**: Build local FFmpeg pipeline for video/image metadata extraction, audio extraction, and thumbnail generation.
  - **Acceptance Criteria**: Extracted metadata (resolution, FPS, duration, audio stream existence) and generated thumbnails stored cleanly.

- [ ] **1.3 Keyframe & Scene Extraction**
  - **Objective**: Extract key scenes and downsampled frames from video files for low-cost AI analysis.
  - **Acceptance Criteria**: FFmpeg extracts 1 frame per scene or 1 frame every 2 seconds into a temporary working directory.

---

## Phase 2 — AI Provider Abstraction & Multimodal Analysis

- [ ] **2.1 AI Provider Interface & Gemini Implementation**
  - **Objective**: Create `AIProvider` domain interface and implement `GeminiProvider` using `@google/genai`.
  - **Acceptance Criteria**: Abstraction supports `analyzeImage`, `analyzeVideoFrames`, and `generateStructuredData<T>` using Gemini 2.5 Flash / Flash Lite with Zod validation.

- [ ] **2.2 Visual & Narrative Content Analysis**
  - **Objective**: Implement AI prompt pipelines to analyze extracted frames for visual style, typography, color palette, and narrative structure.
  - **Acceptance Criteria**: Raw media yields a validated `ContentAnalysis` object matching `AnalysisSchema`.

- [ ] **2.3 Audio Transcript & OCR Signal Extraction**
  - **Objective**: Integrate local or API-based speech-to-text and text overlay OCR into the analysis pipeline.
  - **Acceptance Criteria**: Video transcript and onscreen captions merged into the unified analysis payload.

---

## Phase 3 — Creative DNA Extraction & Modeling

- [ ] **3.1 Creative DNA Schema Definition**
  - **Objective**: Define Zod schemas and TypeScript domain models for `CreativeDNA` (*Content*, *Visual*, *Editing*, *Carousel*, *SingleImage*).
  - **Acceptance Criteria**: Full domain models validated with unit tests for edge cases and malformed AI outputs.

- [ ] **3.2 Creative DNA Extractor Service**
  - **Objective**: Transform `ContentAnalysis` outputs into a structured `CreativeDNA` record.
  - **Acceptance Criteria**: Deterministic and LLM-boosted extraction produces complete `CreativeDNA` JSON records.

- [ ] **3.3 Account & Profile DNA Aggregation**
  - **Objective**: Aggregate multiple `CreativeDNA` records into a unified `Brand` or `CreatorProfileDNA`.
  - **Acceptance Criteria**: Aggregates dominant patterns across multiple posts (average cut duration, color distribution, hook styles).

---

## Phase 4 — Reference Library & Vector Search

- [ ] **4.1 Reference Library Storage & Indexing**
  - **Objective**: Save analyzed content items and their `CreativeDNA` into Supabase with vector embeddings via `pgvector`.
  - **Acceptance Criteria**: References can be queried by tag, niche, format, and semantic similarity search.

- [ ] **4.2 Reference Explorer UI**
  - **Objective**: Build dashboard UI to browse, filter, search, and view detailed `CreativeDNA` breakdowns of reference items.
  - **Acceptance Criteria**: Interactive UI showing visual color swatches, narrative hooks, and editing rhythm graphs.

---

## Phase 5 — Content Strategy & Generation Engine

- [ ] **5.1 Brand DNA & Niche Context Integration**
  - **Objective**: Allow users to configure `Brand` profiles (tone of voice, target audience, visual guidelines, offer).
  - **Acceptance Criteria**: Brand context injected into content generation prompts.

- [ ] **5.2 Creative Adaptation & Reforging Pipeline**
  - **Objective**: Implement reverse-engineering generator combining `Reference DNA` + `User Idea` + `Brand Context`.
  - **Acceptance Criteria**: Generates original concepts, hooks, and full scripts preserving structural mechanisms while creating 100% original copy.

- [ ] **5.3 Storyboard & Shot List Generator**
  - **Objective**: Generate detailed scene-by-scene storyboard specifications and visual directions.
  - **Acceptance Criteria**: Output includes scene timing, visual description, text overlays, and audio cues.

---

## Phase 6 — Asset Generation Pipeline

- [ ] **6.1 Image Asset Generation (Gemini / Imagen)**
  - **Objective**: Generate background visuals and graphic assets based on visual direction prompts.
  - **Acceptance Criteria**: Image generation service yields high-resolution assets stored in Supabase Storage.

- [ ] **6.2 Audio & Voiceover Integration**
  - **Objective**: Generate or process voiceover audio tracks and align timestamps with visual storyboard.
  - **Acceptance Criteria**: Synchronized audio track stored and attached to generated content project.

---

## Phase 7 — Video Specification DSL & Remotion Engine

- [ ] **7.1 Video Specification Schema (DSL)**
  - **Objective**: Design strict `VideoSpecification` JSON schema mapping scenes, layers, typography, transitions, and audio elements.
  - **Acceptance Criteria**: Zod schema fully validates valid Remotion composition parameters.

- [ ] **7.2 Remotion Base Compositions & Render Templates**
  - **Objective**: Build modular Remotion components (Hook Scene, Text Overlay, Caption Renderer, Transition Layer).
  - **Acceptance Criteria**: Components dynamically adjust according to input `VideoSpecification` props.

- [ ] **7.3 Remotion Player Preview UI**
  - **Objective**: Embed `@remotion/player` in the dashboard to preview generated videos in real time before rendering.
  - **Acceptance Criteria**: In-browser video player reflects real-time edits to the `VideoSpecification`.

---

## Phase 8 — Deterministic Video Rendering Pipeline

- [ ] **8.1 Server-Side Remotion Rendering Service**
  - **Objective**: Wrap `@remotion/cli` / `@remotion/lambda` in a server background rendering service.
  - **Acceptance Criteria**: Render job consumes `VideoSpecification` and exports high-quality MP4 to storage.

- [ ] **8.2 Render Job Tracking & Progress System**
  - **Objective**: Track render progress states (`pending`, `processing`, `completed`, `failed`).
  - **Acceptance Criteria**: Real-time progress updates surfaced in UI via polling or WebSockets.

---

## Phase 9 — Ingestion Connectors (Instagram & Social Platforms)

- [ ] **9.1 Public Post & Profile URL Ingestion Abstraction**
  - **Objective**: Extend `ContentSource` interface to handle public social media links safely.
  - **Acceptance Criteria**: URL input normalizes public post metadata and fetches accessible media streams.

---

## Phase 10 — Production Hardening & Performance Optimization

- [ ] **10.1 Background Job Queue Integration**
  - **Objective**: Integrate background job processor (e.g. Inngest / Trigger.dev) for heavy FFmpeg and AI pipelines.
  - **Acceptance Criteria**: Long-running ingestion, analysis, and rendering operations execute asynchronously without blocking HTTP requests.

- [ ] **10.2 Comprehensive Testing & Telemetry**
  - **Objective**: Add unit tests for domain services, integration tests for AI providers, and error tracking.
  - **Acceptance Criteria**: Test suite passes in CI/CD pipeline.
