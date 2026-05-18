const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, 'src', 'app', 'pages', 'landing', 'landing.component.css');
const content = fs.readFileSync(cssPath, 'utf8');
const lines = content.split('\n');

const newCSS = \/* ===============================================
   HERO SECTION - Cinematic AI Travel Landing
=============================================== */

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
            url("https://res.cloudinary.com/djha4r2ys/image/upload/v1779124713/346092f5-01c0-4157-b504-df4e8e5e9da5_qrnxuj.png");
      background-size: cover, cover;
      background-position: center, center bottom;
      background-repeat: no-repeat, no-repeat;
}

/* - Cinematic Vignette - */
.hero-vignette {
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse at center, transparent 55%, rgba(11, 30, 28, 0.12) 100%);
      z-index: 1;
      pointer-events: none;
}

/* - Golden Light Rays - */
.hero-light-rays {
      position: absolute;
      top: -20%;
      right: 15%;
      width: 500px;
      height: 700px;
      background: conic-gradient(from 180deg at 50% 0%, transparent 0deg, rgba(244, 181, 45, 0.06) 30deg, transparent 60deg, rgba(244, 181, 45, 0.04) 90deg, transparent 120deg, rgba(244, 181, 45, 0.05) 150deg, transparent 180deg);
      z-index: 1;
      pointer-events: none;
      animation: lightRaysPulse 8s ease-in-out infinite;
      filter: blur(20px);
}

@keyframes lightRaysPulse {
      0%, 100% { opacity: 0.6; transform: scale(1) rotate(0deg); }
      50% { opacity: 0.9; transform: scale(1.05) rotate(2deg); }
}

/* - Floating Dust Particles - */
.hero-particles {
      position: absolute;
      inset: 0;
      z-index: 3;
      pointer-events: none;
}

.particle {
      position: absolute;
      width: 3px;
      height: 3px;
      border-radius: 50%;
      background: rgba(244, 181, 45, 0.5);
      animation: particleFloat 12s ease-in-out infinite;
}

.p1 { top: 20%; left: 15%; animation-delay: 0s; animation-duration: 14s; }
.p2 { top: 35%; left: 70%; animation-delay: 2s; animation-duration: 11s; width: 2px; height: 2px; }
.p3 { top: 55%; left: 30%; animation-delay: 4s; animation-duration: 16s; }
.p4 { top: 15%; left: 80%; animation-delay: 1s; animation-duration: 13s; width: 4px; height: 4px; opacity: 0.3; }
.p5 { top: 70%; left: 50%; animation-delay: 5s; animation-duration: 10s; width: 2px; height: 2px; }
.p6 { top: 40%; left: 10%; animation-delay: 3s; animation-duration: 15s; }
.p7 { top: 60%; left: 85%; animation-delay: 6s; animation-duration: 12s; width: 2px; height: 2px; }
.p8 { top: 25%; left: 45%; animation-delay: 7s; animation-duration: 18s; width: 4px; height: 4px; opacity: 0.25; }

@keyframes particleFloat {
      0% { transform: translateY(0) translateX(0); opacity: 0; }
      15% { opacity: 0.6; }
      50% { transform: translateY(-60px) translateX(20px); opacity: 0.4; }
      85% { opacity: 0.5; }
      100% { transform: translateY(-120px) translateX(-10px); opacity: 0; }
}

/* - Mist/Fog Layer - */
.hero-mist {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 35%;
      background: linear-gradient(to top, rgba(245, 236, 208, 0.7) 0%, rgba(245, 236, 208, 0.3) 40%, transparent 100%);
      z-index: 2;
      pointer-events: none;
      animation: mistDrift 10s ease-in-out infinite;
}

@keyframes mistDrift {
      0%, 100% { opacity: 0.8; transform: translateX(0); }
      50% { opacity: 0.6; transform: translateX(15px); }
}

/* - Background Birds - */
.hero-bg-birds {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      z-index: 3;
}

