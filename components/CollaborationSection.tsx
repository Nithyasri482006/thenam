'use client'

import Link from 'next/link'
import {
  ArrowRight,
  Handshake,
  GraduationCap,
  Code2,
  Rocket,
  Film,
  Calendar,
} from 'lucide-react'

export default function CollaborationSection() {
  const clientCollaborations = [
    {
      slug: 'swekas-luxe',
      name: 'Swekas Luxe',
      domain: 'Luxury & Fashion Retail',
      logo: '/marquee-logos/swekas-luxe.png',
      collaborationNote:
        'Co-created a bespoke luxury e-commerce web platform with responsive visual merchandising, high-speed product filters, and friction-free checkout.',
      metrics: '3.4x Conversion Increase · Sub-second page loads',
    },
    {
      slug: 'pink-fish',
      name: 'Pink Fish',
      domain: 'Apparel & Lifestyle Brand',
      logo: '/marquee-logos/pink-fish.png',
      collaborationNote:
        'Engineered an ultra-fast mobile-first lifestyle retail experience with real-time stock availability, dynamic cart drawer, and interactive lookbooks.',
      metrics: '70% Mobile Traffic Optimization · 99.9% Uptime',
    },
    {
      slug: 'magizh-mahal',
      name: 'Magizh Mahal',
      domain: 'Hospitality & Event Venues',
      logo: '/marquee-logos/magizh-mahal.png',
      collaborationNote:
        'Collaborated on a real-time event booking and hall availability management portal with interactive visual walkthroughs and client lead routing.',
      metrics: '100% Automated Inquiries · Real-time Calendar Sync',
    },
    {
      slug: 'chennai-tales',
      name: 'Chennai Tales',
      domain: 'Digital Publishing & Media',
      logo: '/marquee-logos/chennai-tales.png',
      collaborationNote:
        'Architected a multi-format digital storytelling editorial portal, cultural archives, and high-speed bilingual content engine.',
      metrics: '50K+ Monthly Readers · 100/100 Core Web Vitals',
    },
  ]

  return (
    <>
      {/* ========================================================
          1. OUR COLLABORATIONS (INTERACTIVE REACT & SVG SECTION)
          ======================================================== */}
      <section
        id="collaboration"
        className="collab-models-section"
        aria-label="Collaboration Models & Synergy Network"
      >
        {/* Top-Left layered cyan/blue/green organic ribbon wave */}
        <div className="collab-corner-decor-tl" aria-hidden="true">
          <svg
            viewBox="0 0 380 280"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="collab-decor-svg"
          >
            <defs>
              <linearGradient id="tl-wave-cyan" x1="0" y1="0" x2="1" y2="0.8">
                <stop offset="0%" stopColor="#0284c7" stopOpacity="0.82" />
                <stop offset="45%" stopColor="#00c9f2" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#00c9f2" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="tl-wave-green" x1="0" y1="0" x2="0.9" y2="0.9">
                <stop offset="0%" stopColor="#16a34a" stopOpacity="0.88" />
                <stop offset="50%" stopColor="#84cc16" stopOpacity="0.62" />
                <stop offset="100%" stopColor="#84cc16" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="tl-wave-soft" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M -20 -20 L 290 -20 C 230 95, 115 105, 55 180 C 20 225, -10 240, -20 265 Z"
              fill="url(#tl-wave-soft)"
            />
            <path
              d="M -20 -20 L 200 -20 C 175 65, 110 85, 50 155 C 15 195, -5 215, -20 230 Z"
              fill="url(#tl-wave-cyan)"
            />
            <path
              d="M -20 -15 C 65 5, 120 45, 78 102 C 42 152, 5 150, -20 195 Z"
              fill="url(#tl-wave-green)"
            />
            {/* Small floating green accent leaf near top-left */}
            <path
              d="M 105 148 C 118 128, 134 122, 146 122 C 142 138, 126 148, 105 148 Z"
              fill="#65a30d"
              opacity="0.72"
            />
          </svg>
        </div>

        {/* Top-Right cyan dot matrix grid + floating blurred leaf */}
        <div className="collab-corner-decor-tr" aria-hidden="true">
          <svg viewBox="0 0 180 120" fill="none" className="collab-decor-svg">
            {[0, 1, 2, 3, 4, 5, 6].map((col) =>
              [0, 1, 2, 3].map((row) => {
                const colFade = (col + 1) / 7
                const rowFade = (4 - row) / 4
                return (
                  <circle
                    key={`tr-${col}-${row}`}
                    cx={16 + col * 23}
                    cy={12 + row * 20}
                    r={2.8 + col * 0.12}
                    fill="#0ea5e9"
                    opacity={Math.max(0.14, colFade * rowFade * 0.72)}
                  />
                )
              })
            )}
            <path
              d="M 38 110 C 48 92, 65 86, 78 88 C 72 104, 56 112, 38 110 Z"
              fill="#84cc16"
              opacity="0.65"
            />
          </svg>
        </div>

        {/* Bottom-Left cyan dot matrix grid + small crisp green leaf */}
        <div className="collab-corner-decor-bl" aria-hidden="true">
          <svg viewBox="0 0 210 120" fill="none" className="collab-decor-svg">
            {[0, 1, 2, 3, 4, 5, 6].map((col) =>
              [0, 1, 2, 3].map((row) => {
                const colFade = (7 - col) / 7
                const rowFade = (row + 1) / 4
                return (
                  <circle
                    key={`bl-${col}-${row}`}
                    cx={16 + col * 23}
                    cy={26 + row * 20}
                    r={2.8 + (6 - col) * 0.12}
                    fill="#38bdf8"
                    opacity={Math.max(0.14, colFade * rowFade * 0.65)}
                  />
                )
              })
            )}
            <path
              d="M 164 18 C 176 4, 192 2, 202 8 C 194 22, 178 24, 164 18 Z"
              fill="#65a30d"
              opacity="0.75"
            />
          </svg>
        </div>

        {/* Bottom-Right layered cyan/blue/green organic ribbon wave */}
        <div className="collab-corner-decor-br" aria-hidden="true">
          <svg
            viewBox="0 0 420 280"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="collab-decor-svg"
          >
            <defs>
              <linearGradient id="br-wave-cyan" x1="1" y1="1" x2="0" y2="0.2">
                <stop offset="0%" stopColor="#0284c7" stopOpacity="0.82" />
                <stop offset="50%" stopColor="#00c9f2" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#00c9f2" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="br-wave-green" x1="1" y1="1" x2="0.1" y2="0.1">
                <stop offset="0%" stopColor="#16a34a" stopOpacity="0.85" />
                <stop offset="55%" stopColor="#84cc16" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#84cc16" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="br-wave-soft" x1="1" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 440 300 L 70 300 C 135 205, 250 185, 325 110 C 375 60, 410 35, 440 20 Z"
              fill="url(#br-wave-soft)"
            />
            <path
              d="M 440 300 L 155 300 C 195 215, 275 185, 345 115 C 385 75, 415 65, 440 50 Z"
              fill="url(#br-wave-cyan)"
            />
            <path
              d="M 440 300 L 250 300 C 260 225, 315 160, 395 115 C 415 104, 430 98, 440 92 Z"
              fill="url(#br-wave-green)"
            />
            <path
              d="M 102 222 C 114 210, 128 212, 138 226 C 122 232, 108 232, 102 222 Z"
              fill="#65a30d"
              opacity="0.78"
            />
          </svg>
        </div>

        <div className="collab-container">
          {/* Top Pill Badge with flanking divider lines */}
          <div className="collab-badge-row">
            <span className="collab-badge-line left" aria-hidden="true" />
            <div className="collab-pill-badge">
              <Handshake size={16} className="collab-badge-icon" />
              <span>Our Collaborations</span>
            </div>
            <span className="collab-badge-line right" aria-hidden="true" />
          </div>

          {/* Main Title & Subtitle */}
          <div className="collab-header-text">
            <h2 className="collab-main-title">
              Building Strong <span className="collab-accent-blue">Partnerships.</span><br />
              Creating Greater <span className="collab-accent-green">Impact.</span>
            </h2>
            <p className="collab-subtitle">
              Together, we connect ideas, technology and talent to build a smarter digital future.
            </p>
          </div>

          {/* 3-Column Synergy Row: Left Block | Center Six-Leaf Flower | Right Block */}
          <div className="collab-synergy-grid">
            {/* Left Column: Together We Grow */}
            <div className="collab-side-card left-card">
              <h3 className="collab-side-title">
                Together<br />
                We <span className="collab-side-gradient-blue">Grow</span>
              </h3>
              <div className="collab-side-divider left-divider" aria-hidden="true" />
              <p className="collab-side-desc">
                Partner with THENAM to unlock new opportunities and drive innovation.
              </p>
            </div>

            {/* Center Column: Six-Leaf Partnership Flower & Concentric Ripples */}
            <div className="collab-synergy-canvas-wrap">
              <div className="collab-synergy-canvas" role="region" aria-label="Synergy Partner Network">
                {/* Floor Perspective Ripple Rings & Glowing Network Threads (SVG) */}
                <svg
                  className="collab-floor-svg"
                  viewBox="0 0 600 460"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMidYMid meet"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="coreAuraLeft" cx="42%" cy="46%" r="36%">
                      <stop offset="0%" stopColor="#00c9f2" stopOpacity="0.45" />
                      <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="coreAuraRight" cx="58%" cy="46%" r="36%">
                      <stop offset="0%" stopColor="#84cc16" stopOpacity="0.42" />
                      <stop offset="55%" stopColor="#22c55e" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="floorMistGrad" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#00c9f2" stopOpacity="0.28" />
                      <stop offset="45%" stopColor="#22c55e" stopOpacity="0.18" />
                      <stop offset="80%" stopColor="#84cc16" stopOpacity="0.06" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="floorRingGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#00c9f2" stopOpacity="0.8" />
                      <stop offset="50%" stopColor="#10b981" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#84cc16" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="floorRingOuterGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#00c9f2" stopOpacity="0.35" />
                      <stop offset="50%" stopColor="#22c55e" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#84cc16" stopOpacity="0.35" />
                    </linearGradient>
                    <linearGradient id="netLeftGlow" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#00c9f2" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#0284c7" stopOpacity="0.2" />
                    </linearGradient>
                    <linearGradient id="netRightGlow" x1="1" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#84cc16" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#16a34a" stopOpacity="0.2" />
                    </linearGradient>
                    <filter id="glowSoft" x="-30%" y="-30%" width="160%" height="160%">
                      <feGaussianBlur stdDeviation="8" />
                    </filter>
                  </defs>

                  {/* Soft Dual-Tone Ambient Glow Behind the Flower */}
                  <circle cx="245" cy="205" r="165" fill="url(#coreAuraLeft)" filter="url(#glowSoft)" />
                  <circle cx="355" cy="205" r="165" fill="url(#coreAuraRight)" filter="url(#glowSoft)" />

                  {/* Floor Perspective Ambient Mist & Concentric Ripple Rings */}
                  <ellipse cx="300" cy="336" rx="292" ry="96" fill="url(#floorMistGrad)" />
                  <ellipse cx="300" cy="336" rx="284" ry="78" stroke="url(#floorRingOuterGradient)" strokeWidth="1.5" />
                  <ellipse cx="300" cy="336" rx="242" ry="64" stroke="url(#floorRingGradient)" strokeWidth="2.1" opacity="0.72" />
                  <ellipse cx="300" cy="336" rx="194" ry="49" stroke="url(#floorRingGradient)" strokeWidth="2.4" opacity="0.88" />
                  <ellipse cx="300" cy="336" rx="142" ry="34" fill="rgba(0, 201, 242, 0.14)" stroke="url(#floorRingGradient)" strokeWidth="1.8" opacity="0.85" />

                  {/* Organic Glowing Network Connections & Nodes peeking between Petals */}
                  <path d="M 300 205 Q 230 140 165 82" stroke="url(#netLeftGlow)" strokeWidth="1.6" opacity="0.7" />
                  <path d="M 300 205 Q 200 202 105 198" stroke="url(#netLeftGlow)" strokeWidth="1.6" opacity="0.7" />
                  <path d="M 300 205 Q 235 280 175 342" stroke="url(#netLeftGlow)" strokeWidth="1.6" opacity="0.7" />

                  <path d="M 300 205 Q 370 140 435 82" stroke="url(#netRightGlow)" strokeWidth="1.6" opacity="0.7" />
                  <path d="M 300 205 Q 400 202 495 198" stroke="url(#netRightGlow)" strokeWidth="1.6" opacity="0.7" />
                  <path d="M 300 205 Q 365 280 425 342" stroke="url(#netRightGlow)" strokeWidth="1.6" opacity="0.7" />

                  {/* Network Nodes along Intersections */}
                  <circle cx="222" cy="140" r="4" fill="#00c9f2" opacity="0.75" />
                  <circle cx="204" cy="248" r="3.5" fill="#0284c7" opacity="0.7" />
                  <circle cx="378" cy="140" r="4" fill="#84cc16" opacity="0.75" />
                  <circle cx="396" cy="248" r="3.5" fill="#16a34a" opacity="0.7" />

                  {/* Decorative Floating Micro-Leaves around Flower */}
                  <path d="M 55 128 C 66 112, 82 108, 92 110 C 86 124, 72 130, 55 128 Z" fill="#65a30d" opacity="0.85" />
                  <path d="M 515 112 C 526 98, 540 94, 550 98 C 542 112, 528 118, 515 112 Z" fill="#84cc16" opacity="0.85" />
                  <path d="M 532 280 C 542 268, 555 266, 563 271 C 556 283, 544 287, 532 280 Z" fill="#65a30d" opacity="0.8" />
                </svg>

                {/* Shared SVG Gradients and Outer Glows for Plump Leaf Petals */}
                <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
                  <defs>
                    <linearGradient id="petalBorderLeftTop" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00b4f2" />
                      <stop offset="55%" stopColor="#00c9f2" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                    <linearGradient id="petalBorderLeftMid" x1="0%" y1="50%" x2="100%" y2="50%">
                      <stop offset="0%" stopColor="#00c9f2" />
                      <stop offset="65%" stopColor="#0284c7" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                    <linearGradient id="petalBorderLeftBottom" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#00c9f2" />
                      <stop offset="50%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#84cc16" />
                    </linearGradient>
                    <linearGradient id="petalBorderRightTop" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#a3e635" />
                      <stop offset="55%" stopColor="#65a30d" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                    <linearGradient id="petalBorderRightMid" x1="100%" y1="50%" x2="0%" y2="50%">
                      <stop offset="0%" stopColor="#84cc16" />
                      <stop offset="65%" stopColor="#22c55e" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                    <linearGradient id="petalBorderRightBottom" x1="100%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#84cc16" />
                      <stop offset="55%" stopColor="#22c55e" />
                      <stop offset="100%" stopColor="#00c9f2" />
                    </linearGradient>

                    <linearGradient id="petalFillLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#e0f7fe" />
                      <stop offset="48%" stopColor="#ffffff" />
                      <stop offset="100%" stopColor="#ecfdf5" />
                    </linearGradient>
                    <linearGradient id="petalFillRight" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#f2fce2" />
                      <stop offset="48%" stopColor="#ffffff" />
                      <stop offset="100%" stopColor="#ecfdf5" />
                    </linearGradient>

                    <filter id="petalGlowLeft" x="-25%" y="-25%" width="150%" height="150%">
                      <feDropShadow dx="-2" dy="6" stdDeviation="8" floodColor="#00c9f2" floodOpacity="0.32" />
                    </filter>
                    <filter id="petalGlowRight" x="-25%" y="-25%" width="150%" height="150%">
                      <feDropShadow dx="2" dy="6" stdDeviation="8" floodColor="#84cc16" floodOpacity="0.32" />
                    </filter>
                  </defs>
                </svg>

                {/* 1. Petal Top-Left: Educational Institutions */}
                <div className="collab-leaf-card card-top-left" tabIndex={0}>
                  <svg className="collab-petal-shape" viewBox="0 0 210 136" fill="none">
                    <path
                      d="M 10 10 C 82 2, 168 28, 196 96 C 198 116, 176 128, 146 126 C 78 120, 22 72, 10 10 Z"
                      fill="url(#petalFillLeft)"
                      stroke="url(#petalBorderLeftTop)"
                      strokeWidth="3.2"
                      filter="url(#petalGlowLeft)"
                    />
                  </svg>
                  <div className="collab-petal-content content-top-left">
                    <GraduationCap size={22} strokeWidth={2.2} className="collab-leaf-icon" />
                    <span className="collab-leaf-label">Educational<br />Institutions</span>
                  </div>
                </div>

                {/* 2. Petal Mid-Left: Business Partners */}
                <div className="collab-leaf-card card-mid-left" tabIndex={0}>
                  <svg className="collab-petal-shape" viewBox="0 0 212 126" fill="none">
                    <path
                      d="M 8 58 C 46 10, 128 4, 194 36 C 204 48, 204 88, 192 100 C 126 118, 46 108, 8 58 Z"
                      fill="url(#petalFillLeft)"
                      stroke="url(#petalBorderLeftMid)"
                      strokeWidth="3.2"
                      filter="url(#petalGlowLeft)"
                    />
                  </svg>
                  <div className="collab-petal-content content-mid-left">
                    <Handshake size={22} strokeWidth={2.2} className="collab-leaf-icon" />
                    <span className="collab-leaf-label">Business<br />Partners</span>
                  </div>
                </div>

                {/* 3. Petal Bottom-Left: Startup Ecosystem */}
                <div className="collab-leaf-card card-bottom-left" tabIndex={0}>
                  <svg className="collab-petal-shape" viewBox="0 0 210 136" fill="none">
                    <path
                      d="M 10 126 C 22 64, 78 16, 146 10 C 176 8, 198 20, 196 40 C 168 108, 82 134, 10 126 Z"
                      fill="url(#petalFillLeft)"
                      stroke="url(#petalBorderLeftBottom)"
                      strokeWidth="3.2"
                      filter="url(#petalGlowLeft)"
                    />
                  </svg>
                  <div className="collab-petal-content content-bottom-left">
                    <Rocket size={22} strokeWidth={2.2} className="collab-leaf-icon" />
                    <span className="collab-leaf-label">Startup<br />Ecosystem</span>
                  </div>
                </div>

                {/* Central Luminous THENAM Leaf Emblem - Foreground Hub */}
                <div className="collab-center-core" aria-hidden="true">
                  <div className="collab-core-glow-halo" />
                  <div className="collab-leaf-emblem-wrap">
                    <img
                      src="/thenam-leaf-clean.png"
                      alt="THENAM Core Synergy"
                      className="collab-core-leaf-img"
                    />
                  </div>
                </div>

                {/* 4. Petal Top-Right: Technology Partners */}
                <div className="collab-leaf-card card-top-right" tabIndex={0}>
                  <svg className="collab-petal-shape" viewBox="0 0 210 136" fill="none">
                    <path
                      d="M 200 10 C 128 2, 42 28, 14 96 C 12 116, 34 128, 64 126 C 132 120, 188 72, 200 10 Z"
                      fill="url(#petalFillRight)"
                      stroke="url(#petalBorderRightTop)"
                      strokeWidth="3.2"
                      filter="url(#petalGlowRight)"
                    />
                  </svg>
                  <div className="collab-petal-content content-top-right">
                    <Code2 size={22} strokeWidth={2.2} className="collab-leaf-icon" />
                    <span className="collab-leaf-label">Technology<br />Partners</span>
                  </div>
                </div>

                {/* 5. Petal Mid-Right: Media Partners */}
                <div className="collab-leaf-card card-mid-right" tabIndex={0}>
                  <svg className="collab-petal-shape" viewBox="0 0 212 126" fill="none">
                    <path
                      d="M 204 58 C 166 10, 84 4, 18 36 C 8 48, 8 88, 20 100 C 86 118, 166 108, 204 58 Z"
                      fill="url(#petalFillRight)"
                      stroke="url(#petalBorderRightMid)"
                      strokeWidth="3.2"
                      filter="url(#petalGlowRight)"
                    />
                  </svg>
                  <div className="collab-petal-content content-mid-right">
                    <Film size={22} strokeWidth={2.2} className="collab-leaf-icon" />
                    <span className="collab-leaf-label">Media<br />Partners</span>
                  </div>
                </div>

                {/* 6. Petal Bottom-Right: Event Organizers */}
                <div className="collab-leaf-card card-bottom-right" tabIndex={0}>
                  <svg className="collab-petal-shape" viewBox="0 0 210 136" fill="none">
                    <path
                      d="M 200 126 C 188 64, 132 16, 64 10 C 34 8, 12 20, 14 40 C 42 108, 128 134, 200 126 Z"
                      fill="url(#petalFillRight)"
                      stroke="url(#petalBorderRightBottom)"
                      strokeWidth="3.2"
                      filter="url(#petalGlowRight)"
                    />
                  </svg>
                  <div className="collab-petal-content content-bottom-right">
                    <Calendar size={22} strokeWidth={2.2} className="collab-leaf-icon" />
                    <span className="collab-leaf-label">Event<br />Organizers</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Let's Build What's Next */}
            <div className="collab-side-card right-card">
              <h3 className="collab-side-title">
                Let&apos;s Build<br />
                What&apos;s <span className="collab-side-gradient-green">Next</span>
              </h3>
              <div className="collab-side-divider right-divider" aria-hidden="true" />
              <p className="collab-side-desc">
                Be a part of our journey towards a more connected and innovative tomorrow.
              </p>
            </div>
          </div>

          {/* Bottom Centered CTA Button - Links to existing Get a Free Quote (/contact) */}
          <div className="collab-cta-wrap">
            <Link
              href="/contact"
              className="collab-partner-cta-btn"
              title="Become Our Partner"
            >
              <span>Become Our Partner</span>
              <ArrowRight size={19} className="collab-cta-arrow" />
            </Link>
          </div>
        </div>

        {/* Component-scoped Responsive Styles */}
        <style dangerouslySetInnerHTML={{ __html: `
          .collab-models-section {
            background-color: #ffffff;
            color: #0a1930;
            padding: 80px 0 76px;
            position: relative;
            width: 100%;
            overflow: visible;
            overflow-x: clip;
            scroll-margin-top: 90px;
          }

          .collab-container {
            width: 100%;
            max-width: 1180px;
            margin: 0 auto;
            padding: 0 clamp(20px, 3.2vw, 40px);
            box-sizing: border-box;
            position: relative;
            z-index: 5;
            overflow: visible;
          }

          /* Organic corner waves & dot matrices matching reference */
          .collab-corner-decor-tl {
            position: absolute;
            top: 0;
            left: 0;
            width: clamp(200px, 24vw, 340px);
            height: clamp(145px, 18vw, 250px);
            pointer-events: none;
            z-index: 1;
            overflow: hidden;
          }

          .collab-corner-decor-br {
            position: absolute;
            bottom: 0;
            right: 0;
            width: clamp(220px, 26vw, 380px);
            height: clamp(150px, 18vw, 255px);
            pointer-events: none;
            z-index: 1;
            overflow: hidden;
          }

          .collab-corner-decor-tr {
            position: absolute;
            top: 22px;
            right: 18px;
            width: clamp(120px, 12vw, 180px);
            height: clamp(80px, 8vw, 120px);
            pointer-events: none;
            z-index: 1;
          }

          .collab-corner-decor-bl {
            position: absolute;
            bottom: 24px;
            left: 18px;
            width: clamp(140px, 14vw, 210px);
            height: clamp(80px, 8vw, 120px);
            pointer-events: none;
            z-index: 1;
          }

          .collab-decor-svg {
            width: 100%;
            height: 100%;
          }

          /* Top Pill Badge with Gradient Border & Flanking Lines */
          .collab-badge-row {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 16px;
            margin-bottom: 18px;
          }

          .collab-badge-line {
            height: 2px;
            width: clamp(48px, 8vw, 110px);
            border-radius: 99px;
          }

          .collab-badge-line.left {
            background: linear-gradient(90deg, transparent, rgba(0, 180, 216, 0.7));
          }

          .collab-badge-line.right {
            background: linear-gradient(90deg, rgba(132, 204, 22, 0.7), transparent);
          }

          .collab-pill-badge {
            display: inline-flex;
            align-items: center;
            gap: 9px;
            padding: 8px 24px;
            border-radius: 999px;
            border: 1.8px solid transparent;
            background:
              linear-gradient(#ffffff, #ffffff) padding-box,
              linear-gradient(90deg, #0284c7 0%, #00c9f2 45%, #84cc16 100%) border-box;
            box-shadow: 0 4px 16px rgba(0, 201, 242, 0.14);
            font-size: 14.5px;
            font-weight: 800;
            color: #0a1930;
            letter-spacing: -0.01em;
          }

          .collab-badge-icon {
            color: #0f2d5e;
          }

          /* Main Title & Subtitle */
          .collab-header-text {
            text-align: center;
            max-width: 860px;
            margin: 0 auto clamp(20px, 2.5vw, 32px);
          }

          .collab-main-title {
            font-size: clamp(26px, 3.4vw, 44px);
            font-weight: 900;
            color: #07162e;
            line-height: 1.16;
            letter-spacing: -0.03em;
            margin: 0 0 12px;
          }

          .collab-accent-blue {
            background: linear-gradient(90deg, #0284c7 0%, #00b4d8 60%, #38bdf8 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .collab-accent-green {
            background: linear-gradient(90deg, #16a34a 0%, #65a30d 55%, #84cc16 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .collab-subtitle {
            font-size: clamp(14.5px, 1.3vw, 16px);
            color: #334155;
            font-weight: 500;
            line-height: 1.55;
            margin: 0 auto;
            max-width: 700px;
          }

          /* 3-Column Synergy Grid — Fluidly fits 1440px down to 1024px without fixed-width overflow */
          .collab-synergy-grid {
            display: grid;
            grid-template-columns: minmax(175px, 225px) minmax(0, 560px) minmax(175px, 225px);
            align-items: center;
            justify-content: space-between;
            gap: clamp(14px, 2.4vw, 36px);
            width: 100%;
            margin: 0 auto 14px;
            overflow: visible;
          }

          /* Side text blocks */
          .collab-side-card {
            padding: 8px 0;
            min-width: 0;
            overflow: visible;
          }

          .collab-side-card.left-card,
          .collab-side-card.right-card {
            text-align: left;
          }

          .collab-side-title {
            font-size: clamp(26px, 2.5vw, 35px);
            font-weight: 900;
            color: #07162e;
            line-height: 1.14;
            letter-spacing: -0.025em;
            margin: 0 0 12px;
          }

          .collab-side-gradient-blue {
            background: linear-gradient(135deg, #0284c7 0%, #00b4d8 40%, #84cc16 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .collab-side-gradient-green {
            background: linear-gradient(135deg, #16a34a 0%, #65a30d 60%, #84cc16 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .collab-side-divider {
            width: 52px;
            height: 3.5px;
            border-radius: 99px;
            margin-bottom: 14px;
          }

          .collab-side-divider.left-divider {
            background: linear-gradient(90deg, #0284c7 0%, #00c9f2 45%, #84cc16 100%);
          }

          .collab-side-divider.right-divider {
            background: linear-gradient(90deg, #00c9f2 0%, #16a34a 55%, #84cc16 100%);
          }

          .collab-side-desc {
            font-size: clamp(13.5px, 1.15vw, 14.5px);
            color: #334155;
            font-weight: 500;
            line-height: 1.6;
            margin: 0;
            max-width: 225px;
          }

          /* Wrapper centers fluid canvas cleanly within the middle column */
          .collab-synergy-canvas-wrap {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            min-width: 0;
            overflow: visible;
          }

          /* Proportional Aspect-Ratio Synergy Flower Container (No Fixed Width Overflow) */
          .collab-synergy-canvas {
            position: relative;
            width: 100%;
            max-width: 560px;
            aspect-ratio: 600 / 460;
            margin: 0 auto;
            overflow: visible;
          }

          .collab-floor-svg {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 2;
            overflow: visible;
          }

          /* Central Luminous THENAM Emblem - percentage positioned over petal junctions */
          .collab-center-core {
            position: absolute;
            top: 46.5%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 33.33%;
            height: 43.48%;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10;
          }

          .collab-core-glow-halo {
            position: absolute;
            width: 130%;
            height: 130%;
            border-radius: 50%;
            background: radial-gradient(
              circle,
              rgba(0, 201, 242, 0.48) 0%,
              rgba(132, 204, 22, 0.36) 48%,
              transparent 74%
            );
            filter: blur(22px);
            z-index: 1;
            pointer-events: none;
            animation: coreHaloPulse 4s ease-in-out infinite alternate;
          }

          @keyframes coreHaloPulse {
            0% { transform: scale(0.95); opacity: 0.78; }
            100% { transform: scale(1.07); opacity: 1; }
          }

          .collab-leaf-emblem-wrap {
            position: relative;
            z-index: 2;
            width: 96%;
            height: 96%;
            display: flex;
            align-items: center;
            justify-content: center;
            filter: drop-shadow(0 16px 32px rgba(0, 201, 242, 0.44))
                    drop-shadow(0 8px 20px rgba(132, 204, 22, 0.38));
            animation: coreLeafFloat 5s ease-in-out infinite;
          }

          @keyframes coreLeafFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-4px); }
          }

          .collab-core-leaf-img {
            width: 100%;
            height: 100%;
            object-fit: contain;
          }

          /* Six Leaf Petal Card Containers - proportional percentage coordinates */
          .collab-leaf-card {
            position: absolute;
            z-index: 6;
            cursor: default;
            user-select: none;
            transition: transform 0.28s ease, filter 0.28s ease;
            overflow: visible;
          }

          .collab-leaf-card:hover {
            transform: scale(1.045) translateY(-2px);
            z-index: 12;
          }

          .collab-petal-shape {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            overflow: visible;
          }

          .collab-petal-content {
            position: relative;
            z-index: 2;
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            box-sizing: border-box;
          }

          .collab-leaf-icon {
            color: #0c2d5c;
            width: clamp(16px, 1.8vw, 22px);
            height: clamp(16px, 1.8vw, 22px);
            margin-bottom: 3px;
            flex-shrink: 0;
          }

          .collab-leaf-label {
            font-size: clamp(10.5px, 1.02vw, 13px);
            font-weight: 800;
            color: #0a1930;
            line-height: 1.18;
            letter-spacing: -0.015em;
          }

          /* Exact Proportional Flower Rosette Positioning */
          .card-top-left {
            top: 2.17%;
            left: 13.67%;
            width: 35%;
            height: 29.57%;
          }
          .content-top-left {
            padding: 6% 16% 5% 9%;
          }

          .card-mid-left {
            top: 31.74%;
            left: 4%;
            width: 35.33%;
            height: 27.39%;
          }
          .content-mid-left {
            padding: 4% 17% 5% 9%;
          }

          .card-bottom-left {
            top: 59.57%;
            left: 13.67%;
            width: 35%;
            height: 29.57%;
          }
          .content-bottom-left {
            padding: 6% 16% 5% 9%;
          }

          .card-top-right {
            top: 2.17%;
            right: 13.67%;
            width: 35%;
            height: 29.57%;
          }
          .content-top-right {
            padding: 6% 9% 5% 16%;
          }

          .card-mid-right {
            top: 31.74%;
            right: 4%;
            width: 35.33%;
            height: 27.39%;
          }
          .content-mid-right {
            padding: 4% 9% 5% 17%;
          }

          .card-bottom-right {
            top: 59.57%;
            right: 13.67%;
            width: 35%;
            height: 29.57%;
          }
          .content-bottom-right {
            padding: 6% 9% 5% 16%;
          }

          /* Bottom CTA Button - Centered below flower & ripple rings */
          .collab-cta-wrap {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            margin-top: 6px;
            margin-bottom: 10px;
            position: relative;
            z-index: 15;
          }

          .collab-partner-cta-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            padding: 15px 44px;
            border-radius: 999px;
            background: linear-gradient(90deg, #0099f7 0%, #00c9f2 28%, #22c55e 72%, #a3e635 100%);
            box-shadow: 0 12px 30px rgba(0, 180, 216, 0.38), 0 4px 14px rgba(132, 204, 22, 0.28);
            color: #ffffff;
            font-size: 16px;
            font-weight: 800;
            text-decoration: none;
            letter-spacing: -0.01em;
            transition: transform 0.22s ease, box-shadow 0.22s ease, filter 0.22s ease;
          }

          .collab-partner-cta-btn:hover {
            transform: translateY(-2px) scale(1.02);
            box-shadow: 0 16px 36px rgba(0, 180, 216, 0.48), 0 6px 18px rgba(132, 204, 22, 0.36);
            filter: brightness(1.04);
          }

          .collab-partner-cta-btn:active {
            transform: translateY(0) scale(0.99);
          }

          .collab-cta-arrow {
            transition: transform 0.2s ease;
          }

          .collab-partner-cta-btn:hover .collab-cta-arrow {
            transform: translateX(4px);
          }

          /* Tablet Landscape (1024px range): preserve 3-column balance cleanly */
          @media (max-width: 1080px) {
            .collab-synergy-grid {
              grid-template-columns: minmax(165px, 195px) minmax(0, 480px) minmax(165px, 195px);
              gap: 16px;
            }
          }

          /* Tablet Portrait (below 900px): clean stacked flow */
          @media (max-width: 900px) {
            .collab-models-section {
              padding: 70px 0 68px;
            }

            .collab-synergy-grid {
              grid-template-columns: 1fr;
              gap: 26px;
              margin-bottom: 20px;
            }

            .collab-side-card {
              max-width: 480px;
              margin: 0 auto;
              text-align: center !important;
            }

            .collab-side-divider {
              margin: 0 auto 14px !important;
            }

            .collab-side-desc {
              max-width: 100%;
            }

            .collab-synergy-canvas {
              max-width: 510px;
            }

            .collab-leaf-label {
              font-size: clamp(11px, 1.55vw, 13px);
            }

            .collab-cta-wrap {
              margin-top: 10px;
            }
          }

          /* Mobile (<= 640px): vertical stack + 2-column partner cards, zero crop or overflow */
          @media (max-width: 640px) {
            .collab-models-section {
              padding: 52px 0 56px;
            }

            .collab-container {
              padding: 0 18px;
            }

            .collab-corner-decor-tl {
              width: 160px;
              height: 115px;
              opacity: 0.65;
            }

            .collab-corner-decor-br {
              width: 180px;
              height: 125px;
              opacity: 0.65;
            }

            .collab-corner-decor-tr,
            .collab-corner-decor-bl {
              display: none;
            }

            .collab-badge-row {
              gap: 10px;
            }

            .collab-badge-line {
              width: 28px;
            }

            .collab-pill-badge {
              padding: 7px 16px;
              font-size: 13px;
            }

            .collab-synergy-canvas {
              width: 100%;
              max-width: 356px;
              aspect-ratio: auto;
              display: grid;
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 10px;
              align-items: stretch;
            }

            .collab-floor-svg {
              display: none;
            }

            .collab-center-core {
              grid-column: 1 / -1;
              order: -1;
              position: relative;
              top: auto;
              left: auto;
              transform: none;
              width: 136px;
              height: 136px;
              margin: 4px auto 10px;
            }

            .collab-core-glow-halo {
              width: 170px;
              height: 170px;
            }

            .collab-leaf-emblem-wrap {
              width: 126px;
              height: 126px;
            }

            .collab-leaf-card {
              position: static !important;
              width: 100% !important;
              height: 102px !important;
              background: #ffffff;
              border: 2px solid transparent;
              border-radius: 18px;
              box-shadow: 0 6px 18px rgba(0, 201, 242, 0.14);
            }

            .card-top-left,
            .card-mid-left,
            .card-bottom-left {
              background-image:
                linear-gradient(#ffffff, #ffffff),
                linear-gradient(135deg, #00c9f2 0%, #0284c7 60%, #10b981 100%);
              background-origin: border-box;
              background-clip: padding-box, border-box;
            }

            .card-top-right,
            .card-mid-right,
            .card-bottom-right {
              background-image:
                linear-gradient(#ffffff, #ffffff),
                linear-gradient(135deg, #10b981 0%, #22c55e 50%, #84cc16 100%);
              background-origin: border-box;
              background-clip: padding-box, border-box;
              box-shadow: 0 6px 18px rgba(132, 204, 22, 0.14);
            }

            .collab-petal-shape {
              display: none;
            }

            .collab-petal-content {
              padding: 10px 6px !important;
            }

            .collab-leaf-icon {
              width: 21px;
              height: 21px;
            }

            .collab-leaf-label {
              font-size: 12.5px;
            }

            .collab-side-title {
              font-size: 26px;
            }

            .collab-main-title {
              font-size: clamp(21px, 5.8vw, 26px);
              overflow-wrap: break-word;
            }

            .collab-subtitle {
              font-size: 14px;
            }

            .collab-cta-wrap {
              margin-top: 14px;
            }

            .collab-partner-cta-btn {
              width: 100%;
              max-width: 300px;
              justify-content: center;
              padding: 14px 24px;
              font-size: 15px;
            }
          }
        ` }} />
      </section>

      {/* ========================================================
          2. FEATURED CLIENT COLLABORATIONS (BLACK / DARK NAVY SECTION)
          ======================================================== */}
      <section
        className="collab-case-studies-section"
        aria-label="Client Case Studies and Collaborative Impact"
        style={{
          backgroundColor: '#030e1c',
          color: '#ffffff',
          padding: '95px 0 105px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Ambient background glows */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-100px',
            left: '10%',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 201, 242, 0.12) 0%, rgba(0, 0, 0, 0) 70%)',
            pointerEvents: 'none',
            filter: 'blur(70px)',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '-120px',
            right: '8%',
            width: '550px',
            height: '550px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(158, 229, 53, 0.09) 0%, rgba(0, 0, 0, 0) 70%)',
            pointerEvents: 'none',
            filter: 'blur(80px)',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              background: 'linear-gradient(180deg, rgba(6, 17, 34, 0.9) 0%, rgba(4, 11, 22, 0.95) 100%)',
              border: '1px solid rgba(24, 48, 82, 0.85)',
              borderRadius: '22px',
              padding: '42px 36px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 36px' }}>
              <span
                style={{
                  fontSize: '11.5px',
                  fontWeight: '800',
                  color: '#9ee535',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '8px',
                }}
              >
                PROVEN COLLABORATIVE IMPACT
              </span>
              <h3
                style={{
                  fontSize: 'clamp(24px, 3vw, 32px)',
                  fontWeight: '800',
                  color: '#ffffff',
                  letterSpacing: '-0.02em',
                  margin: '0 0 10px',
                }}
              >
                Real brands built through <span className="accent-cyan">close co-engineering.</span>
              </h3>
              <p style={{ fontSize: '13.5px', color: '#94a3b8', margin: 0, lineHeight: '1.6' }}>
                Explore how our collaborative delivery model produced measurable business milestones for these growing businesses:
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
                gap: '20px',
              }}
            >
              {clientCollaborations.map((collab) => (
                <div
                  key={collab.slug}
                  style={{
                    background: 'rgba(8, 20, 38, 0.8)',
                    border: '1px solid rgba(30, 58, 98, 0.7)',
                    borderRadius: '16px',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(0, 201, 242, 0.55)'
                    e.currentTarget.style.background = 'rgba(12, 28, 52, 0.95)'
                    e.currentTarget.style.transform = 'translateY(-3px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(30, 58, 98, 0.7)'
                    e.currentTarget.style.background = 'rgba(8, 20, 38, 0.8)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <div>
                    {/* Logo Container */}
                    <div
                      style={{
                        height: '62px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(3, 9, 18, 0.65)',
                        borderRadius: '10px',
                        padding: '10px 16px',
                        marginBottom: '16px',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                      }}
                    >
                      <img
                        src={collab.logo}
                        alt={`${collab.name} logo`}
                        style={{
                          maxHeight: '44px',
                          maxWidth: '100%',
                          objectFit: 'contain',
                          filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.5))',
                        }}
                      />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#ffffff' }}>{collab.name}</h4>
                      <span style={{ fontSize: '10px', color: '#38bdf8', fontWeight: '700', background: 'rgba(56, 189, 248, 0.1)', padding: '2px 7px', borderRadius: '4px' }}>
                        {collab.domain}
                      </span>
                    </div>

                    <p style={{ fontSize: '12.5px', color: '#cbd5e1', lineHeight: '1.6', margin: '0 0 14px' }}>
                      {collab.collaborationNote}
                    </p>
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        color: '#9ee535',
                        marginBottom: '14px',
                        background: 'rgba(158, 229, 53, 0.08)',
                        padding: '5px 8px',
                        borderRadius: '6px',
                        border: '1px solid rgba(158, 229, 53, 0.18)',
                      }}
                    >
                      {collab.metrics}
                    </div>

                    <Link
                      href={`/projects/${collab.slug}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '12px',
                        fontWeight: '700',
                        color: '#00c9f2',
                        textDecoration: 'none',
                        transition: 'gap 0.2s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.gap = '9px')}
                      onMouseLeave={(e) => (e.currentTarget.style.gap = '6px')}
                    >
                      <span>View Project Case Study</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
