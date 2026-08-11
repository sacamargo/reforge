# Reforge — Domain Model & Creative DNA Specifications

This document defines the core entities, domain models, and JSON schema structures for Reforge.

---

## 1. Domain Entities & Relationships

```text
User 1 ── * Workspace 1 ── * Brand 1 ── * ContentSource 1 ── * ContentItem
                                                                  │
                                            +---------------------+---------------------+
                                            │                     │                     │
                                            v                     v                     v
                                      ContentAnalysis       CreativeDNA           MediaAsset
                                                                  │
                                                                  v
                                                           GeneratedContent
                                                                  │
                                                                  v
                                                          VideoSpecification 1 ── * RenderJob ── * Render
```

---

## 2. Creative DNA Specifications

Creative DNA is the central structured intelligence unit in Reforge. It captures five distinct dimensions of successful social content.

### JSON Structure

```json
{
  "version": "1.0",
  "contentType": "reel",
  "content": {
    "hookType": "contrarian | question | bold_claim | visual_interrupt | curiosity_gap",
    "hookDurationSeconds": 2.5,
    "narrativeStructure": ["hook", "problem", "insight", "solution", "cta"],
    "emotionalMechanism": "urgency | relief | ambition | humor | shock",
    "ctaType": "comment | save | share | follow | click_link",
    "keyTakeaway": "string"
  },
  "visual": {
    "style": "minimal_editorial | dark_mode_tech | vibrant_bold | organic_lifestyle",
    "colorPalette": {
      "primary": "#0F172A",
      "secondary": "#38BDF8",
      "accent": "#F59E0B",
      "background": "#000000"
    },
    "typography": {
      "fontFamily": "Inter | Roboto | Montserrat | Serif",
      "weight": "bold | extra_bold",
      "textPlacement": "top_center | middle_center | bottom_third",
      "textDensity": "low | medium | high"
    },
    "composition": {
      "cameraFraming": "close_up | medium_shot | wide_shot",
      "subjectPositioning": "centered | rule_of_thirds",
      "lighting": "cinematic_dark | bright_flat | high_contrast"
    }
  },
  "editing": {
    "averageCutDurationSeconds": 1.8,
    "patternInterruptFrequencySeconds": 3.5,
    "captionStyle": {
      "highlightKeywords": true,
      "animation": "pop_in | word_by_word | fade"
    },
    "transitions": ["whip_pan", "zoom_in", "hard_cut"],
    "audioStructure": {
      "hasMusic": true,
      "musicPacing": "fast | moderate | slow",
      "hasVoiceover": true,
      "hasSoundEffects": true
    }
  }
}
```
