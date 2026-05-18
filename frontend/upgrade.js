const fs = require('fs');
const path = require('path');

// 1. Update HTML
const htmlPath = path.join(__dirname, 'src', 'app', 'pages', 'landing', 'landing.component.html');
let htmlContent = fs.readFileSync(htmlPath, 'utf8');

const heroHtml = `
<section id="main" class="hero-section" (mousemove)="onMouseMove($event)">
      <!-- Cinematic Vignette Overlay -->
      <div class="hero-vignette"></div>

      <!-- Golden Light Rays -->
      <div class="hero-light-rays"></div>

      <!-- Floating Dust Particles -->
      <div class="hero-particles" [style.transform]="getParallaxTransform(0.02)">
            <span class="particle p1"></span>
            <span class="particle p2"></span>
            <span class="particle p3"></span>
            <span class="particle p4"></span>
            <span class="particle p5"></span>
            <span class="particle p6"></span>
            <span class="particle p7"></span>
            <span class="particle p8"></span>
      </div>

      <!-- Mist/Fog Layer -->
      <div class="hero-mist"></div>

      <!-- Background Birds -->
      <div class="hero-bg-birds" [style.transform]="getParallaxTransform(0.03)">
            <svg class="bird bird-1" width="28" height="10" viewBox="0 0 28 10" fill="none">
                  <path d="M0 8C4 4 7 2 14 5C21 2 24 4 28 8" stroke="#0B5D5B" stroke-width="1.2" stroke-linecap="round" fill="none" opacity="0.35" />
            </svg>
            <svg class="bird bird-2" width="22" height="8" viewBox="0 0 22 8" fill="none">
                  <path d="M0 6C3 3 5.5 1.5 11 4C16.5 1.5 19 3 22 6" stroke="#0B5D5B" stroke-width="1" stroke-linecap="round" fill="none" opacity="0.28" />
            </svg>
            <svg class="bird bird-3" width="18" height="7" viewBox="0 0 18 7" fill="none">
                  <path d="M0 5C2.5 2.5 4.5 1 9 3.5C13.5 1 15.5 2.5 18 5" stroke="#0B5D5B" stroke-width="1" stroke-linecap="round" fill="none" opacity="0.2" />
            </svg>
      </div>

      <!-- Floating Clouds -->
      <div class="hero-cloud cloud-1" [style.transform]="getParallaxTransform(0.015)"></div>
      <div class="hero-cloud cloud-2" [style.transform]="getParallaxTransform(0.025)"></div>
      <div class="hero-cloud cloud-3" [style.transform]="getParallaxTransform(0.01)"></div>

      <div class="hero-container">
            <!-- LEFT: Text Content -->
            <div class="hero-left" [style.transform]="getParallaxTransform(-0.01)">
                  <div class="hero-badge fade-in-up" style="animation-delay: 0.1s;">
                        <span class="badge-icon">✨</span>
                        <span class="badge-text">AI-Powered Travel Planning</span>
                  </div>

                  <h1 class="hero-heading fade-in-up" style="animation-delay: 0.2s;">
                        Forge unforgettable<br>
                        <span class="hero-heading-accent">journeys.</span>
                  </h1>

                  <p class="hero-paragraph fade-in-up" style="animation-delay: 0.3s;">
                        Plan, collaborate, and experience the world like never before.
                        AI-powered recommendations, real-time sync, and memories
                        that last a lifetime.
                  </p>

                  <div class="hero-cta-group fade-in-up" style="animation-delay: 0.4s;">
                        <a routerLink="/register" class="hero-btn-primary">
                              <span class="btn-text">Start Planning Now</span>
                              <span class="btn-arrow">→</span>
                              <span class="btn-glow"></span>
                        </a>
                        <a href="#features" class="hero-btn-secondary">
                              <span class="btn-text">Watch Demo</span>
                              <span class="btn-play">▶</span>
                        </a>
                  </div>
            </div>

            <!-- RIGHT: Floating Visual Elements -->
            <div class="hero-right" [style.transform]="getParallaxTransform(0.02)">
                  <!-- Airplane Dashed Path SVG -->
                  <svg class="airplane-path" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path class="plane-trail" d="M20 180 C80 120, 150 60, 220 90 S340 40, 380 20" stroke="#F4B52D" stroke-width="2" stroke-dasharray="8 6" stroke-linecap="round" fill="none" />
                  </svg>

                  <!-- Airplane Icon -->
                  <div class="airplane-icon">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="#F4B52D">
                              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                        </svg>
                  </div>

                  <!-- Tokyo Travel Card -->
                  <div class="hero-float-card travel-card" [style.transform]="getParallaxTransform(0.04)">
                        <div class="travel-card-img">
                              <img src="https://res.cloudinary.com/djha4r2ys/image/upload/v1779116110/e793a893-5f10-4512-96c7-c502b717d17d_vcyqgc.png" alt="Tokyo" />
                        </div>
                        <div class="travel-card-info">
                              <h4>Tokyo, Japan</h4>
                              <div class="travel-card-meta">
                                    <span class="star">⭐</span>
                                    <span>4.9</span>
                                    <span class="price">$$$</span>
                              </div>
                        </div>
                  </div>

                  <!-- Weather Widget -->
                  <div class="hero-float-card weather-widget" [style.transform]="getParallaxTransform(0.06)">
                        <span class="weather-icon">☀️</span>
                        <div class="weather-info">
                              <strong>24°C</strong>
                              <span>Sunny</span>
                        </div>
                  </div>

                  <!-- Hot Air Balloons -->
                  <div class="balloon balloon-1" [style.transform]="getParallaxTransform(0.03)">
                        <svg width="48" height="64" viewBox="0 0 48 64" fill="none">
                              <ellipse cx="24" cy="22" rx="18" ry="22" fill="#F4B52D" />
                              <ellipse cx="24" cy="22" rx="10" ry="22" fill="#E5A020" opacity="0.4" />
                              <rect x="20" y="42" width="8" height="4" rx="1" fill="#8B6914" />
                              <line x1="20" y1="44" x2="16" y2="54" stroke="#8B6914" stroke-width="1" />
                              <line x1="28" y1="44" x2="32" y2="54" stroke="#8B6914" stroke-width="1" />
                              <rect x="14" y="54" width="20" height="8" rx="2" fill="#8B6914" />
                        </svg>
                  </div>
                  <div class="balloon balloon-2" [style.transform]="getParallaxTransform(0.05)">
                        <svg width="36" height="48" viewBox="0 0 48 64" fill="none">
                              <ellipse cx="24" cy="22" rx="18" ry="22" fill="#0B5D5B" />
                              <ellipse cx="24" cy="22" rx="10" ry="22" fill="#0A4E4D" opacity="0.4" />
                              <rect x="20" y="42" width="8" height="4" rx="1" fill="#064241" />
                              <line x1="20" y1="44" x2="16" y2="54" stroke="#064241" stroke-width="1" />
                              <line x1="28" y1="44" x2="32" y2="54" stroke="#064241" stroke-width="1" />
                              <rect x="14" y="54" width="20" height="8" rx="2" fill="#064241" />
                        </svg>
                  </div>
            </div>
      </div>
</section>`;

