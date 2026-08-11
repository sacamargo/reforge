# Reforge — System Architecture

This document describes the high-level system architecture and component design for Reforge.

---

## 1. Architectural Style & Principles

Reforge uses a **Decoupled Monolith (Hexagonal / Layered Architecture)** built within Next.js 15. 

### Core Principles
- **Domain First**: Core concepts (`CreativeDNA`, `ContentAnalysis`, `VideoSpecification`, `Brand`) are isolated from framework and third-party SDK dependencies.
- **Provider Abstractions**: AI providers, media processors, storage backends, and video renderers are accessed via interfaces.
- **Strict Schema Enforcement**: Zod schemas validate domain DTOs and AI JSON responses.
- **Deterministic Rendering**: Content decision logic generates a declarative JSON specification (`VideoSpecification`), which Remotion renders into MP4 deterministically.

---

## 2. High-Level System Layers

```text
+-----------------------------------------------------------------------+
|                           User Interface                              |
|   Next.js App Router (Pages, Components, Tailwind CSS, shadcn/ui)    |
+-----------------------------------+-----------------------------------+
                                    |
                                    v
+-----------------------------------------------------------------------+
|                           Application Layer                           |
|       Use Cases, API Route Handlers, Ingestion & Analysis Orchestrator |
+-----------------------------------+-----------------------------------+
                                    |
                                    v
+-----------------------------------------------------------------------+
|                             Domain Layer                              |
|      Entities, Aggregates, Domain Services, Repositories Interfaces   |
+-------------------+-------------------------------+-------------------+
                    |                               |
                    v                               v
+-----------------------------------+   +-------------------------------+
|       Infrastructure Layer        |   |        Remotion Engine        |
| - Gemini AI Provider (multimodal) |   | - Video Spec DSL Parser       |
| - FFmpeg Local Media Processor    |   | - Remotion React Compositions |
| - Supabase Postgres & Storage     |   | - Headless MP4 Renderer       |
+-----------------------------------+   +-------------------------------+
```

---

## 3. Key Subsystems

### A. Ingestion & Pre-Processing Subsystem
Receives raw user uploads or social media references. FFmpeg normalizes media streams, extracts keyframes (downsampled for low API costs), extracts audio tracks, and generates thumbnails.

### B. AI Intelligence & Creative DNA Subsystem
Submits normalized media signals to Google Gemini (via `GeminiProvider`). Receives JSON matching `AnalysisSchema` and extracts structured `CreativeDNA` (visual style, narrative mechanics, editing pacing).

### C. Content Strategy & Reforging Engine
Combines `CreativeDNA` from reference content with `BrandContext` and `UserIdea` to generate original hooks, scripts, storyboards, and visual directions without reproducing copyrighted assets.

### D. Video Specification & Remotion Subsystem
Transforms generated storyboards into a declarative `VideoSpecification` DSL. Feeds the DSL into Remotion for real-time web previews and server-side MP4 renders.
