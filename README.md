# VeriPay-AI Architecture & System Design

Interactive architectural diagrams and system models for [VeriPay-AI](https://github.com/Ashutosh6226Tiwari/veripay-ai), a voice-first, bilingual (Hindi & English) Android UPI scam-detection app built with Kotlin, Jetpack Compose, Room SQLite, and Firebase AI Logic.

The portal is a Vite + React static web app featuring the WebGL2 [`<Lightfall />`](src/components/Lightfall.jsx) backdrop, [`<RotatingText />`](src/components/RotatingText.jsx) hero switcher, and [`<ElectricBorder />`](src/components/ElectricBorder.jsx) card frames from React Bits, serving the standalone Archify `3.2.0` HTML diagrams from [`public/`](public).

## Overview

VeriPay-AI protects small retail merchants and senior citizens against edited UPI payment screenshots, spoofed non-DLT banking SMS messages, active phone/VoIP call coercion during UPI Collect requests, and remote screen-sharing traps (AnyDesk, TeamViewer, TeamViewer QuickSupport, RustDesk). Local notification ingestion, TRAI DLT heuristics, Room ledger cross-checking, and Context Risk scoring run on-device, while multimodal receipt OCR, SMS NLP, and voice Q&A use Google Gemini (`gemini-4-hydrogen` with `gemini-3.5-flash-lite` fallback) through Firebase AI Logic protected by Firebase App Check.

## Diagrams

All diagrams are self-contained, interactive standalone HTML artifacts generated with Archify `3.2.0` and served at root paths from `public/`:

1. **[Runtime Architecture (`public/architecture.html`)](public/architecture.html)** (`/architecture.html`)
   * **Scope**: High-level component topology across 12 components.
   * **Highlights**: Android OS application sandbox (`com.aistudio.veripayai.vkrmzq`), `BankNotificationListener` + `NotificationEventBus`, `VeriPayViewModel` StateFlow hub, Room SQLite (`veripay_ai_ledger.db`), DataStore (`veripay_preferences`), and Firebase App Check + AI Logic boundary.
   * **Source**: [`public/architecture.json`](public/architecture.json)

2. **[Payment Verification Sequence (`public/sequence.html`)](public/sequence.html)** (`/sequence.html`)
   * **Scope**: Chronological execution trace across 8 participants and 4 phases.
   * **Highlights**: Live bank credit ingestion &rarr; `<=1280px` screenshot vision OCR with 25s timeout & `gemini-3.5-flash-lite` fallback &rarr; on-device 12-digit UTR & ₹0.50 tolerance match &rarr; `risk_events` audit + Hindi/English TTS.
   * **Source**: [`public/sequence.json`](public/sequence.json)

3. **[Trust Boundary & Data Flow (`public/dataflow.html`)](public/dataflow.html)** (`/dataflow.html`)
   * **Scope**: 5-stage data custody and privacy lineage.
   * **Highlights**: Shows that raw notification logs, Room tables, and offline Context Risk telemetry stay strictly on-device, while only <=1280px downscaled screenshots, pasted SMS, and voice Q&A cross the Firebase App Check boundary.
   * **Source**: [`public/dataflow.json`](public/dataflow.json)

4. **[Verification & Scam Shield Lifecycle (`public/lifecycle.html`)](public/lifecycle.html)** (`/lifecycle.html`)
   * **Scope**: 11-state transaction and threat evaluation state machine.
   * **Highlights**: Maps `Captured` &rarr; `Screening` &rarr; `Evaluating` &rarr; `Safe` / `Caution` / `Critical`, timeout fallback & offline retry paths, pulsing `EmergencyRiskOverlay`, and local VPA blocking in `scam_vpas`.
   * **Source**: [`public/lifecycle.json`](public/lifecycle.json)

## Local Development & Vercel Deployment

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Build production static bundle (outputs to dist/)
npm run build

# Deploy to Vercel
vercel --prod
```

Vercel automatically detects the Vite framework (`vercel.json`) and serves `dist/` alongside `/architecture.html`, `/sequence.html`, `/dataflow.html`, `/lifecycle.html`, and their `.json` sources.