// Replace from <section id="main"> down to just before <div id="trip">
const htmlStart = htmlContent.indexOf('<section id="main"');
const htmlEnd = htmlContent.indexOf('<div id="trip">');
if (htmlStart !== -1 && htmlEnd !== -1) {
    htmlContent = htmlContent.substring(0, htmlStart) + heroHtml + '\n' + htmlContent.substring(htmlEnd);
    fs.writeFileSync(htmlPath, htmlContent);
}


// 2. Update CSS
const cssPath = path.join(__dirname, 'src', 'app', 'pages', 'landing', 'landing.component.css');
let cssContent = fs.readFileSync(cssPath, 'utf8');

const heroCss = `
/* ═══════════════════════════════════════════════
   HERO SECTION — Cinematic AI Travel Landing
═══════════════════════════════════════════════ */

#main {
      width: 100%;
      min-height: 100vh;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #f5ecd0;
      background-image:
            linear-gradient(to bottom, rgba(245, 236, 208, 0.45) 0%, rgba(245, 236, 208, 0.15) 35%, transparent 65%, transparent 100%),
            url("https://res.cloudinary.com/djha4r2ys/image/upload/v1779125462/ChatGPT_Image_May_18_2026_11_00_26_PM_ruqmnh.png");
      background-size: cover, cover;
      background-position: center, center bottom;
      background-repeat: no-repeat, no-repeat;
      perspective: 1000px;
}

/* — Cinematic Vignette — */
.hero-vignette {
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse at center, transparent 45%, rgba(11, 30, 28, 0.25) 100%);
      z-index: 1;
      pointer-events: none;
      mix-blend-mode: multiply;
}

/* — Golden Light Rays — */
.hero-light-rays {
      position: absolute;
      top: -25%;
      right: 15%;
      width: 600px;
      height: 800px;
      background: conic-gradient(from 180deg at 50% 0%, transparent 0deg, rgba(244, 181, 45, 0.08) 30deg, transparent 60deg, rgba(244, 181, 45, 0.05) 90deg, transparent 120deg, rgba(244, 181, 45, 0.07) 150deg, transparent 180deg);
      z-index: 1;
      pointer-events: none;
      animation: lightRaysPulse 10s ease-in-out infinite;
      filter: blur(25px);
      transform-origin: top center;
}

@keyframes lightRaysPulse {
      0%, 100% { opacity: 0.7; transform: scale(1) rotate(0deg); }
      50% { opacity: 1; transform: scale(1.1) rotate(2deg); }
}

/* — Floating Dust Particles — */
.hero-particles {
      position: absolute;
      inset: 0;
      z-index: 3;
      pointer-events: none;
      transition: transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.particle {
      position: absolute;
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: rgba(255, 230, 150, 0.8);
      box-shadow: 0 0 10px rgba(255, 230, 150, 0.5);
      animation: particleFloat 12s ease-in-out infinite;
}

.p1 { top: 20%; left: 15%; animation-delay: 0s; animation-duration: 14s; }
.p2 { top: 35%; left: 70%; animation-delay: 2s; animation-duration: 11s; width: 2px; height: 2px; }
.p3 { top: 55%; left: 30%; animation-delay: 4s; animation-duration: 16s; }
.p4 { top: 15%; left: 80%; animation-delay: 1s; animation-duration: 13s; width: 5px; height: 5px; opacity: 0.6; }
.p5 { top: 70%; left: 50%; animation-delay: 5s; animation-duration: 10s; width: 3px; height: 3px; }
.p6 { top: 40%; left: 10%; animation-delay: 3s; animation-duration: 15s; }
.p7 { top: 60%; left: 85%; animation-delay: 6s; animation-duration: 12s; width: 2px; height: 2px; }
.p8 { top: 25%; left: 45%; animation-delay: 7s; animation-duration: 18s; width: 4px; height: 4px; opacity: 0.7; }

@keyframes particleFloat {
      0% { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
      15% { opacity: 1; }
      50% { transform: translateY(-80px) translateX(30px) scale(1.2); opacity: 0.7; }
      85% { opacity: 0.8; }
      100% { transform: translateY(-150px) translateX(-15px) scale(1); opacity: 0; }
}

/* — Mist/Fog Layer — */
.hero-mist {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 40%;
      background: linear-gradient(to top, rgba(245, 236, 208, 0.85) 0%, rgba(245, 236, 208, 0.4) 30%, transparent 100%);
      z-index: 2;
      pointer-events: none;
      animation: mistDrift 15s ease-in-out infinite alternate;
}

@keyframes mistDrift {
      0% { opacity: 0.8; transform: translateX(-2%); }
      100% { opacity: 1; transform: translateX(2%); }
}

/* — Background Birds — */
.hero-bg-birds {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      z-index: 3;
      transition: transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.bird { position: absolute; animation: birdFloat 12s ease-in-out infinite; }
.bird-1 { top: 12%; left: 25%; animation-delay: 0s; }
.bird-2 { top: 18%; left: 55%; animation-delay: 2.5s; }
.bird-3 { top: 8%; left: 72%; animation-delay: 5s; }

@keyframes birdFloat {
      0%, 100% { transform: translateX(0) translateY(0) scale(1); opacity: 0.8; }
      25% { transform: translateX(25px) translateY(-10px) scale(1.05); opacity: 1; }
      50% { transform: translateX(45px) translateY(5px) scale(1); opacity: 0.9; }
      75% { transform: translateX(20px) translateY(-5px) scale(0.95); opacity: 0.7; }
}

/* — Floating Clouds — */
.hero-cloud {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.5);
      filter: blur(40px);
      z-index: 2;
      pointer-events: none;
      transition: transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.cloud-1 { width: 350px; height: 100px; top: 12%; left: 3%; animation: cloudDrift 30s ease-in-out infinite; }
.cloud-2 { width: 280px; height: 80px; top: 22%; right: 5%; animation: cloudDrift 35s ease-in-out infinite reverse; }
.cloud-3 { width: 220px; height: 60px; top: 35%; left: 35%; animation: cloudDrift 25s ease-in-out infinite; animation-delay: 5s; }

@keyframes cloudDrift {
      0%, 100% { transform: translateX(0); opacity: 0.6; }
      50% { transform: translateX(80px); opacity: 0.4; }
}

/* ═══════════════════════════════════════════════
   HERO — Layout
═══════════════════════════════════════════════ */

.hero-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      max-width: 1200px;
      width: 100%;
      padding: 6rem 2rem 4rem 0;
      position: relative;
      z-index: 5;
      align-items: center;
      box-sizing: border-box;
      left: -6rem;
}

/* ═══════════════════════════════════════════════
   HERO LEFT — Text Content
═══════════════════════════════════════════════ */

.hero-left {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 1.75rem;
      transition: transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.fade-in-up {
      animation: heroFadeInUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@keyframes heroFadeInUp {
      from { opacity: 0; transform: translateY(40px); }
      to { opacity: 1; transform: translateY(0); }
}

/* Badge */
.hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.55rem 1.25rem;
      background: rgba(255, 255, 255, 0.6);
      backdrop-filter: blur(12px) saturate(1.5);
      -webkit-backdrop-filter: blur(12px) saturate(1.5);
      border: 1px solid rgba(255, 255, 255, 0.4);
      border-radius: 50px;
      font-size: 0.85rem;
      font-weight: 600;
      color: #0B5D5B;
      box-shadow: 0 4px 15px rgba(11, 93, 91, 0.08);
}

.badge-icon { font-size: 1.1rem; }

/* Heading — Premium Typography */
.hero-heading {
      font-family: 'Poppins', sans-serif;
      font-size: 4.5rem;
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -0.04em;
      color: #0B5D5B;
      margin: 0;
      text-shadow: 0 8px 30px rgba(11, 93, 91, 0.15);
}

.hero-heading-accent {
      background: linear-gradient(135deg, #F4B52D 0%, #E8A11A 30%, #D4941A 60%, #F4B52D 100%);
      background-size: 300% 300%;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: gradientShimmer 5s ease-in-out infinite;
      filter: drop-shadow(0 4px 12px rgba(244, 181, 45, 0.3));
}

@keyframes gradientShimmer {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
}

/* Paragraph */
.hero-paragraph {
      font-size: 1.1rem;
      font-weight: 500;
      line-height: 1.75;
      color: rgba(11, 50, 48, 0.85);
      max-width: 460px;
      margin: 0;
      text-shadow: 0 2px 10px rgba(255, 255, 255, 0.5);
}

/* ═══════════════════════════════════════════════
   HERO — CTA Buttons
═══════════════════════════════════════════════ */

.hero-cta-group {
      display: flex;
      align-items: center;
      gap: 1.25rem;
      flex-wrap: wrap;
}

/* Primary Button */
.hero-btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      padding: 1.1rem 2.5rem;
      font-size: 1.05rem;
      font-weight: 600;
      font-family: 'Poppins', sans-serif;
      color: #ffffff;
      background: linear-gradient(135deg, #0B5D5B 0%, #073836 100%);
      border: none;
      border-radius: 50px;
      text-decoration: none;
      position: relative;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(11, 93, 91, 0.3);
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      cursor: pointer;
}

.hero-btn-primary:hover {
      transform: translateY(-4px) scale(1.03);
      box-shadow: 0 18px 45px rgba(11, 93, 91, 0.45), 0 0 25px rgba(11, 93, 91, 0.2);
}

.hero-btn-primary .btn-arrow {
      transition: transform 0.35s ease;
      font-size: 1.2rem;
}

.hero-btn-primary:hover .btn-arrow {
      transform: translateX(6px);
}

/* Animated border glow */
.btn-glow {
      position: absolute;
      inset: -2px;
      border-radius: 52px;
      background: linear-gradient(135deg, rgba(244, 181, 45, 0.6), transparent, rgba(11, 93, 91, 0.5));
      background-size: 300% 300%;
      z-index: -1;
      animation: btnGlowSpin 4s ease-in-out infinite;
      opacity: 0;
      transition: opacity 0.4s ease;
}

.hero-btn-primary:hover .btn-glow {
      opacity: 1;
}

@keyframes btnGlowSpin {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
}

/* Secondary Button */
.hero-btn-secondary {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      padding: 1.1rem 2.5rem;
      font-size: 1.05rem;
      font-weight: 600;
      font-family: 'Poppins', sans-serif;
      color: #0B5D5B;
      background: rgba(255, 255, 255, 0.65);
      backdrop-filter: blur(15px);
      -webkit-backdrop-filter: blur(15px);
      border: 1.5px solid rgba(11, 93, 91, 0.2);
      border-radius: 50px;
      text-decoration: none;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      cursor: pointer;
}

.hero-btn-secondary:hover {
      background: rgba(255, 255, 255, 0.9);
      border-color: rgba(11, 93, 91, 0.4);
      transform: translateY(-4px) scale(1.03);
      box-shadow: 0 15px 35px rgba(11, 93, 91, 0.15);
}

.btn-play { font-size: 0.75rem; }

/* ═══════════════════════════════════════════════
   HERO RIGHT — Floating Visuals
═══════════════════════════════════════════════ */

.hero-right {
      position: relative;
      width: 100%;
      height: 520px;
      animation: heroFadeInRight 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
      transition: transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

@keyframes heroFadeInRight {
      from { opacity: 0; transform: translateX(50px) scale(0.95); }
      to { opacity: 1; transform: translateX(0) scale(1); }
}

/* Airplane Path */
.airplane-path {
      position: absolute;
      top: 15%; left: 8%;
      width: 90%; height: auto;
      z-index: 2; opacity: 0.6;
      filter: drop-shadow(0 2px 4px rgba(244, 181, 45, 0.3));
}

.plane-trail {
      stroke-dashoffset: 500;
      animation: trailDraw 4s cubic-bezier(0.16, 1, 0.3, 1) 0.8s forwards;
}

@keyframes trailDraw { to { stroke-dashoffset: 0; } }

/* Airplane Icon */
.airplane-icon {
      position: absolute;
      top: 12%; right: 2%;
      z-index: 4;
      animation: planeMove 16s ease-in-out infinite;
      transform: rotate(-25deg);
      filter: drop-shadow(0 6px 12px rgba(244, 181, 45, 0.4));
}

@keyframes planeMove {
      0% { transform: rotate(-25deg) translate(0, 0) scale(1); }
      25% { transform: rotate(-18deg) translate(-25px, -15px) scale(1.05); }
      50% { transform: rotate(-32deg) translate(-50px, 8px) scale(0.95); }
      75% { transform: rotate(-20deg) translate(-20px, -12px) scale(1.02); }
      100% { transform: rotate(-25deg) translate(0, 0) scale(1); }
}

/* Floating Cards — Premium Cinematic Glassmorphism */
.hero-float-card {
      position: absolute;
      background: rgba(255, 255, 255, 0.65);
      backdrop-filter: blur(24px) saturate(1.8);
      -webkit-backdrop-filter: blur(24px) saturate(1.8);
      border: 1px solid rgba(255, 255, 255, 0.7);
      border-radius: 22px;
      box-shadow:
            0 12px 40px rgba(11, 30, 28, 0.12),
            0 1px 0 rgba(255, 255, 255, 0.8) inset,
            0 0 20px rgba(255, 255, 255, 0.3) inset;
      z-index: 6;
      transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.hero-float-card:hover {
      background: rgba(255, 255, 255, 0.8);
      transform: translateY(-12px) scale(1.06) !important;
      box-shadow:
            0 25px 60px rgba(11, 30, 28, 0.18),
            0 1px 0 rgba(255, 255, 255, 1) inset,
            0 0 30px rgba(255, 255, 255, 0.6) inset;
      border-color: rgba(255, 255, 255, 0.9);
}

/* Travel Card */
.travel-card {
      top: 5%; left: 18%;
      display: flex; align-items: center;
      gap: 1.1rem; padding: 1rem 1.5rem;
      animation: floatCardPremium 8s ease-in-out infinite;
}

.travel-card-img {
      width: 60px; height: 60px;
      border-radius: 16px;
      overflow: hidden; flex-shrink: 0;
      box-shadow: 0 6px 16px rgba(11, 30, 28, 0.15);
}

.travel-card-img img { width: 100%; height: 100%; object-fit: cover; }

.travel-card-info h4 {
      font-family: 'Poppins', sans-serif;
      font-size: 1.05rem; font-weight: 700;
      color: #0b1e1c; margin: 0 0 0.2rem;
}

.travel-card-meta {
      display: flex; align-items: center;
      gap: 0.6rem; font-size: 0.85rem;
      color: #4a5c5a; font-weight: 500;
}

.travel-card-meta .star { font-size: 0.8rem; }
.travel-card-meta .price { color: #0B5D5B; font-weight: 800; }

/* Weather Widget */
.weather-widget {
      bottom: 28%; right: 2%;
      display: flex; align-items: center;
      gap: 0.85rem; padding: 1rem 1.5rem;
      animation: floatCardPremium 9s ease-in-out infinite;
      animation-delay: 2.5s;
}

.weather-icon { font-size: 1.75rem; filter: drop-shadow(0 4px 8px rgba(244, 181, 45, 0.3)); }

.weather-info { display: flex; flex-direction: column; }
.weather-info strong {
      font-family: 'Poppins', sans-serif;
      font-size: 1.1rem; font-weight: 700; color: #0b1e1c;
}
.weather-info span { font-size: 0.85rem; color: #4a5c5a; font-weight: 500; }

@keyframes floatCardPremium {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-20px) rotate(1.5deg); }
}

/* Hot Air Balloons */
.balloon { position: absolute; z-index: 4; transition: transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94); }

.balloon-1 {
      top: 0; right: 10%;
      animation: balloonFloatPremium 10s ease-in-out infinite;
      filter: drop-shadow(0 12px 24px rgba(244, 181, 45, 0.25));
}

.balloon-2 {
      top: 35%; left: 42%;
      animation: balloonFloatPremium 12s ease-in-out infinite;
      animation-delay: 4s;
      filter: drop-shadow(0 10px 20px rgba(11, 93, 91, 0.2));
}

@keyframes balloonFloatPremium {
      0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
      33% { transform: translateY(-25px) rotate(3deg) scale(1.02); }
      66% { transform: translateY(-12px) rotate(-2deg) scale(0.98); }
}

/* ═══════════════════════════════════════════════
   HERO — Responsive Design
═══════════════════════════════════════════════ */

@media (max-width: 1024px) {
      .hero-container {
            grid-template-columns: 1fr;
            gap: 3.5rem;
            padding: 6rem 2rem 4rem;
            left: 0;
      }

      .hero-left { align-items: center; text-align: center; }
      .hero-heading { font-size: 3.5rem; }
      .hero-paragraph { max-width: 90%; text-align: center; }
      .hero-cta-group { justify-content: center; }
      .hero-right { height: 420px; }
      .hero-light-rays { right: 5%; width: 400px; }
}

@media (max-width: 640px) {
      #main { min-height: auto; padding-bottom: 3rem; background-position: center bottom; }
      .hero-heading { font-size: 2.6rem; }
      .hero-paragraph { font-size: 1rem; }

      .hero-cta-group { flex-direction: column; width: 100%; }
      .hero-btn-primary, .hero-btn-secondary {
            width: 100%; justify-content: center; text-align: center;
      }

      .hero-right { height: 320px; }
      .travel-card { left: 5%; top: 5%; padding: 0.75rem 1rem; }
      .weather-widget { right: 2%; bottom: 40%; padding: 0.75rem 1rem; }
      .balloon-1 { right: 3%; }
      .balloon-2 { left: 20%; }
      .cloud-1 { width: 200px; }
      .cloud-2 { width: 160px; }
      .cloud-3 { display: none; }
      .hero-light-rays { display: none; }
}
`;

