import { useState } from 'react';
import ElectricBorder from './components/ElectricBorder';
import Lightfall from './components/Lightfall';
import RotatingText from './components/RotatingText';
import './App.css';

const STACK_PILLS = [
  'Kotlin 2.4.21',
  'Jetpack Compose BOM 2024.09.00',
  'Room 2.7.0',
  'DataStore 1.1.7',
  'Firebase AI + App Check (BOM 35.1.0)',
  'Android API 24–36'
];

const DIAGRAMS = [
  {
    type: 'Architecture Diagram',
    title: '1. Runtime Architecture',
    description:
      'High-level component topology mapping the Android OS application sandbox, live notification ingestion, Jetpack Compose MVVM shell, local persistence stores, and the Firebase App Check → Gemini AI boundary.',
    bullets: [
      '12 components spanning OS inputs, Android sandbox, and Gemini cloud',
      'Centralized VeriPayViewModel StateFlow orchestration across 5 screens',
      'veripay_ai_ledger.db (Room) and veripay_preferences (DataStore)'
    ],
    htmlHref: '/architecture.html',
    jsonHref: '/architecture.json',
    borderColor: '#34d399',
    glowColor: '#10b981'
  },
  {
    type: 'Sequence Diagram',
    title: '2. Payment Verification Sequence',
    description:
      'Chronological trace from incoming bank notification capture to receipt Vision OCR, resilient model fallback, local 12-digit UTR & amount cross-checking, and spoken Hindi/English alerts.',
    bullets: [
      '4 lifecycle segments across 8 participants',
      'gemini-4-hydrogen (25s) with gemini-3.5-flash-lite (35s) fallback',
      'Exact UTR match with ±₹0.50 tolerance and emergency vibration'
    ],
    htmlHref: '/sequence.html',
    jsonHref: '/sequence.json',
    borderColor: '#22d3ee',
    glowColor: '#06b6d4'
  },
  {
    type: 'Data Flow Diagram',
    title: '3. Trust Boundary & Data Flow',
    description:
      'Five-stage data custody and privacy lineage contrasting strictly on-device telemetry and Room tables against App-Check-attested cloud inference payloads.',
    bullets: [
      'Offline Context Risk (+45 call, +50 remote app, +35 collect, +40 VPA)',
      'Only ≤1280px downscaled images, SMS, and Voice Q&A reach Gemini',
      'App-private FileProvider captures under cache/captures/'
    ],
    htmlHref: '/dataflow.html',
    jsonHref: '/dataflow.json',
    borderColor: '#34d399',
    glowColor: '#06b6d4'
  },
  {
    type: 'Lifecycle Diagram',
    title: '4. Verification & Scam Shield Lifecycle',
    description:
      'State transition machine tracing every incoming receipt, SMS, and UPI request from local screening through cloud fallback, retryable errors, and critical threat containment.',
    bullets: [
      '11 states covering Safe, Caution, Critical, and Error/Retry outcomes',
      'Pulsing EmergencyRiskOverlay triggered on CRITICAL scores (≥70)',
      'One-tap VPA blocking persisted locally in Room scam_vpas'
    ],
    htmlHref: '/lifecycle.html',
    jsonHref: '/lifecycle.json',
    borderColor: '#22d3ee',
    glowColor: '#10b981'
  }
];

export default function App() {
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <div className="portal-shell">
      <div className="lightfall-backdrop" aria-hidden="true">
        <Lightfall
          colors={['#10b981', '#34d399', '#06b6d4', '#a7f3d0']}
          backgroundColor="#10b981"
          speed={0.32}
          streakCount={3}
          streakWidth={0.85}
          streakLength={1.15}
          density={0.62}
          twinkle={0.3}
          glow={0.95}
          backgroundGlow={0.16}
          headGlow={0.62}
          depth={0.55}
          bloom={0.38}
          zoom={3}
          opacity={0.92}
          fade={0.14}
          mouseInteraction
          mouseStrength={0.45}
          mouseRadius={0.45}
          mouseDampening={0.15}
          lens={0.5}
          holdToWarp
          intro
          paused={motionPaused}
        />
        <div className="backdrop-vignette" />
      </div>

      <div className="container">
        <header className="hero-header">
          <div className="hero-top-row">
            <div className="badge-header">
              <span>&#x1F6E1;&#xFE0F; System Specification</span>
            </div>
            <button
              type="button"
              className="motion-toggle"
              onClick={() => setMotionPaused(prev => !prev)}
              title="Toggle Lightfall WebGL backdrop animation"
            >
              <span className={`motion-dot ${motionPaused ? 'is-paused' : ''}`} />
              {motionPaused ? 'Effects Paused' : 'Effects Live · Hold to Warp'}
            </button>
          </div>

          <h1 className="hero-title">
            <span className="hero-title-brand">VeriPay-AI</span>
            <RotatingText
              texts={['Architecture', 'Trust Flow', 'Data Lineage', 'Shield Lifecycle']}
              effect="slide"
              direction="up"
              highlight
              highlightColor="#10b981"
              staggerFrom="last"
              staggerDuration={0.025}
              splitLevelClassName="rotate-mask"
              mainClassName="hero-rotating-pill"
              rotationInterval={2400}
              auto={!motionPaused}
              pauseOnHover
            />
          </h1>
          <p className="lead-description">
            <strong>VeriPay-AI</strong> is a voice-first, bilingual (Hindi &amp; English) Android application that
            protects small merchants and senior citizens from UPI social-engineering scams. It combines on-device bank
            notification ingestion, TRAI DLT heuristics, offline Context Risk scoring, and Room SQLite persistence with
            Firebase AI Logic (Gemini Vision &amp; NLP) attested via Firebase App Check.
          </p>

          <div className="stack-strip">
            {STACK_PILLS.map(pill => (
              <span key={pill} className="stack-pill">
                {pill}
              </span>
            ))}
          </div>
        </header>

        <main className="grid">
          {DIAGRAMS.map(diagram => (
            <ElectricBorder
              key={diagram.title}
              color={diagram.borderColor}
              glowColor={diagram.glowColor}
              speed={0.85}
              chaos={0.42}
              spread={0.45}
              strands={2}
              thickness={1.25}
              glow={0.48}
              intensity={0.68}
              arcs={0.65}
              flicker={0.35}
              borderRadius={16}
              active={!motionPaused}
              intro
              interactive
              cursorRadius={90}
              className="card-electric-wrap"
            >
              <article className="card">
                <div className="card-header">
                  <span className="card-type">{diagram.type}</span>
                </div>
                <h2 className="card-title">{diagram.title}</h2>
                <p className="card-desc">{diagram.description}</p>
                <ul className="card-meta">
                  {diagram.bullets.map(bullet => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <div className="card-actions">
                  <a className="btn-primary" href={diagram.htmlHref}>
                    View Diagram &rarr;
                  </a>
                  <a className="btn-secondary" href={diagram.jsonHref}>
                    JSON Source
                  </a>
                </div>
              </article>
            </ElectricBorder>
          ))}
        </main>

        <footer>
          <p>
            Generated with <strong>Archify 3.2.0</strong> &bull; Grounded in repository evidence from{' '}
            <a
              href="https://github.com/Ashutosh6226Tiwari/veripay-ai"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ashutosh6226Tiwari/veripay-ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
