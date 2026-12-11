# VeriPay-AI Architecture & System Design

Interactive architectural diagrams and system models for [VeriPay-AI](https://github.com/Ashutosh6226Tiwari/veripay-ai), a voice-first, bilingual (Hindi & English) Android UPI scam-detection app built with Kotlin, Jetpack Compose, ML Kit OCR, on-device TF-IDF + Logistic Regression smishing detection, Room SQLite, Firebase AI Logic, and an optional FastAPI + PaddleOCR companion backend.

The portal is a Vite + React static web app featuring the WebGL2 [`<Lightfall />`](src/components/Lightfall.jsx) backdrop, [`<RotatingText />`](src/components/RotatingText.jsx) hero switcher, [`<BounceCards />`](src/components/BounceCards.jsx) interactive app screen showcase, and [`<ElectricBorder />`](src/components/ElectricBorder.jsx) card frames from React Bits, serving the standalone Archify `3.2.0` HTML diagrams from [`public/`](public).

## Overview

VeriPay-AI protects small retail merchants and senior citizens against edited UPI payment screenshots, spoofed non-DLT banking SMS messages, active phone/VoIP call coercion during UPI Collect requests, and remote screen-sharing traps (AnyDesk, TeamViewer, TeamViewer QuickSupport, RustDesk). Offline Step 1 execution combines bundled ML Kit Text Recognition (`OnDeviceOcrEngine`), an on-device 9,214-feature TF-IDF + Logistic Regression smishing model (`SmishingClassifier` reading `assets/smishing_model.json`), TRAI DLT rules, Room ledger cross-checking, and Context Risk scoring. In Hybrid mode, Google Gemini (`gemini-4-hydrogen` with `gemini-3.5-flash-lite` fallback via Firebase AI Logic + App Check) provides threshold-gated second opinions (`[0.30, 0.70]` uncertainty or rule/ML disagreement) and visual tampering cues, while `FastApiSecurityClient` optionally connects to `backend/main.py` (`PaddleOCR`, `scikit-learn`, SQLite).

## Diagrams

All diagrams are self-contained, interactive standalone HTML artifacts generated with Archify `3.2.0` against `HEAD` `b9e76953f2de132b5eb253d3750faa26488ef382` and served at root paths from `public/`:

1. **[Hybrid Runtime Architecture (`public/architecture.html`)](public/architecture.html)** (`/architecture.html`)
   * **Scope**: High-level component topology across 15 components.
   * **Highlights**: Android OS application sandbox (`com.aistudio.veripayai.vkrmzq`), `OnDeviceOcrEngine` + `SmishingClassifier`, `BankNotificationListener` + `NotificationEventBus`, 3-mode `VeriPayViewModel`, Room SQLite (`veripay_ai_ledger.db`), DataStore (`veripay_preferences`), Firebase App Check + AI Logic, and optional FastAPI + PaddleOCR backend.
   * **Source**: [`public/architecture.json`](public/architecture.json)

2. **[Hybrid Verification Sequence (`public/sequence.html`)](public/sequence.html)** (`/sequence.html`)
   * **Scope**: Chronological execution trace across 8 participants and 4 phases.
   * **Highlights**: Instant offline Step 1 ML Kit OCR / TF-IDF check &rarr; Room `bank_alerts` lookup &rarr; conditional Step 2 Gemini escalation (`[0.30, 0.70]` / disagreement) or FastAPI REST call with non-suppression merge &rarr; `risk_events` audit + Hindi/English TTS.
   * **Source**: [`public/sequence.json`](public/sequence.json)

3. **[Trust Boundary & Data Flow (`public/dataflow.html`)](public/dataflow.html)** (`/dataflow.html`)
   * **Scope**: 5-stage data custody and privacy lineage.
   * **Highlights**: Contrasts `LOCAL_ML_ONLY` on-device execution and offline Context Risk telemetry against threshold-gated Firebase App Check Gemini payloads and optional LAN FastAPI REST endpoints.
   * **Source**: [`public/dataflow.json`](public/dataflow.json)

4. **[Hybrid Verification & Shield Lifecycle (`public/lifecycle.html`)](public/lifecycle.html)** (`/lifecycle.html`)
   * **Scope**: 11-state verification and threat containment state machine.
   * **Highlights**: Maps `Captured` &rarr; `Local Check` &rarr; `Evaluating` &rarr; `Safe` / `Caution` (`POSSIBLE_SCAM` / `35-69`) / `Critical`, offline Step 1 fallback, pulsing `EmergencyRiskOverlay`, and local VPA blocking in `scam_vpas`.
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
