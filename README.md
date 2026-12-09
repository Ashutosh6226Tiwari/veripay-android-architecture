# VeriPay-AI Architecture & System Design

Interactive architectural diagrams and system models for [VeriPay-AI](https://github.com/Ashutosh6226Tiwari/veripay-ai), a voice-first, bilingual (Hindi & English) Android UPI scam-detection app built with Kotlin, Jetpack Compose, Room SQLite, and Firebase AI Logic.

## Overview

VeriPay-AI protects small retail merchants and senior citizens against edited UPI payment screenshots, spoofed non-DLT banking SMS messages, active phone/VoIP call coercion during UPI Collect requests, and remote screen-sharing traps (AnyDesk, TeamViewer, TeamViewer QuickSupport, RustDesk). Local notification ingestion, TRAI DLT heuristics, Room ledger cross-checking, and Context Risk scoring run on-device, while multimodal receipt OCR, SMS NLP, and voice Q&A use Google Gemini (`gemini-4-hydrogen` with `gemini-3.5-flash-lite` fallback) through Firebase AI Logic protected by Firebase App Check.

## Diagrams

All diagrams are self-contained, interactive standalone HTML artifacts generated with Archify `3.2.0`:

1. **[Runtime Architecture (`architecture.html`)](architecture.html)**
   * **Scope**: High-level component topology across 12 components.
   * **Highlights**: Android OS application sandbox (`com.aistudio.veripayai.vkrmzq`), `BankNotificationListener` + `NotificationEventBus`, `VeriPayViewModel` StateFlow hub, Room SQLite (`veripay_ai_ledger.db`), DataStore (`veripay_preferences`), and Firebase App Check + AI Logic boundary.
   * **Source**: [`architecture.json`](architecture.json)

2. **[Payment Verification Sequence (`sequence.html`)](sequence.html)**
   * **Scope**: Chronological execution trace across 8 participants and 4 phases.
   * **Highlights**: Live bank credit ingestion &rarr; `<=1280px` screenshot vision OCR with 25s timeout & `gemini-3.5-flash-lite` fallback &rarr; on-device 12-digit UTR & ₹0.50 tolerance match &rarr; `risk_events` audit + Hindi/English TTS.
   * **Source**: [`sequence.json`](sequence.json)

3. **[Trust Boundary & Data Flow (`dataflow.html`)](dataflow.html)**
   * **Scope**: 5-stage data custody and privacy lineage.
   * **Highlights**: Shows that raw notification logs, Room tables, and offline Context Risk telemetry stay strictly on-device, while only <=1280px downscaled screenshots, pasted SMS, and voice Q&A cross the Firebase App Check boundary.
   * **Source**: [`dataflow.json`](dataflow.json)

4. **[Verification & Scam Shield Lifecycle (`lifecycle.html`)](lifecycle.html)**
   * **Scope**: 11-state transaction and threat evaluation state machine.
   * **Highlights**: Maps `Captured` &rarr; `Screening` &rarr; `Evaluating` &rarr; `Safe` / `Caution` / `Critical`, timeout fallback & offline retry paths, pulsing `EmergencyRiskOverlay`, and local VPA blocking in `scam_vpas`.
   * **Source**: [`lifecycle.json`](lifecycle.json)

## Local Viewing & Vercel Deployment

Open `index.html` locally in any modern browser, or deploy the folder directly as a static site on Vercel (`veripay-architecture`):

```bash
# Preview locally
start index.html

# Deploy with Vercel CLI (optional)
vercel --prod
```

No build step or server runtime is required.
