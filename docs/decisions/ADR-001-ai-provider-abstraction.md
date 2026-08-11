# ADR-001: AI Provider Abstraction

## Status
Accepted

## Context
Reforge relies heavily on multimodal AI models for visual content analysis, script generation, and Video Specification DSL construction. Initially, the developer utilizes Google Gemini API (with Google AI Pro benefits). However, model capabilities and pricing evolve rapidly, and locking the core domain logic directly to Gemini SDK calls would create technical debt.

## Decision
We will define an explicit `AIProvider` interface in the domain layer (`domain/interfaces/ai-provider.interface.ts`). The application layer will only interact with this interface. The concrete implementation (`GeminiProvider`) will reside in `infrastructure/ai/gemini-provider.ts` using the official `@google/genai` SDK.

## Alternatives Considered
- Direct coupling to Gemini SDK inside API routes. (Rejected: hard to test and swap models).
- Using LangChain/LlamaIndex. (Rejected: adds heavy overhead and unnecessary abstraction layers).

## Consequences
- **Positive**: Seamless ability to plug in OpenAI, Anthropic, or local open-weights models in the future. Clean unit testing via mock providers.
- **Negative**: Requires writing mapping logic between provider SDK outputs and internal Zod domain schemas.