.bird { position: absolute; animation: birdFloat 8s ease-in-out infinite; }
.bird-1 { top: 12%; left: 25%; animation-delay: 0s; }
.bird-2 { top: 18%; left: 55%; animation-delay: 2.5s; }
.bird-3 { top: 8%; left: 72%; animation-delay: 5s; }

@keyframes birdFloat {
      0%, 100% { transform: translateX(0) translateY(0); }
      25% { transform: translateX(18px) translateY(-6px); }
      50% { transform: translateX(35px) translateY(3px); }
      75% { transform: translateX(18px) translateY(-4px); }
}

/* - Floating Clouds - */
.hero-cloud {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.45);
      filter: blur(35px);
      z-index: 2;
      pointer-events: none;
}

.cloud-1 { width: 320px; height: 90px; top: 14%; left: 4%; animation: cloudDrift 28s ease-in-out infinite; }
.cloud-2 { width: 240px; height: 65px; top: 24%; right: 8%; animation: cloudDrift 32s ease-in-out infinite reverse; }
.cloud-3 { width: 200px; height: 55px; top: 38%; left: 38%; animation: cloudDrift 22s ease-in-out infinite; animation-delay: 6s; }

@keyframes cloudDrift {
      0%, 100% { transform: translateX(0); opacity: 0.5; }
      50% { transform: translateX(70px); opacity: 0.3; }
}

/* ===============================================
   HERO - Layout
=============================================== */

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

/* ===============================================
   HERO LEFT - Text Content
=============================================== */

.hero-left {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 1.75rem;
      animation: heroSlideInLeft 1s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@keyframes heroSlideInLeft {
      from { opacity: 0; transform: translateX(-40px) translateY(10px); }
      to { opacity: 1; transform: translateX(0) translateY(0); }
}

/* Badge */
.hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.55rem 1.25rem;
      background: rgba(11, 93, 91, 0.08);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border: 1px solid rgba(11, 93, 91, 0.12);
      border-radius: 50px;
      font-size: 0.85rem;
      font-weight: 600;
      color: #0B5D5B;
      animation: heroSlideInLeft 1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both;
}

.badge-icon { font-size: 1rem; }

/* Heading - Premium Typography */
.hero-heading {
      font-family: 'Poppins', sans-serif;
      font-size: 4rem;
      font-weight: 800;
      line-height: 1.08;
      letter-spacing: -0.035em;
      color: #0B5D5B;
      margin: 0;
      text-shadow: 0 2px 20px rgba(11, 93, 91, 0.08);
      animation: heroSlideInLeft 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both;
}

