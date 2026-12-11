import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import BounceCards from './components/BounceCards';
import ElectricBorder from './components/ElectricBorder';
import Lightfall from './components/Lightfall';
import RotatingText from './components/RotatingText';
import './App.css';

const STACK_PILLS = [
  'Kotlin 2.4.21',
  'Jetpack Compose BOM 2024.09.00',
  'ML Kit OCR 16.0.1',
  'TF-IDF + LogReg (9,214 features)',
  'Room 2.7.0',
  'FastAPI + PaddleOCR',
  'Firebase AI + App Check',
  'Android API 24–36'
];

const APP_SCREENS = [
  {
    src: '/screenshots/home.jpg',
    alt: 'VeriPay-AI Home Shield Dashboard',
    title: 'Home Shield Dashboard',
    caption: 'Dual Merchant & Elderly Shield mode switcher, live permission health, and verified Room UTR ledger.',
    diagramHref: '/architecture.html',
    diagramLabel: 'Open Runtime Architecture'
  },
  {
    src: '/screenshots/scan.jpg',
    alt: 'Merchant Receipt & ML Kit OCR Verifier',
    title: 'Receipt Verifier (ML Kit + Gemini)',
    caption: 'Offline ML Kit OCR + fuzzy UTR recovery with optional Gemini Vision tampering check against Room bank_alerts.',
    diagramHref: '/sequence.html',
    diagramLabel: 'Open Verification Sequence'
  },
  {
    src: '/screenshots/sms.jpg',
    alt: 'Hybrid SMS Smishing Analyzer',
    title: 'Hybrid SMS Smishing Analyzer',
    caption: 'Instant offline TF-IDF + LogReg & DLT rules (Step 1) with gated Gemini second opinion in [0.30, 0.70].',
    diagramHref: '/dataflow.html',
    diagramLabel: 'Open Trust & Data Flow'
  },
  {
    src: '/screenshots/security.jpg',
    alt: 'Elderly Context Risk Guard',
    title: 'Context Risk Guard',
    caption: '100% offline risk scoring combining active cellular/VoIP calls, AnyDesk/TeamViewer detection, and scam_vpas.',
    diagramHref: '/lifecycle.html',
    diagramLabel: 'Open Shield Lifecycle'
  },
  {
    src: '/screenshots/emergency_overlay.jpg',
    alt: 'Critical Scam Emergency Overlay',
    title: 'Emergency Risk Overlay',
    caption: 'Full-screen pulsing alert with emergency vibration, Hindi/English TTS warning, and one-tap VPA blocking.',
    diagramHref: '/lifecycle.html',
    diagramLabel: 'Open Shield Lifecycle'
  }
];

