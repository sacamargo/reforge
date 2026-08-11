# ADR-004: Local FFmpeg Pre-Processing for Cost-Efficient AI Ingestion

## Status
Accepted

## Context
Streaming full high-resolution 30 FPS video files directly into multimodal LLM APIs consumes excessive token quotas and increases network latency.

## Decision
All uploaded or ingested video assets will be pre-processed locally using FFmpeg before LLM invocation. FFmpeg extracts downsampled keyframes (1 frame per scene cut or every 2 seconds), downsampled audio samples, and technical metadata. Only extracted signals are transmitted to the Gemini API.

## Consequences
- **Positive**: Dramatically reduces API cost, speeds up AI response latency, enables local metadata extraction.
- **Negative**: Requires system FFmpeg binary dependency in development and production container environments.