.hero-heading-accent {
      background: linear-gradient(135deg, #F4B52D 0%, #E8A11A 30%, #D4941A 60%, #F4B52D 100%);
      background-size: 300% 300%;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: gradientShimmer 5s ease-in-out infinite;
      filter: drop-shadow(0 2px 8px rgba(244, 181, 45, 0.2));
}

@keyframes gradientShimmer {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
}

/* Paragraph */
.hero-paragraph {
      font-size: 1.05rem;
      font-weight: 400;
      line-height: 1.75;
      color: rgba(11, 50, 48, 0.75);
      max-width: 440px;
      margin: 0;
      animation: heroSlideInLeft 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
}

/* ===============================================
   HERO - CTA Buttons
=============================================== */

.hero-cta-group {
      display: flex;
      align-items: center;
      gap: 1.25rem;
      flex-wrap: wrap;
      animation: heroSlideInLeft 1s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both;
}

/* Primary Button */
.hero-btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      padding: 1rem 2.25rem;
      font-size: 1rem;
      font-weight: 600;
      font-family: 'Poppins', sans-serif;
      color: #ffffff;
      background: linear-gradient(135deg, #0B5D5B 0%, #094B49 100%);
      border: none;
      border-radius: 50px;
      text-decoration: none;
      position: relative;
      overflow: hidden;
      box-shadow: 0 8px 28px rgba(11, 93, 91, 0.25);
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      cursor: pointer;
}

.hero-btn-primary:hover {
      transform: translateY(-3px) scale(1.02);
      box-shadow: 0 16px 40px rgba(11, 93, 91, 0.35), 0 0 20px rgba(11, 93, 91, 0.15);
}

.hero-btn-primary .btn-arrow {
      transition: transform 0.35s ease;
      font-size: 1.15rem;
}

.hero-btn-primary:hover .btn-arrow {
      transform: translateX(5px);
}

/* Animated border glow */
.btn-glow {
      position: absolute;
      inset: -2px;
      border-radius: 52px;
      background: linear-gradient(135deg, rgba(244, 181, 45, 0.4), transparent, rgba(11, 93, 91, 0.3));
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
      padding: 1rem 2.25rem;
      font-size: 1rem;
      font-weight: 600;
      font-family: 'Poppins', sans-serif;
      color: #0B5D5B;
      background: rgba(255, 255, 255, 0.5);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1.5px solid rgba(11, 93, 91, 0.12);
      border-radius: 50px;
      text-decoration: none;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      cursor: pointer;
}

.hero-btn-secondary:hover {
      background: rgba(255, 255, 255, 0.75);
      border-color: rgba(11, 93, 91, 0.25);
      transform: translateY(-3px) scale(1.02);
      box-shadow: 0 12px 32px rgba(11, 93, 91, 0.1);
}

.btn-play { font-size: 0.7rem; }

/* ===============================================
   HERO RIGHT - Floating Visuals
=============================================== */

.hero-right {
      position: relative;
      width: 100%;
      height: 480px;
      animation: heroFadeInRight 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
}

@keyframes heroFadeInRight {
      from { opacity: 0; transform: translateX(30px); }
      to { opacity: 1; transform: translateX(0); }
}

/* Airplane Path */
.airplane-path {
      position: absolute;
      top: 10%; left: 5%;
      width: 85%; height: auto;
      z-index: 2; opacity: 0.55;
}

.plane-trail {
      stroke-dashoffset: 500;
      animation: trailDraw 3.5s ease-out 0.5s forwards;
}

@keyframes trailDraw { to { stroke-dashoffset: 0; } }

/* Airplane Icon */
.airplane-icon {
      position: absolute;
      top: 8%; right: 5%;
      z-index: 4;
      animation: planeMove 14s ease-in-out infinite;
      transform: rotate(-25deg);
      filter: drop-shadow(0 4px 8px rgba(244, 181, 45, 0.25));
}

@keyframes planeMove {
      0% { transform: rotate(-25deg) translate(0, 0); }
      25% { transform: rotate(-20deg) translate(-22px, -12px); }
      50% { transform: rotate(-30deg) translate(-42px, 6px); }
      75% { transform: rotate(-22deg) translate(-16px, -9px); }
      100% { transform: rotate(-25deg) translate(0, 0); }
}

/* Floating Cards - Premium Glassmorphism */
.hero-float-card {
      position: absolute;
      background: rgba(255, 255, 255, 0.7);
      backdrop-filter: blur(20px) saturate(1.4);
      -webkit-backdrop-filter: blur(20px) saturate(1.4);
      border: 1px solid rgba(255, 255, 255, 0.5);
      border-radius: 20px;
      box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.06),
            0 1px 0 rgba(255, 255, 255, 0.4) inset;
      z-index: 6;
      transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.hero-float-card:hover {
      transform: translateY(-8px) scale(1.04);
      box-shadow:
            0 20px 50px rgba(0, 0, 0, 0.1),
            0 1px 0 rgba(255, 255, 255, 0.6) inset;
      border-color: rgba(255, 255, 255, 0.7);
}

/* Travel Card */
.travel-card {
      top: 2%; left: 15%;
      display: flex; align-items: center;
      gap: 1rem; padding: 0.9rem 1.35rem;
      animation: floatCard 7s ease-in-out infinite;
}

.travel-card-img {
      width: 54px; height: 54px;
      border-radius: 14px;
      overflow: hidden; flex-shrink: 0;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.travel-card-img img { width: 100%; height: 100%; object-fit: cover; }

.travel-card-info h4 {
      font-family: 'Poppins', sans-serif;
      font-size: 0.95rem; font-weight: 700;
      color: #1a1a1a; margin: 0 0 0.2rem;
}

.travel-card-meta {
      display: flex; align-items: center;
      gap: 0.5rem; font-size: 0.82rem;
      color: #666; font-weight: 500;
}

.travel-card-meta .star { font-size: 0.75rem; }
.travel-card-meta .price { color: #0B5D5B; font-weight: 700; }

/* Weather Widget */
.weather-widget {
      bottom: 32%; right: 5%;
      display: flex; align-items: center;
      gap: 0.75rem; padding: 0.9rem 1.35rem;
      animation: floatCard 8s ease-in-out infinite;
      animation-delay: 2s;
}

.weather-icon { font-size: 1.5rem; }

.weather-info { display: flex; flex-direction: column; }
.weather-info strong {
      font-family: 'Poppins', sans-serif;
      font-size: 1rem; font-weight: 700; color: #1a1a1a;
}
.weather-info span { font-size: 0.8rem; color: #888; font-weight: 500; }

@keyframes floatCard {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-16px); }
}

/* Hot Air Balloons */
.balloon { position: absolute; z-index: 4; }

.balloon-1 {
      top: 0; right: 8%;
      animation: balloonFloat 9s ease-in-out infinite;
      filter: drop-shadow(0 8px 16px rgba(244, 181, 45, 0.15));
}

.balloon-2 {
      top: 32%; left: 38%;
      animation: balloonFloat 11s ease-in-out infinite;
      animation-delay: 3.5s;
      filter: drop-shadow(0 6px 12px rgba(11, 93, 91, 0.12));
}

@keyframes balloonFloat {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      33% { transform: translateY(-20px) rotate(2.5deg); }
      66% { transform: translateY(-10px) rotate(-1.5deg); }
}

/* ===============================================
   HERO - Responsive Design
=============================================== */

@media (max-width: 1024px) {
      .hero-container {
            grid-template-columns: 1fr;
            gap: 3rem;
            padding: 5rem 1.5rem 3rem;
            left: 0;
      }

      .hero-left { align-items: center; text-align: center; }
      .hero-heading { font-size: 3.2rem; }
      .hero-paragraph { max-width: 100%; text-align: center; }
      .hero-cta-group { justify-content: center; }
      .hero-right { height: 360px; }
      .hero-light-rays { right: 5%; width: 350px; }
}

@media (max-width: 640px) {
      #main { min-height: auto; padding-bottom: 2rem; }
      .hero-heading { font-size: 2.4rem; }
      .hero-paragraph { font-size: 0.95rem; }

      .hero-cta-group { flex-direction: column; width: 100%; }
      .hero-btn-primary, .hero-btn-secondary {
            width: 100%; justify-content: center; text-align: center;
      }

      .hero-right { height: 280px; }
      .travel-card { left: 5%; top: 5%; }
      .weather-widget { right: 2%; bottom: 40%; }
      .balloon-1 { right: 3%; }
      .balloon-2 { left: 20%; }
      .cloud-1 { width: 180px; }
      .cloud-2 { width: 140px; }
      .cloud-3 { display: none; }
      .hero-light-rays { display: none; }
}
\;

const startIdx = lines.findIndex(line => line.includes('HERO SECTION — Premium AI Travel Landing') || line.includes('HERO SECTION - Cinematic AI Travel Landing'));
const endIdx = lines.findIndex(line => line.includes('#trip {'));

if (startIdx !== -1 && endIdx !== -1) {
    const beforeCSS = lines.slice(0, startIdx - 1).join('\n');
    const afterCSS = lines.slice(endIdx).join('\n');
    const finalCSS = beforeCSS + '\n' + newCSS + '\n' + afterCSS;
    fs.writeFileSync(cssPath, finalCSS);
    console.log('Successfully updated landing.component.css');
} else {
    console.error('Could not find start or end index for HERO section', {startIdx, endIdx});
}