const DIAGRAMS = [
  {
    type: 'Architecture Diagram',
    title: '1. Hybrid Runtime Architecture',
    description:
      'Component topology across the Android OS sandbox, offline ML Kit OCR & TF-IDF SmishingClassifier, Room/DataStore persistence, Firebase App Check + Gemini AI, and optional FastAPI companion backend.',
    bullets: [
      '15 components spanning OS inputs, Android sandbox, Gemini cloud, and FastAPI server',
      'OnDeviceOcrEngine (ML Kit 16.0.1) + SmishingClassifier (assets/smishing_model.json)',
      '3 engine modes persisted in UserPreferences: Hybrid, Offline ML Only, FastAPI Server'
    ],
    htmlHref: '/architecture.html',
    jsonHref: '/architecture.json',
    borderColor: '#34d399',
    glowColor: '#10b981'
  },
  {
    type: 'Sequence Diagram',
    title: '2. Hybrid Verification Sequence',
    description:
      'Chronological trace showing instant offline Step 1 ML Kit OCR / TF-IDF scoring before conditional Step 2 Gemini escalation or FastAPI server calls, Room ledger match, and spoken Hindi/English alerts.',
    bullets: [
      '4 lifecycle segments across 8 participants (Offline Step 1 → Optional Step 2)',
      'Escalates SMS only in [0.30, 0.70] uncertainty or rule/ML disagreement',
      'Non-suppression merge with seamless fallback if Gemini or FastAPI is offline'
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
      'Five-stage data custody lineage proving offline ML & Room ledger confinement vs. threshold-gated Gemini payloads and optional OkHttp LAN FastAPI transmission.',
    bullets: [
      'LOCAL_ML_ONLY keeps receipts, SMS, Room tables, and Context Risk 100% on-device',
      'Hybrid mode gates Gemini SMS calls to [0.30, 0.70] or rule disagreement',
      'Optional FastAPI mode targets user-configured LAN base URL with local fallback'
    ],
    htmlHref: '/dataflow.html',
    jsonHref: '/dataflow.json',
    borderColor: '#34d399',
    glowColor: '#06b6d4'
  },
  {
    type: 'Lifecycle Diagram',
    title: '4. Hybrid Verification & Shield Lifecycle',
    description:
      '11-state lifecycle tracking every receipt, SMS, and UPI request from on-device Step 1 screening through conditional second-opinion merging, offline fallback, and critical threat containment.',
    bullets: [
      '11 states covering SAFE, POSSIBLE_SCAM caution, SCAM / Critical, and Offline Fallback',
      'Hard-rule overrides and non-suppression keep caution visible on AI disagreement',
      'Pulsing EmergencyRiskOverlay on CRITICAL (≥70) with local scam_vpas blocking'
    ],
    htmlHref: '/lifecycle.html',
    jsonHref: '/lifecycle.json',
    borderColor: '#22d3ee',
    glowColor: '#10b981'
  }
];

function getBounceLayout() {
  if (typeof window === 'undefined') {
    return { width: 640, height: 280, cardSize: 182, spread: 92, pushDistance: 140 };
  }
  if (window.innerWidth < 640) {
    return { width: 340, height: 210, cardSize: 126, spread: 48, pushDistance: 72 };
  }
  if (window.innerWidth < 840) {
    return { width: 520, height: 250, cardSize: 156, spread: 74, pushDistance: 112 };
  }
  return { width: 640, height: 280, cardSize: 182, spread: 92, pushDistance: 140 };
}

export default function App() {
  const [motionPaused, setMotionPaused] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedScreen, setSelectedScreen] = useState(null);
  const [bounceLayout, setBounceLayout] = useState(getBounceLayout);

  useEffect(() => {
    const onResize = () => setBounceLayout(getBounceLayout());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!selectedScreen) return undefined;
    const onKeyDown = event => {
      if (event.key === 'Escape') setSelectedScreen(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedScreen]);

  return (
    <MotionConfig reducedMotion="user">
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
                title="Toggle Lightfall, RotatingText, and ElectricBorder animations"
              >
                <span className={`motion-dot ${motionPaused ? 'is-paused' : ''}`} />
                {motionPaused ? 'Effects Paused' : 'Effects Live · Hold to Warp'}
              </button>
            </div>

            <h1 className="hero-title">
              <span className="hero-title-brand">VeriPay-AI</span>
              <RotatingText
                texts={['Architecture', 'Hybrid ML + OCR', 'Trust Flow', 'Shield Lifecycle']}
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
              <strong>VeriPay-AI</strong> is a voice-first, bilingual (Hindi &amp; English) Android application built on
              a <strong>hybrid offline-first ML + OCR + AI architecture</strong>. Bundled ML Kit Text Recognition, a
              9,214-feature TF-IDF + Logistic Regression smishing classifier, TRAI DLT heuristics, and Room SQLite run
              locally, with threshold-gated <strong>Google Gemini</strong> second opinions and an optional{' '}
              <strong>FastAPI + PaddleOCR</strong> companion backend.
            </p>

            <div className="stack-strip">
              {STACK_PILLS.map(pill => (
                <span key={pill} className="stack-pill">
                  {pill}
                </span>
              ))}
            </div>
          </header>

          <section className="bounce-showcase" aria-label="VeriPay-AI Android App Screen Previews">
            <div className="bounce-showcase-head">
              <span className="bounce-eyebrow">Interactive App Screens</span>
              <span className="bounce-hint">Hover to fan &middot; Click any card to inspect</span>
            </div>
            <div className="bounce-stage">
              <BounceCards
                images={APP_SCREENS}
                containerWidth={bounceLayout.width}
                containerHeight={bounceLayout.height}
                cardSize={bounceLayout.cardSize}
                spread={bounceLayout.spread}
                rotation={9}
                arc={14}
                pushDistance={bounceLayout.pushDistance}
                hoverScale={1.08}
                bounciness={0.62}
                animationDelay={0.25}
                animationStagger={0.07}
                borderWidth={3}
                borderColor="rgba(52, 211, 153, 0.85)"
                radius={22}
                shadow
                enableHover={!motionPaused}
                onCardClick={index => setSelectedScreen(APP_SCREENS[index])}
              />
            </div>
          </section>

          <main className="grid">
            {DIAGRAMS.map((diagram, cardIndex) => {
              const isHovered = hoveredCard === cardIndex;
              return (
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
                  <article
                    className="card"
                    onMouseEnter={() => setHoveredCard(cardIndex)}
                    onMouseLeave={() => setHoveredCard(prev => (prev === cardIndex ? null : prev))}
                  >
                    <motion.div
                      className="card-header"
                      initial={motionPaused ? false : { opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: cardIndex * 0.06 }}
                    >
                      <motion.span
                        className="card-type"
                        animate={
                          motionPaused
                            ? undefined
                            : {
                                borderColor: isHovered ? diagram.borderColor : 'rgba(255,255,255,0.08)',
                                color: isHovered ? '#ffffff' : '#cbd5e1'
                              }
                        }
                        transition={{ duration: 0.2 }}
                      >
                        {diagram.type}
                      </motion.span>
                    </motion.div>

                    <motion.h2
                      className="card-title"
                      initial={motionPaused ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      animate={
                        motionPaused
                          ? undefined
                          : {
                              x: isHovered ? 4 : 0,
                              color: isHovered ? diagram.borderColor : '#f8fafc'
                            }
                      }
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {diagram.title}
                    </motion.h2>

                    <motion.p
                      className="card-desc"
                      initial={motionPaused ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      animate={
                        motionPaused
                          ? undefined
                          : { color: isHovered ? '#cbd5e1' : '#a1b0c4' }
                      }
                      transition={{ duration: 0.32, delay: 0.05 }}
                    >
                      {diagram.description}
                    </motion.p>

                    <ul className="card-meta">
                      {diagram.bullets.map((bullet, bulletIndex) => (
                        <motion.li
                          key={bullet}
                          initial={motionPaused ? false : { opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          animate={
                            motionPaused
                              ? undefined
                              : {
                                  x: isHovered ? 5 : 0,
                                  color: isHovered ? '#e2e8f0' : '#a1b0c4'
                                }
                          }
                          transition={{
                            duration: 0.25,
                            delay: isHovered ? bulletIndex * 0.04 : cardIndex * 0.04 + bulletIndex * 0.04
                          }}
                        >
                          {bullet}
                        </motion.li>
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
              );
            })}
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

        <AnimatePresence>
          {selectedScreen && (
            <motion.div
              className="screen-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedScreen(null)}
            >
              <motion.div
                className="screen-modal"
                role="dialog"
                aria-modal="true"
                aria-label={selectedScreen.title}
                initial={{ opacity: 0, scale: 0.94, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                transition={{ duration: 0.2 }}
                onClick={event => event.stopPropagation()}
              >
                <div className="screen-modal-header">
                  <div>
                    <h3>{selectedScreen.title}</h3>
                    <p>{selectedScreen.caption}</p>
                  </div>
                  <button
                    type="button"
                    className="screen-modal-close"
                    onClick={() => setSelectedScreen(null)}
                    aria-label="Close screen preview"
                  >
                    &times;
                  </button>
                </div>
                <div className="screen-modal-body">
                  <img src={selectedScreen.src} alt={selectedScreen.alt} />
                </div>
                <div className="screen-modal-footer">
                  <a className="btn-primary" href={selectedScreen.diagramHref}>
                    {selectedScreen.diagramLabel} &rarr;
                  </a>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setSelectedScreen(null)}
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
