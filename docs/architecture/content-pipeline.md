# Reforge — Content Strategy & Generation Pipeline

This document describes the transformation pipeline from Reference Creative DNA to Original Reforged Content.

---

## 1. The Core Transformation Principle

Reforge strictly separates **structural patterns** from **literal content execution**.

```text
REFERENCE DNA                     USER BRAND CONTEXT & IDEA
(Hook mechanism, Pacing,           (Target Audience, Tone,
 Visual style, CTA type)            Product, Specific Topic)
           │                                 │
           └────────────────┬────────────────┘
                            │
                            v
                   REFORGE ENGINE (AI)
                            │
                            v
                    ORIGINAL SCRIPT
                    STORYBOARD & SHOT LIST
                    VIDEO SPECIFICATION DSL
```

---

## 2. Generation Stages

1. **Idea & Brand Coupling**: The user provides a raw topic idea (e.g. *"3 architectural mistakes developers make"*). The system retrieves the active Brand guidelines and selects a high-performing Reference Creative DNA.
2. **Structural Scripting**: The AI constructs an original script adhering to the narrative pattern of the Reference DNA (e.g. Contrarian Hook -> Pain Point -> Solution -> Save CTA).
3. **Storyboard Generation**: The AI generates scene-by-scene timing, caption placements, visual descriptors, and audio triggers.
4. **Video Spec Output**: The storyboard is converted into a Remotion `VideoSpecification` JSON payload.
