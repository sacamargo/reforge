# ADR-002: Remotion for Video Rendering via Declarative DSL

## Status
Accepted

## Context
Reforge needs to generate high-quality MP4 videos programmatically. Prompting LLMs to output raw Remotion React code directly is unreliable, nondeterministic, and hard to validate.

## Decision
We separate AI decision-making from rendering execution using a intermediate declarative JSON DSL (`VideoSpecification`). The AI generates a validated `VideoSpecification` object matching `VideoSpecSchema`. Remotion templates consume this DSL to render videos both in the browser (`@remotion/player`) and on the server (`@remotion/cli`).

## Alternatives Considered
- Direct AI generation of React code files. (Rejected: high syntax error rate).
- FFmpeg complex filter graphs. (Rejected: difficult text animation and motion design capabilities).

## Consequences
- **Positive**: 100% deterministic video output, instant real-time browser preview, reusable Remotion design templates.
- **Negative**: Requires maintaining and evolving the Video Specification DSL schema.
