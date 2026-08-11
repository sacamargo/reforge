# Reforge

> **Analyze. Deconstruct. Reforge.**

Reforge is an AI-powered content intelligence and creation platform designed to reverse-engineer viral and high-performing social media content (Instagram Reels, Carousels, Posts) into structured **Creative DNA** and generate original, brand-aligned content.

---

## 💡 Core Vision

Reforge shifts content creation from blind copying to **strategic creative reverse engineering**:

```text
REFERENCE CONTENT ──► ANALYZE ──► DECONSTRUCT ──► CREATIVE DNA ──► ADAPT TO BRAND ──► REFORGE ──► ORIGINAL CONTENT
```

By extracting underlying narrative hooks, visual compositions, pacing, color palettes, and editing structures, Reforge enables creators and brands to generate high-quality original content systematically.

---

## 🏗 System Architecture

Reforge is built around a decoupled **Domain-First Architecture**:

```text
                    +--------------------------------+
                    |    Next.js 15 (App Router)     |
                    |  UI Components & API Routes    |
                    +---------------+----------------+
                                    |
                                    v
                    +--------------------------------+
                    |          Domain Layer          |
                    | Models, Creative DNA, Services |
                    +-------+----------------+-------+
                            |                |
           +----------------+                +----------------+
           v                                                  v
+----------------------+                            +-------------------+
| Infrastructure Layer |                            |  Remotion Engine  |
| - Gemini AI Provider |                            | - Video Spec DSL  |
| - FFmpeg Processing  |                            | - Remotion Comps  |
| - Supabase DB/Store  |                            | - MP4 Renderer    |
+----------------------+                            +-------------------+
```

### Key Technical Pillars

1. **AI Provider Abstraction**: Seamless integration with **Google Gemini** (Gemini 2.5 Flash / Flash Lite for rapid multimodal extraction; Gemini Pro for deep reasoning), pluggable for future models.
2. **Structured AI Validation**: Enforced JSON outputs using strict Zod schemas.
3. **Cost Optimization Pipeline**: Pre-processing media locally using **FFmpeg** (frame extraction, audio transcripts, OCR) before invoking LLM APIs.
4. **Deterministic Remotion Engine**: Separates content decision (*WHAT* to render via Video Specification DSL) from video generation (*HOW* to render via Remotion).
5. **Multi-Tenancy**: Built with Workspaces and Brand isolation powered by Supabase RLS and `pgvector` for semantic reference search.

---

## 🛠 Tech Stack

* **Frontend**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, `shadcn/ui`
* **AI Processing**: Google Gemini API (`@google/genai`), Zod Schema Validation
* **Media Processing**: FFmpeg / `fluent-ffmpeg`
* **Video Rendering**: Remotion (`@remotion/player`, `@remotion/cli`)
* **Database & Storage**: Supabase PostgreSQL + `pgvector`, Supabase Storage
* **Authentication**: Supabase Auth

---

## 📂 Project Structure

```text
reforge/
├── app/                        # Next.js App Router (Pages & API endpoints)
├── components/                 # UI components (shadcn/ui, layout, dashboard)
├── domain/                     # Pure domain models, interfaces, and business services
├── infrastructure/             # Concrete implementations (Gemini AI, FFmpeg, Supabase)
├── schemas/                    # Zod validation schemas for AI outputs & Video Specs
├── remotion/                   # Remotion root, compositions, and templates
├── docs/                       # Comprehensive architecture, product, and ADR docs
├── git-flow.md                 # Branching and commit rules
└── task.md                     # Engineering roadmap & acceptance criteria
```

---

## 🚀 Getting Started

### Prerequisites

* Node.js >= 20.x
* npm >= 10.x
* FFmpeg (installed locally or available via system PATH)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/sacamargo/reforge.git
   cd reforge
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your `GEMINI_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Documentation

* [Git Flow Guidelines](git-flow.md)
* [Engineering Task Roadmap](task.md)
* [System Architecture](docs/architecture/system-architecture.md)
* [Domain Model & Creative DNA](docs/architecture/domain-model.md)
* [AI Provider Architecture](docs/architecture/ai-architecture.md)
* [Media Pipeline](docs/architecture/media-pipeline.md)
* [Rendering Architecture](docs/architecture/rendering-architecture.md)

---

## 📄 License

Private & Proprietary. All rights reserved.
