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
        {/* Decorative corner accents matching reference design */}
        {/* Top-Left fluid organic waves */}
        <div className="collab-corner-decor-tl" aria-hidden="true">
          <svg
            viewBox="0 0 340 280"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="collab-decor-svg"
          >
            <defs>
              <linearGradient id="tl-grad-1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00c9f2" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#82e62e" stopOpacity="0.12" />
              </linearGradient>
              <linearGradient id="tl-grad-2" x1="0" y1="0" x2="0.9" y2="0.8">
                <stop offset="0%" stopColor="#0284c7" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <path
              d="M-40 -30 Q 120 20 170 120 T 290 150 Q 220 250 70 230 T -30 180 Z"
              fill="url(#tl-grad-1)"
            />
            <path
              d="M-30 -35 Q 80 80 210 60 T 330 120 Q 260 190 140 160 T -20 120 Z"
              fill="url(#tl-grad-2)"
            />
          </svg>
        </div>

        {/* Top-Right subtle dot matrix grid */}
        <div className="collab-corner-decor-tr" aria-hidden="true">
          <svg viewBox="0 0 110 75" fill="none" className="collab-decor-svg">
            {[0, 1, 2, 3, 4, 5].map((col) =>
              [0, 1, 2, 3].map((row) => (
                <circle
                  key={`tr-${col}-${row}`}
                  cx={12 + col * 18}
                  cy={10 + row * 18}
                  r="3"
                  fill="#00c9f2"
                  opacity="0.35"
                />
              ))
            )}
          </svg>
        </div>

        {/* Bottom-Left subtle dot matrix grid */}
        <div className="collab-corner-decor-bl" aria-hidden="true">
          <svg viewBox="0 0 110 75" fill="none" className="collab-decor-svg">
            {[0, 1, 2, 3, 4, 5].map((col) =>
              [0, 1, 2, 3].map((row) => (
                <circle
                  key={`bl-${col}-${row}`}
                  cx={12 + col * 18}
                  cy={10 + row * 18}
                  r="3"
                  fill="#00c9f2"
                  opacity="0.35"
                />
              ))
            )}
          </svg>
        </div>

        {/* Bottom-Right fluid organic waves */}
        <div className="collab-corner-decor-br" aria-hidden="true">
          <svg
            viewBox="0 0 340 280"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="collab-decor-svg"
          >
            <defs>
              <linearGradient id="br-grad-1" x1="1" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#82e62e" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#00c9f2" stopOpacity="0.12" />
              </linearGradient>
              <linearGradient id="br-grad-2" x1="1" y1="1" x2="0.1" y2="0.2">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <path
              d="M380 310 Q 220 260 170 160 T 50 130 Q 120 30 270 50 T 370 100 Z"
              fill="url(#br-grad-1)"
            />
            <path
              d="M370 315 Q 260 200 130 220 T 10 160 Q 80 90 200 120 T 360 160 Z"
              fill="url(#br-grad-2)"
            />
          </svg>
        </div>

        <div className="container collab-container">
          {/* Top Pill Badge with flanking divider lines */}
          <div className="collab-badge-row">
            <span className="collab-badge-line left" aria-hidden="true" />
            <div className="collab-pill-badge">
              <Handshake size={15} className="collab-badge-icon" />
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

          {/* 3-Column Synergy Row: Left Block | Center Synergy Leaf Rosette | Right Block */}
          <div className="collab-synergy-grid">
            {/* Left Column: Together We Grow */}
            <div className="collab-side-card left-card">
              <h3 className="collab-side-title">
                Together<br />
                <span className="collab-side-gradient-blue">We Grow</span>
              </h3>
              <div className="collab-side-divider left-divider" aria-hidden="true" />
              <p className="collab-side-desc">
                Partner with THENAM to unlock new opportunities and drive innovation.
              </p>
            </div>

            {/* Center Column: The Organic Synergy Leaf Rosette Flower */}
            <div className="collab-synergy-canvas" role="region" aria-label="Synergy Partner Network">
              {/* Floor Perspective Ambient Ripples (SVG) */}
              <svg
                className="collab-floor-svg"
                viewBox="0 0 620 450"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="xMidYMid meet"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="floorRingsGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#00c9f2" stopOpacity="0.25" />
                    <stop offset="35%" stopColor="#10b981" stopOpacity="0.18" />
                    <stop offset="70%" stopColor="#84cc16" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="floorRingGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#00c9f2" stopOpacity="0.6" />
                    <stop offset="50%" stopColor="#10b981" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#84cc16" stopOpacity="0.6" />
                  </linearGradient>
                  <filter id="rippleBlur" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="6" />
                  </filter>
                </defs>

                {/* Ambient Floor Glow Ellipse */}
                <ellipse cx="310" cy="275" rx="260" ry="95" fill="url(#floorRingsGlow)" />

                {/* Concentric perspective orbital rings underneath the rosette */}
                <ellipse cx="310" cy="275" rx="235" ry="76" stroke="url(#floorRingGrad)" strokeWidth="1.2" strokeOpacity="0.4" strokeDasharray="6 4" />
                <ellipse cx="310" cy="275" rx="175" ry="54" stroke="url(#floorRingGrad)" strokeWidth="1.6" strokeOpacity="0.6" />
                <ellipse cx="310" cy="275" rx="115" ry="34" stroke="#00c9f2" strokeWidth="1.8" strokeOpacity="0.75" />
                <ellipse cx="310" cy="275" rx="75" ry="22" fill="rgba(0, 201, 242, 0.22)" filter="url(#rippleBlur)" />
              </svg>

              {/* Shared SVG Gradients and Filters for Petal Leaves */}
              <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
                <defs>
                  <linearGradient id="cyanPetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00c9f2" />
                    <stop offset="100%" stopColor="#0284c7" />
                  </linearGradient>
                  <linearGradient id="cyanGreenPetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00c9f2" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                  <linearGradient id="limePetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#84cc16" />
                  </linearGradient>
                  <linearGradient id="limeYellowPetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#84cc16" />
                    <stop offset="100%" stopColor="#aeea00" />
                  </linearGradient>
                  <filter id="petalShadowLeft" x="-25%" y="-25%" width="150%" height="150%">
                    <feDropShadow dx="-1" dy="4" stdDeviation="5" floodColor="#00c9f2" floodOpacity="0.22" />
                  </filter>
                  <filter id="petalShadowRight" x="-25%" y="-25%" width="150%" height="150%">
                    <feDropShadow dx="1" dy="4" stdDeviation="5" floodColor="#84cc16" floodOpacity="0.22" />
                  </filter>
                </defs>
              </svg>

              {/* 1. Petal Top-Left: Educational Institutions (pointing up-left) */}
              <div className="collab-leaf-card card-top-left" tabIndex={0}>
                <svg className="collab-petal-shape" viewBox="0 0 176 112" fill="none">
                  <path
                    d="M 16 14 C 65 6, 130 22, 162 60 C 170 74, 160 96, 142 102 C 96 102, 42 70, 16 14 Z"
                    fill="#ffffff"
                    stroke="url(#cyanPetalGrad)"
                    strokeWidth="2.4"
                    filter="url(#petalShadowLeft)"
                  />
                </svg>
                <div className="collab-petal-content">
                  <GraduationCap size={23} className="collab-leaf-icon blue-icon" />
                  <span className="collab-leaf-label">Educational<br />Institutions</span>
                </div>
              </div>

              {/* 2. Petal Mid-Left: Business Partners (pointing horizontal left) */}
              <div className="collab-leaf-card card-mid-left" tabIndex={0}>
                <svg className="collab-petal-shape" viewBox="0 0 176 112" fill="none">
                  <path
                    d="M 10 52 C 40 12, 110 8, 165 24 C 174 34, 174 70, 165 80 C 110 96, 40 92, 10 52 Z"
                    fill="#ffffff"
                    stroke="url(#cyanPetalGrad)"
                    strokeWidth="2.4"
                    filter="url(#petalShadowLeft)"
                  />
                </svg>
                <div className="collab-petal-content">
                  <Handshake size={23} className="collab-leaf-icon blue-icon" />
                  <span className="collab-leaf-label">Business<br />Partners</span>
                </div>
              </div>

              {/* 3. Petal Bottom-Left: Startup Ecosystem (pointing down-left) */}
              <div className="collab-leaf-card card-bottom-left" tabIndex={0}>
                <svg className="collab-petal-shape" viewBox="0 0 176 112" fill="none">
                  <path
                    d="M 16 98 C 65 106, 130 90, 162 52 C 170 38, 160 16, 142 10 C 96 10, 42 42, 16 98 Z"
                    fill="#ffffff"
                    stroke="url(#cyanGreenPetalGrad)"
                    strokeWidth="2.4"
                    filter="url(#petalShadowLeft)"
                  />
                </svg>
                <div className="collab-petal-content">
                  <Rocket size={23} className="collab-leaf-icon blue-icon" />
                  <span className="collab-leaf-label">Startup<br />Ecosystem</span>
                </div>
              </div>

              {/* Central Glowing Leaf Core - Sitting Proud in the Center of Petals */}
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

              {/* 4. Petal Top-Right: Technology Partners (pointing up-right) */}
              <div className="collab-leaf-card card-top-right" tabIndex={0}>
                <svg className="collab-petal-shape" viewBox="0 0 176 112" fill="none">
                  <path
                    d="M 160 14 C 111 6, 46 22, 14 60 C 6 74, 16 96, 34 102 C 80 102, 134 70, 160 14 Z"
                    fill="#ffffff"
                    stroke="url(#limeYellowPetalGrad)"
                    strokeWidth="2.4"
                    filter="url(#petalShadowRight)"
                  />
                </svg>
                <div className="collab-petal-content">
                  <Code2 size={23} className="collab-leaf-icon green-icon" />
                  <span className="collab-leaf-label">Technology<br />Partners</span>
                </div>
              </div>

              {/* 5. Petal Mid-Right: Media Partners (pointing horizontal right) */}
              <div className="collab-leaf-card card-mid-right" tabIndex={0}>
                <svg className="collab-petal-shape" viewBox="0 0 176 112" fill="none">
                  <path
                    d="M 166 52 C 136 12, 66 8, 11 24 C 2 34, 2 70, 11 80 C 66 96, 136 92, 166 52 Z"
                    fill="#ffffff"
                    stroke="url(#limePetalGrad)"
                    strokeWidth="2.4"
                    filter="url(#petalShadowRight)"
                  />
                </svg>
                <div className="collab-petal-content">
                  <Film size={23} className="collab-leaf-icon green-icon" />
                  <span className="collab-leaf-label">Media<br />Partners</span>
                </div>
              </div>

              {/* 6. Petal Bottom-Right: Event Organizers (pointing down-right) */}
              <div className="collab-leaf-card card-bottom-right" tabIndex={0}>
                <svg className="collab-petal-shape" viewBox="0 0 176 112" fill="none">
                  <path
                    d="M 160 98 C 111 106, 46 90, 14 52 C 6 38, 16 16, 34 10 C 80 10, 134 42, 160 98 Z"
                    fill="#ffffff"
                    stroke="url(#limeYellowPetalGrad)"
                    strokeWidth="2.4"
                    filter="url(#petalShadowRight)"
                  />
                </svg>
                <div className="collab-petal-content">
                  <Calendar size={23} className="collab-leaf-icon green-icon" />
                  <span className="collab-leaf-label">Event<br />Organizers</span>
                </div>
              </div>
            </div>

            {/* Right Column: Let's Build What's Next */}
            <div className="collab-side-card right-card">
              <h3 className="collab-side-title">
                Let&apos;s Build<br />
                <span className="collab-side-gradient-green">What&apos;s Next</span>
              </h3>
              <div className="collab-side-divider right-divider" aria-hidden="true" />
              <p className="collab-side-desc">
                Be a part of our journey towards a more connected and innovative tomorrow.
              </p>
            </div>
          </div>

          {/* Bottom Centered CTA Button */}
          <div className="collab-cta-wrap">
            <Link
              href="/contact?topic=collaboration"
              className="collab-partner-cta-btn"
              title="Become Our Partner"
            >
              <span>Become Our Partner</span>
              <ArrowRight size={18} className="collab-cta-arrow" />
            </Link>
          </div>
        </div>

        {/* Component-scoped Responsive Styles */}
        <style dangerouslySetInnerHTML={{ __html: `
          .collab-models-section {
            background-color: #ffffff;
            color: #0a1930;
            padding: 85px 0 80px;
            position: relative;
            overflow: visible;
            overflow-x: clip;
            scroll-margin-top: 90px;
          }

          .collab-container {
            max-width: 1240px;
            margin: 0 auto;
            padding: 0 24px;
            position: relative;
            z-index: 5;
            overflow: visible;
          }

          /* Fluid corner background decorations matching reference */
          .collab-corner-decor-tl {
            position: absolute;
            top: 0;
            left: 0;
            width: 220px;
            height: 180px;
            pointer-events: none;
            z-index: 1;
            opacity: 0.35;
            overflow: hidden;
          }

          .collab-corner-decor-br {
            position: absolute;
            bottom: 0;
            right: 0;
            width: 220px;
            height: 180px;
            pointer-events: none;
            z-index: 1;
            opacity: 0.35;
            overflow: hidden;
          }

          .collab-corner-decor-tr {
            position: absolute;
            top: 25px;
            right: 25px;
            width: 110px;
            height: 75px;
            pointer-events: none;
            z-index: 1;
            opacity: 0.55;
          }

          .collab-corner-decor-bl {
            position: absolute;
            bottom: 30px;
            left: 25px;
            width: 110px;
            height: 75px;
            pointer-events: none;
            z-index: 1;
            opacity: 0.55;
          }

          .collab-decor-svg {
            width: 100%;
            height: 100%;
          }

          /* Top badge pill */
          .collab-badge-row {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 16px;
            margin-bottom: 18px;
          }

          .collab-badge-line {
            height: 1.5px;
            width: 75px;
            border-radius: 2px;
          }

          .collab-badge-line.left {
            background: linear-gradient(90deg, transparent, rgba(0, 201, 242, 0.75));
          }

          .collab-badge-line.right {
            background: linear-gradient(90deg, rgba(132, 204, 22, 0.75), transparent);
          }

          .collab-pill-badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 7px 20px;
            border-radius: 999px;
            background: #ffffff;
            border: 1.5px solid rgba(0, 201, 242, 0.5);
            box-shadow: 0 3px 12px rgba(0, 201, 242, 0.12);
            font-size: 13.5px;
            font-weight: 700;
            color: #0a1930;
            letter-spacing: -0.01em;
          }

          .collab-badge-icon {
            color: #0284c7;
          }

          /* Main Title & Subtitle */
          .collab-header-text {
            text-align: center;
            max-width: 840px;
            margin: 0 auto 42px;
          }

          .collab-main-title {
            font-size: clamp(28px, 3.6vw, 42px);
            font-weight: 900;
            color: #0a1930;
            line-height: 1.2;
            letter-spacing: -0.03em;
            margin: 0 0 14px;
          }

          .collab-accent-blue {
            background: linear-gradient(135deg, #0284c7 0%, #00c9f2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .collab-accent-green {
            background: linear-gradient(135deg, #10b981 0%, #84cc16 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .collab-subtitle {
            font-size: 15.5px;
            color: #475569;
            line-height: 1.6;
            margin: 0 auto;
            max-width: 700px;
          }

          /* 3-Column Synergy Grid matching reference proportion */
          .collab-synergy-grid {
            display: grid;
            grid-template-columns: 240px 1fr 240px;
            align-items: center;
            gap: 32px;
            margin-bottom: 42px;
            overflow: visible;
          }

          /* Side text cards */
          .collab-side-card {
            padding: 8px 0;
            overflow: visible;
          }

          .collab-side-card.left-card {
            text-align: left;
          }

          .collab-side-card.right-card {
            text-align: left;
          }

          .collab-side-title {
            font-size: 34px;
            font-weight: 900;
            color: #0a1930;
            line-height: 1.15;
            letter-spacing: -0.025em;
            margin: 0 0 12px;
          }

          .collab-side-gradient-blue {
            background: linear-gradient(135deg, #0284c7 0%, #00c9f2 50%, #10b981 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .collab-side-gradient-green {
            background: linear-gradient(135deg, #10b981 0%, #84cc16 65%, #aeea00 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .collab-side-divider {
            width: 48px;
            height: 3px;
            border-radius: 2px;
            margin-bottom: 14px;
          }

          .collab-side-divider.left-divider {
            background: linear-gradient(90deg, #00c9f2 0%, #10b981 100%);
          }

          .collab-side-divider.right-divider {
            background: linear-gradient(90deg, #10b981 0%, #84cc16 100%);
          }

          .collab-side-desc {
            font-size: 14.5px;
            color: #475569;
            line-height: 1.65;
            margin: 0;
            max-width: 235px;
          }

          /* Synergy Canvas Container - 450px height with central leaf rosette */
          .collab-synergy-canvas {
            position: relative;
            width: 100%;
            height: 450px;
            max-width: 620px;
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
          }

          /* Center Core Leaf Emblem */
          .collab-center-core {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 175px;
            height: 175px;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 6;
          }

          .collab-core-glow-halo {
            position: absolute;
            width: 220px;
            height: 220px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(0, 201, 242, 0.48) 0%, rgba(132, 204, 22, 0.32) 50%, transparent 75%);
            filter: blur(20px);
            z-index: 1;
            pointer-events: none;
            animation: coreHaloPulse 4s ease-in-out infinite alternate;
          }

          @keyframes coreHaloPulse {
            0% { transform: scale(0.94); opacity: 0.7; }
            100% { transform: scale(1.06); opacity: 0.95; }
          }

          .collab-leaf-emblem-wrap {
            position: relative;
            z-index: 2;
            width: 165px;
            height: 165px;
            display: flex;
            align-items: center;
            justify-content: center;
            filter: drop-shadow(0 16px 36px rgba(0, 201, 242, 0.45)) drop-shadow(0 6px 16px rgba(132, 204, 22, 0.35));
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

          /* Leaf Petal Card Containers - Form a snug flower around central core */
          .collab-leaf-card {
            position: absolute;
            width: 172px;
            height: 110px;
            z-index: 5;
            cursor: default;
            user-select: none;
            transition: transform 0.28s ease, filter 0.28s ease;
            overflow: visible;
          }

          .collab-leaf-card:hover {
            transform: scale(1.05) translateY(-2px);
            filter: brightness(1.03);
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
            padding: 8px 14px;
            box-sizing: border-box;
          }

          .collab-leaf-icon {
            margin-bottom: 4px;
          }

          .collab-leaf-icon.blue-icon {
            color: #0284c7;
          }

          .collab-leaf-icon.green-icon {
            color: #15803d;
          }

          .collab-leaf-label {
            font-size: 13px;
            font-weight: 800;
            color: #0a1930;
            line-height: 1.25;
            letter-spacing: -0.01em;
          }

          /* Snug flower rosette placement around the central leaf core */
          .card-top-left {
            top: 52px;
            left: 62px;
          }

          .card-mid-left {
            top: 170px;
            left: 34px;
          }

          .card-bottom-left {
            top: 288px;
            left: 62px;
          }

          .card-top-right {
            top: 52px;
            right: 62px;
          }

          .card-mid-right {
            top: 170px;
            right: 34px;
          }

          .card-bottom-right {
            top: 288px;
            right: 62px;
          }

          /* Bottom CTA Button - Centered Horizontally below the Flower */
          .collab-cta-wrap {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            margin-top: 18px;
            margin-bottom: 24px;
            position: relative;
            z-index: 10;
          }

          .collab-partner-cta-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding: 14px 44px;
            border-radius: 999px;
            background: linear-gradient(90deg, #00c9f2 0%, #00b4d8 25%, #10b981 70%, #84cc16 100%);
            box-shadow: 0 10px 28px rgba(0, 201, 242, 0.38), 0 3px 10px rgba(132, 204, 22, 0.25);
            color: #ffffff;
            font-size: 15.5px;
            font-weight: 800;
            text-decoration: none;
            letter-spacing: -0.01em;
            transition: transform 0.22s ease, box-shadow 0.22s ease, filter 0.22s ease;
          }

          .collab-partner-cta-btn:hover {
            transform: translateY(-2px) scale(1.02);
            box-shadow: 0 14px 34px rgba(0, 201, 242, 0.48), 0 4px 14px rgba(132, 204, 22, 0.32);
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

          /* Responsive Adaptations */
          @media (max-width: 1140px) {
            .collab-synergy-grid {
              grid-template-columns: 210px 1fr 210px;
              gap: 20px;
            }

            .card-mid-left { left: 16px; }
            .card-mid-right { right: 16px; }
            .card-top-left { left: 45px; }
            .card-top-right { right: 45px; }
            .card-bottom-left { left: 45px; }
            .card-bottom-right { right: 45px; }
          }

          @media (max-width: 960px) {
            .collab-models-section {
              padding: 70px 0 70px;
            }

            .collab-synergy-grid {
              grid-template-columns: 1fr;
              gap: 36px;
            }

            .collab-side-card {
              max-width: 500px;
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
              height: 450px;
              max-width: 620px;
            }
          }

          @media (max-width: 640px) {
            .collab-models-section {
              padding: 50px 0 55px;
            }

            .collab-corner-decor-tl,
            .collab-corner-decor-br,
            .collab-corner-decor-tr,
            .collab-corner-decor-bl {
              display: none;
            }

            .collab-synergy-canvas {
              height: auto;
              min-height: auto;
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 14px;
            }

            .collab-floor-svg {
              display: none;
            }

            .collab-center-core {
              position: relative;
              top: auto;
              left: auto;
              transform: none;
              width: 130px;
              height: 130px;
              margin: 12px auto;
            }

            .collab-leaf-emblem-wrap {
              width: 120px;
              height: 120px;
            }

            .collab-leaf-card {
              position: static;
              width: 100%;
              max-width: 280px;
              height: 88px;
              margin: 3px auto;
            }

            .card-top-left, .card-mid-left, .card-bottom-left,
            .card-top-right, .card-mid-right, .card-bottom-right {
              position: static;
            }

            .collab-petal-shape {
              display: none;
            }

            .collab-leaf-card {
              background: #ffffff;
              border: 2px solid transparent;
              background-image: linear-gradient(#ffffff, #ffffff), linear-gradient(135deg, #00c9f2 0%, #10b981 50%, #84cc16 100%);
              background-origin: border-box;
              background-clip: padding-box, border-box;
              border-radius: 18px;
              box-shadow: 0 4px 16px rgba(0, 201, 242, 0.12);
            }

            .collab-side-title {
              font-size: 26px;
            }

            .collab-main-title {
              font-size: 25px;
            }

            .collab-subtitle {
              font-size: 14px;
            }

            .collab-partner-cta-btn {
              width: 100%;
              max-width: 320px;
              justify-content: center;
              padding: 13px 26px;
              font-size: 14.5px;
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