const cssStart = cssContent.indexOf('#main {');
const cssEnd = cssContent.indexOf('#trip {');

if (cssStart !== -1 && cssEnd !== -1) {
      // Need to capture from the start of the comment block before #main
      const actualStart = cssContent.lastIndexOf('/* ═══════════════════════════════════════════════', cssStart);
      cssContent = cssContent.substring(0, actualStart !== -1 ? actualStart : cssStart) + heroCss + '\\n' + cssContent.substring(cssEnd);
      fs.writeFileSync(cssPath, cssContent);
}

// 3. Update TS component to handle parallax
const tsPath = path.join(__dirname, 'src', 'app', 'pages', 'landing', 'landing.component.ts');
let tsContent = fs.readFileSync(tsPath, 'utf8');

if (!tsContent.includes('onMouseMove')) {
      const tsInsert = `
  mouseX = 0;
  mouseY = 0;

  onMouseMove(event: MouseEvent) {
    this.mouseX = (event.clientX / window.innerWidth - 0.5) * 100;
    this.mouseY = (event.clientY / window.innerHeight - 0.5) * 100;
  }

  getParallaxTransform(factor: number): string {
    return \`translate(\${this.mouseX * factor}px, \${this.mouseY * factor}px)\`;
  }
`;
      tsContent = tsContent.replace('export class LandingComponent {', 'export class LandingComponent {' + tsInsert);
      fs.writeFileSync(tsPath, tsContent);
}

console.log('Successfully upgraded to Cinematic Hero Section!');
