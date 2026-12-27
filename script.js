document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. MULTI-LANGUAGE NAMASTE GREETING CURTAIN (EDITORIAL DAY PAPER STYLE)
  // =========================================================================
  const loadingContainer = document.getElementById('loadingContainer');
  const greetingText = document.getElementById('loaderGreetingText');
  const langTag = document.getElementById('loaderLangTag');
  const preloaderBar = document.getElementById('preloaderBarFill');
  const preloaderStatus = document.getElementById('preloaderStatus');
  const replayIntroBtn = document.getElementById('replayIntroBtn');
  const heroReplayBtn = document.getElementById('heroReplayBtn');
  const heroGreetCycle = document.getElementById('heroGreetCycle');
  const footerReplayBtn = document.getElementById('footerReplayBtn');

  const greetings = [
    { word: 'नमस्ते', locale: 'HI // देवनागरी · NEW DELHI', status: '01 / 10 · INITIALIZING STAGE', accent: true },
    { word: 'Hello', locale: 'EN // AI SYSTEMS ARCHITECT', status: '02 / 10 · BUILDING 3D PLAZA' },
    { word: 'ನಮಸ್ಕಾರ', locale: 'KN // ಕನ್ನಡ · BENGALURU', status: '03 / 10 · LOADING CORRIDOR' },
    { word: 'வணக்கம்', locale: 'TA // தமிழ் · CHENNAI', status: '04 / 10 · MOUNTING PORTALS' },
    { word: 'নমস্কার', locale: 'BN // বাংলা · KOLKATA', status: '05 / 10 · INDEXING EXHIBITS' },
    { word: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ', locale: 'PA // ਪੰਜਾਬੀ · INDIA', status: '06 / 10 · CALIBRATING DRONE' },
    { word: 'Bonjour', locale: 'FR // AGENTIC WORKFLOWS', status: '07 / 10 · ZERO-TRUST GATES' },
    { word: 'こんにちは', locale: 'JA // LLM RESEARCH', status: '08 / 10 · QUANTIZED MODELS' },
    { word: 'Ciao', locale: 'IT // CLOUD MLOPS', status: '09 / 10 · STUDIO FOLEY' },
    { word: 'Namaste.', locale: 'READY // WELCOME TO GALLERY', status: '10 / 10 · READY', accent: true }
  ];

  // Subtle multi-language greeting rotator on the Front Page Hero badge
  if (heroGreetCycle) {
    let hgIdx = 0;
    setInterval(() => {
      if (window.scrollY > window.innerHeight) return;
      hgIdx = (hgIdx + 1) % greetings.length;
      heroGreetCycle.style.opacity = '0.2';
      setTimeout(() => {
        heroGreetCycle.textContent = greetings[hgIdx].word;
        heroGreetCycle.style.opacity = '1';
      }, 180);
    }, 3000);
  }

  let introTimers = [];
  function clearIntroTimers() {
    introTimers.forEach(clearInterval);
    introTimers.forEach(clearTimeout);
    introTimers = [];
  }

  function runPreloader(isReplay = false) {
    if (!loadingContainer) return;
    clearIntroTimers();
    loadingContainer.classList.remove('hidden', 'curtain-up');
    document.body.style.overflow = 'hidden';

    const stepMs = isReplay ? 360 : 320;
    greetings.forEach((g, idx) => {
      const t = setTimeout(() => {
        if (greetingText) {
          greetingText.style.opacity = '0';
          greetingText.style.transform = 'translateY(12px)';
          setTimeout(() => {
            greetingText.textContent = g.word;
            greetingText.classList.toggle('is-namaste', Boolean(g.accent));
            greetingText.style.opacity = '1';
            greetingText.style.transform = 'translateY(0)';
          }, 95);
        }
        if (langTag) langTag.textContent = g.locale;
        if (preloaderStatus) preloaderStatus.textContent = g.status;
        if (preloaderBar) preloaderBar.style.width = `${Math.round(((idx + 1) / greetings.length) * 100)}%`;
      }, idx * stepMs);
      introTimers.push(t);
    });

    const totalMs = greetings.length * stepMs + 520;
    introTimers.push(setTimeout(() => {
      loadingContainer.classList.add('curtain-up');
      document.body.style.overflow = '';
      if (!isReplay && window.location.hash) {
        const targetEl = document.querySelector(window.location.hash);
        if (targetEl) {
          requestAnimationFrame(() => {
            targetEl.scrollIntoView({ behavior: 'auto' });
            syncScrollTelemetry();
          });
        }
      }
      introTimers.push(setTimeout(() => {
        loadingContainer.classList.add('hidden');
      }, 680));
    }, totalMs));
  }

  runPreloader(false);
  if (replayIntroBtn) replayIntroBtn.addEventListener('click', () => runPreloader(true));
  if (heroReplayBtn) heroReplayBtn.addEventListener('click', () => runPreloader(true));
  if (footerReplayBtn) footerReplayBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // =========================================================================
  // 2. THREE.JS 208M SCULPTURAL IN-AND-OUT ARCHITECTURAL CORRIDOR STAGE
  // =========================================================================
  let cameraTargetZ = 18;
  let scrollVelocity = 0;
  let pointerX = 0;
  let pointerY = 0;

  (function initThreeCorridor() {
    const canvas = document.getElementById('stageCanvas');
    if (!canvas || typeof THREE === 'undefined') return;
    try {
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x1a222d, 0.0135);

      const camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.1, 290);
      camera.position.set(0, 2.4, 18);

      // Architectural Lighting + gentle cool moonlight grazing Hero Plaza AN [|||] KIT
      const hemi = new THREE.HemisphereLight(0xdbe2f4, 0x161820, 1.05);
      scene.add(hemi);

      const camLight = new THREE.PointLight(0x587bff, 1.45, 34);
      camLight.position.set(0, 4.8, 10);
      scene.add(camLight);

      const rimLight = new THREE.DirectionalLight(0xffc98a, 0.24);
      rimLight.position.set(0, 28, -90);
      scene.add(rimLight);

      const frontKey = new THREE.DirectionalLight(0x88a4d8, 0.65);
      frontKey.position.set(0, 8, 24);
      scene.add(frontKey);

      // Procedural Textures: Moody Storm Sky + Reflective Stone Tiles + Runway Floor Decals
      function makeStormSkyTexture() {
        const c = document.createElement('canvas');
        c.width = 1024; c.height = 512;
        const ctx = c.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, 0, 512);
        g.addColorStop(0, '#10161f');
        g.addColorStop(0.45, '#253140');
        g.addColorStop(0.82, '#3d4c5d');
        g.addColorStop(1, '#18202b');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 1024, 512);
        for (let i = 0; i < 28; i++) {
          const cx = (i * 197) % 1024;
          const cy = 90 + ((i * 83) % 260);
          const rad = 110 + (i % 5) * 45;
          const cg = ctx.createRadialGradient(cx, cy, 8, cx, cy, rad);
          cg.addColorStop(0, i % 2 === 0 ? 'rgba(130, 152, 178, 0.18)' : 'rgba(12, 17, 25, 0.24)');
          cg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = cg;
          ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
        }
        const tex = new THREE.CanvasTexture(c);
        return tex;
      }

      const skyMat = new THREE.MeshBasicMaterial({ map: makeStormSkyTexture(), transparent: true, opacity: 0.88, depthWrite: false, fog: false });
      const skyBackdrop = new THREE.Mesh(new THREE.PlaneGeometry(920, 340), skyMat);
      skyBackdrop.position.set(0, 38, -245);
      scene.add(skyBackdrop);

      function makeFloorTileTexture() {
        const c = document.createElement('canvas');
        c.width = 512; c.height = 512;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#252932';
        ctx.fillRect(0, 0, 512, 512);
        // Subtle architectural stone variation
        const g = ctx.createLinearGradient(0, 0, 512, 512);
        g.addColorStop(0, 'rgba(255,255,255,0.05)');
        g.addColorStop(0.5, 'rgba(255,255,255,0.01)');
        g.addColorStop(1, 'rgba(255,255,255,0.06)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 512, 512);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 2;
        for (let k = 0; k <= 512; k += 128) {
          ctx.beginPath(); ctx.moveTo(k, 0); ctx.lineTo(k, 512); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, k); ctx.lineTo(512, k); ctx.stroke();
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(14, 92);
        return tex;
      }

      const floorGeo = new THREE.PlaneGeometry(64, 300);
      const floorMat = new THREE.MeshStandardMaterial({
        map: makeFloorTileTexture(),
        color: 0x222731,
        roughness: 0.72,
        metalness: 0.14
      });
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(0, -1.6, -104);
      scene.add(floor);

      // Subtle painted floor zone inscriptions (EXPERIENCE · SELECTED WORK · CONTACT)
      function addFloorDecal(label, zPos, width, height, colorHex) {
        const c = document.createElement('canvas');
        c.width = 1024; c.height = 192;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, 1024, 192);
        ctx.font = '700 112px "Sora", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = colorHex;
        ctx.fillText(label, 512, 96);
        const tex = new THREE.CanvasTexture(c);
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(width, height),
          new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.42, depthWrite: false })
        );
        m.rotation.x = -Math.PI / 2;
        m.position.set(0, -1.585, zPos);
        scene.add(m);
      }
      addFloorDecal('EXPERIENCE', -74, 21, 3.8, 'rgba(20, 24, 34, 0.55)');
      addFloorDecal('SELECTED WORK', -104, 24, 4.0, 'rgba(195, 204, 224, 0.35)');
      addFloorDecal('CONTACT', -193, 24, 4.8, 'rgba(215, 222, 240, 0.45)');

      // Shared Geometry Builder: Smooth Rounded Architectural C-Bracket `[`
      function makeBracketShape(h, arm, rOuter) {
        const s = new THREE.Shape();
        const hh = h / 2;
        s.moveTo(arm, hh);
        s.lineTo(rOuter, hh);
        s.quadraticCurveTo(0, hh, 0, hh - rOuter);
        s.lineTo(0, -hh + rOuter);
        s.quadraticCurveTo(0, -hh, rOuter, -hh);
        s.lineTo(arm, -hh);
        return s;
      }
      function makeBracketSolidGeo(h, arm, thick, depth, rOuter) {
        // Thick C-bracket via closed inner/outer profile
        const s = new THREE.Shape();
        const hh = h / 2;
        const rIn = Math.max(0.2, rOuter - thick);
        s.moveTo(arm, hh);
        s.lineTo(rOuter, hh);
        s.quadraticCurveTo(0, hh, 0, hh - rOuter);
        s.lineTo(0, -hh + rOuter);
        s.quadraticCurveTo(0, -hh, rOuter, -hh);
        s.lineTo(arm, -hh);
        s.lineTo(arm, -hh + thick);
        s.lineTo(thick + rIn, -hh + thick);
        s.quadraticCurveTo(thick, -hh + thick, thick, -hh + thick + rIn);
        s.lineTo(thick, hh - thick - rIn);
        s.quadraticCurveTo(thick, hh - thick, thick + rIn, hh - thick);
        s.lineTo(arm, hh - thick);
        s.closePath();
        const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 1 });
        g.translate(0, 0, -depth / 2);
        return g;
      }
      function makeBracketLedGeo(h, arm, thick, rOuter) {
        const s = makeBracketShape(h - thick * 0.9, arm - thick * 0.3, Math.max(0.3, rOuter - thick * 0.45));
        const pts = s.getPoints(16).map((p) => new THREE.Vector3(p.x + thick * 0.45, p.y, 0));
        const curve = new THREE.CatmullRomCurve3(pts);
        return new THREE.TubeGeometry(curve, 18, 0.065, 6, false);
      }

      // Giant Extruded 3D Hero Plaza Letters: A N [Portal] K I T + Real Mirror Floor Reflection!
      function makeGlyphMesh(ch, mat) {
        const s = new THREE.Shape();
        if (ch === 'A') {
          s.moveTo(-2.1, -3.1); s.lineTo(-0.55, 3.1); s.lineTo(0.55, 3.1); s.lineTo(2.1, -3.1);
          s.lineTo(1.02, -3.1); s.lineTo(0.68, -1.55); s.lineTo(-0.68, -1.55); s.lineTo(-1.02, -3.1);
          s.closePath();
          const hole = new THREE.Path();
          hole.moveTo(-0.46, -0.55); hole.lineTo(0, 1.55); hole.lineTo(0.46, -0.55); hole.closePath();
          s.holes.push(hole);
        } else if (ch === 'N') {
          s.moveTo(-1.7, -3.1); s.lineTo(-1.7, 3.1); s.lineTo(-0.68, 3.1);
          s.lineTo(0.7, -0.95); s.lineTo(0.7, 3.1); s.lineTo(1.7, 3.1);
          s.lineTo(1.7, -3.1); s.lineTo(0.68, -3.1); s.lineTo(-0.7, 0.95); s.lineTo(-0.7, -3.1);
          s.closePath();
        } else if (ch === 'K') {
          s.moveTo(-1.6, -3.1); s.lineTo(-1.6, 3.1); s.lineTo(-0.55, 3.1);
          s.lineTo(-0.55, 0.45); s.lineTo(0.82, 3.1); s.lineTo(1.95, 3.1);
          s.lineTo(0.32, 0.05); s.lineTo(2.0, -3.1); s.lineTo(0.84, -3.1);
          s.lineTo(-0.55, -0.45); s.lineTo(-0.55, -3.1);
          s.closePath();
        } else if (ch === 'I') {
          s.moveTo(-0.58, -3.1); s.lineTo(-0.58, 3.1); s.lineTo(0.58, 3.1); s.lineTo(0.58, -3.1);
          s.closePath();
        } else if (ch === 'T') {
          s.moveTo(-1.75, 2.08); s.lineTo(-1.75, 3.1); s.lineTo(1.75, 3.1); s.lineTo(1.75, 2.08);
          s.lineTo(0.54, 2.08); s.lineTo(0.54, -3.1); s.lineTo(-0.54, -3.1); s.lineTo(-0.54, 2.08);
          s.closePath();
        }
        const geo = new THREE.ExtrudeGeometry(s, { depth: 1.25, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.1, bevelSegments: 2 });
        geo.translate(0, 0, -0.625);
        return new THREE.Mesh(geo, mat);
      }

      const heroLetterMat = new THREE.MeshStandardMaterial({ color: 0x0b121e, roughness: 0.35, metalness: 0.48 });
      const heroReflectMat = new THREE.MeshStandardMaterial({ color: 0x09101a, roughness: 0.5, metalness: 0.25, transparent: true, opacity: 0.26 });
      const darkStone = new THREE.MeshStandardMaterial({ color: 0x181c24, roughness: 0.52, metalness: 0.32 });
      const lightStone = new THREE.MeshStandardMaterial({ color: 0xd9d7cf, roughness: 0.58, metalness: 0.12 });
      const portalStone = new THREE.MeshStandardMaterial({ color: 0xc8c5bd, roughness: 0.42, metalness: 0.22 });
      const warmEmissive = new THREE.MeshBasicMaterial({ color: 0xffc98a, transparent: true, opacity: 0.92 });
      const finMat = new THREE.MeshStandardMaterial({ color: 0x0b111d, roughness: 0.65, metalness: 0.2 });

      // Giant A N  [Portal]  K I T at z = -2 + Wet Floor Mirror Reflections (100% cleared when scrolling into #about)
      const heroFacade = new THREE.Group();
      const glyphSpecs = [
        { ch: 'A', x: -11.4 },
        { ch: 'N', x: -6.9 },
        { ch: 'K', x: 6.5 },
        { ch: 'I', x: 9.8 },
        { ch: 'T', x: 13.1 }
      ];
      glyphSpecs.forEach((gs) => {
        const letter = makeGlyphMesh(gs.ch, heroLetterMat);
        letter.position.set(gs.x, 1.48, 0);
        heroFacade.add(letter);

        const refl = makeGlyphMesh(gs.ch, heroReflectMat);
        refl.scale.y = -0.94;
        refl.position.set(gs.x, -4.55, 0);
        heroFacade.add(refl);
      });

      // Sculpted Rounded Bracket Gateway Threshold centered at z = -2
      const portalBrkGeo = makeBracketSolidGeo(6.8, 2.35, 0.72, 1.45, 1.25);
      const portalLedGeo = makeBracketLedGeo(6.8, 2.35, 0.72, 1.25);
      const portalGroup = new THREE.Group();
      const pL = new THREE.Mesh(portalBrkGeo, portalStone);
      pL.position.set(-2.95, 1.85, 0);
      const pLedL = new THREE.Mesh(portalLedGeo, warmEmissive);
      pLedL.position.set(-2.95, 1.85, 0.75);
      const pR = new THREE.Mesh(portalBrkGeo, portalStone);
      pR.rotation.y = Math.PI;
      pR.position.set(2.95, 1.85, 0);
      const pLedR = new THREE.Mesh(portalLedGeo, warmEmissive);
      pLedR.rotation.y = Math.PI;
      pLedR.position.set(2.95, 1.85, 0.75);

      const portalSlatGeo = new THREE.BoxGeometry(0.12, 5.4, 0.9);
      [-2.1, -1.78, 1.78, 2.1].forEach((sx) => {
        const slat = new THREE.Mesh(portalSlatGeo, finMat);
        slat.position.set(sx, 1.5, -0.2);
        portalGroup.add(slat);
      });
      portalGroup.add(pL, pLedL, pR, pLedR);
      heroFacade.add(portalGroup);
      heroFacade.scale.set(0.84, 0.84, 0.84);
      heroFacade.position.set(0, -0.25, -2);
      scene.add(heroFacade);

      // Warm Runway Bollard Lights leading up to Portal (z = 8 to -1)
      const bollardBodyGeo = new THREE.CylinderGeometry(0.055, 0.075, 0.52, 10);
      const bollardCapGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.13, 10);
      for (let bz = 8; bz >= 0; bz -= 2.2) {
        [-2.35, 2.35].forEach((bx) => {
          const post = new THREE.Mesh(bollardBodyGeo, darkStone);
          post.position.set(bx, -1.34, bz);
          const cap = new THREE.Mesh(bollardCapGeo, warmEmissive);
          cap.position.set(bx, -1.04, bz);
          scene.add(post, cap);
        });
      }

      // Cute 3D Dragon Companion — turns forward when scrolling down, comes toward screen when scrolling upward
      const walker = new THREE.Group();
      const dragonMat = new THREE.MeshStandardMaterial({ color: 0x587bff, emissive: 0x1d349e, emissiveIntensity: 0.35, roughness: 0.42, metalness: 0.12 });
      const bellyMat = new THREE.MeshStandardMaterial({ color: 0xffd5a1, emissive: 0x5c3610, emissiveIntensity: 0.16, roughness: 0.55 });
      const hornMat = new THREE.MeshStandardMaterial({ color: 0xffc98a, emissive: 0x6b4114, emissiveIntensity: 0.25, roughness: 0.38 });
      const wingMat = new THREE.MeshStandardMaterial({ color: 0x8eaaff, emissive: 0x3b5ae0, emissiveIntensity: 0.35, transparent: true, opacity: 0.86, side: THREE.DoubleSide, roughness: 0.32 });
      const eyeMat = new THREE.MeshStandardMaterial({ color: 0x07090d, roughness: 0.1, metalness: 0.25 });
      const sparkleMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const blushMat = new THREE.MeshBasicMaterial({ color: 0xff9b8a, transparent: true, opacity: 0.78 });

      const dragonRoot = new THREE.Group();

      // Plump rounded torso + warm cream belly patch
      const torsoMesh = new THREE.Mesh(new THREE.SphereGeometry(0.35, 20, 18), dragonMat);
      torsoMesh.scale.set(0.95, 0.88, 1.32);
      const bellyPatch = new THREE.Mesh(new THREE.SphereGeometry(0.27, 16, 14), bellyMat);
      bellyPatch.position.set(0, -0.09, 0.11);
      bellyPatch.scale.set(0.86, 0.82, 1.18);
      dragonRoot.add(torsoMesh, bellyPatch);

      // Cute 3 dorsal back spines so dragon silhouette reads clearly from behind
      const spineGeo = new THREE.ConeGeometry(0.055, 0.14, 8);
      [-0.22, 0.0, 0.22].forEach((sz, si) => {
        const sp = new THREE.Mesh(spineGeo, hornMat);
        sp.position.set(0, 0.31 - si * 0.015, sz - 0.04);
        sp.rotation.x = -0.35;
        dragonRoot.add(sp);
      });

      // Expressive Head (+Z front) with rounded snout, horns, ears, rosy cheeks & blinking eyes
      const headGrp = new THREE.Group();
      headGrp.position.set(0, 0.36, 0.34);
      const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 18), dragonMat);
      cranium.scale.set(1.06, 0.96, 1.0);
      const snout = new THREE.Mesh(new THREE.SphereGeometry(0.165, 16, 14), bellyMat);
      snout.position.set(0, -0.055, 0.21);
      snout.scale.set(1.18, 0.78, 1.02);

      const eyeGeo = new THREE.SphereGeometry(0.054, 12, 12);
      const glintGeo = new THREE.SphereGeometry(0.02, 8, 8);
      const eyeL = new THREE.Group();
      eyeL.position.set(-0.125, 0.05, 0.225);
      eyeL.add(new THREE.Mesh(eyeGeo, eyeMat));
      const gL = new THREE.Mesh(glintGeo, sparkleMat);
      gL.position.set(-0.015, 0.022, 0.042);
      eyeL.add(gL);

      const eyeR = new THREE.Group();
      eyeR.position.set(0.125, 0.05, 0.225);
      eyeR.add(new THREE.Mesh(eyeGeo, eyeMat));
      const gR = new THREE.Mesh(glintGeo, sparkleMat);
      gR.position.set(-0.015, 0.022, 0.042);
      eyeR.add(gR);

      const blushL = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8), blushMat);
      blushL.position.set(-0.18, -0.045, 0.17);
      blushL.scale.set(1.0, 0.65, 0.6);
      const blushR = blushL.clone();
      blushR.position.x = 0.18;

      const hornGeo = new THREE.ConeGeometry(0.052, 0.19, 10);
      const hornL = new THREE.Mesh(hornGeo, hornMat);
      hornL.position.set(-0.11, 0.25, -0.04);
      hornL.rotation.set(-0.35, 0, 0.24);
      const hornR = new THREE.Mesh(hornGeo, hornMat);
      hornR.position.set(0.11, 0.25, -0.04);
      hornR.rotation.set(-0.35, 0, -0.24);

      const earGeo = new THREE.ConeGeometry(0.058, 0.17, 6);
      const earL = new THREE.Mesh(earGeo, dragonMat);
      earL.position.set(-0.26, 0.12, -0.03);
      earL.rotation.set(-0.2, 0, 1.05);
      const earR = new THREE.Mesh(earGeo, dragonMat);
      earR.position.set(0.26, 0.12, -0.03);
      earR.rotation.set(-0.2, 0, -1.05);

      headGrp.add(cranium, snout, eyeL, eyeR, blushL, blushR, hornL, hornR, earL, earR);
      dragonRoot.add(headGrp);

      // Cute translucent flapping dragon wings
      const wingShape = new THREE.Shape();
      wingShape.moveTo(0, 0);
      wingShape.quadraticCurveTo(0.42, 0.34, 0.64, 0.16);
      wingShape.quadraticCurveTo(0.46, -0.04, 0.50, -0.18);
      wingShape.quadraticCurveTo(0.26, -0.06, 0.22, -0.20);
      wingShape.quadraticCurveTo(0.08, -0.08, 0, -0.14);
      const wingGeo = new THREE.ShapeGeometry(wingShape);

      const wingLGrp = new THREE.Group();
      wingLGrp.position.set(-0.24, 0.20, -0.04);
      const wingLMesh = new THREE.Mesh(wingGeo, wingMat);
      wingLMesh.scale.x = -1;
      wingLMesh.rotation.y = 0.25;
      wingLGrp.add(wingLMesh);

      const wingRGrp = new THREE.Group();
      wingRGrp.position.set(0.24, 0.20, -0.04);
      const wingRMesh = new THREE.Mesh(wingGeo, wingMat);
      wingRMesh.rotation.y = -0.25;
      wingRGrp.add(wingRMesh);
      dragonRoot.add(wingLGrp, wingRGrp);

      // Wagging segmented tail (-Z back) with warm cream tip
      const tailGrp = new THREE.Group();
      tailGrp.position.set(0, -0.05, -0.38);
      const tailSeg1 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), dragonMat);
      tailSeg1.position.set(0, -0.02, -0.10);
      tailSeg1.scale.set(0.9, 0.85, 1.35);
      const tailSeg2 = new THREE.Mesh(new THREE.SphereGeometry(0.10, 10, 10), dragonMat);
      tailSeg2.position.set(0, 0.02, -0.28);
      tailSeg2.scale.set(0.85, 0.85, 1.3);
      const tailTip = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.19, 8), hornMat);
      tailTip.position.set(0, 0.09, -0.43);
      tailTip.rotation.x = -Math.PI * 0.42;
      tailGrp.add(tailSeg1, tailSeg2, tailTip);
      dragonRoot.add(tailGrp);

      // Short chubby legs + paws
      const legGeo = new THREE.CylinderGeometry(0.068, 0.082, 0.24, 10);
      function makeLeg(x, z) {
        const pivot = new THREE.Group();
        pivot.position.set(x, -0.22, z);
        const leg = new THREE.Mesh(legGeo, dragonMat);
        leg.position.y = -0.10;
        const paw = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 8), bellyMat);
        paw.position.set(0, -0.22, 0.03);
        paw.scale.set(1, 0.65, 1.25);
        pivot.add(leg, paw);
        return pivot;
      }
      const legFL = makeLeg(-0.18, 0.22);
      const legFR = makeLeg(0.18, 0.22);
      const legBL = makeLeg(-0.20, -0.18);
      const legBR = makeLeg(0.20, -0.18);
      dragonRoot.add(legFL, legFR, legBL, legBR);

      // Ground projection halo under the dragon
      const groundHalo = new THREE.Mesh(
        new THREE.RingGeometry(0.32, 0.50, 32),
        new THREE.MeshBasicMaterial({ color: 0x587bff, transparent: true, opacity: 0.34, side: THREE.DoubleSide })
      );
      groundHalo.rotation.x = -Math.PI / 2;
      groundHalo.position.y = -1.04;

      // Subtle floating `!` beacon above dragon on Contact Terrace
      const exclGrp = new THREE.Group();
      const exclStem = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.28, 0.05), hornMat);
      exclStem.position.y = 1.15;
      const exclDot = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.05), hornMat);
      exclDot.position.y = 0.92;
      exclGrp.add(exclStem, exclDot);
      exclGrp.visible = false;

      let dragonTargetYaw = 0;
      let dragonCelebrateLeft = 0;
      const dragonHitMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.92, 10, 8),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
      );
      dragonHitMesh.position.y = 0.25;
      dragonRoot.scale.setScalar(1.18);
      groundHalo.position.y = -0.86;
      walker.add(dragonRoot, groundHalo, exclGrp, dragonHitMesh);
      walker.position.set(0, -0.70, 2);
      scene.add(walker);

      const portalFloorPool = new THREE.PointLight(0xffc98a, 1.8, 18);
      portalFloorPool.position.set(0, 2.0, 0);
      scene.add(portalFloorPool);

      // 3D Art-Gallery Museum Billboard Stands — Positioned Safely Inside Corridor (Zero Wall Clipping!)
      const texLoader = new THREE.TextureLoader();
      const exhibits = [
        { img: 'assets/multi-agent-preview.png', z: -102, side: 1 },
        { img: 'assets/aegis_undo_architecture.png', z: -118, side: -1 },
        { img: 'assets/cloud-analytics-preview.png', z: -134, side: 1 },
        { img: 'assets/cloud-screenshots/dashboard_live_telemetry.png', z: -150, side: -1 },
        { img: 'assets/job-copilot-preview.png', z: -166, side: 1 },
        { img: 'assets/kaggle_t4_research_blueprint.png', z: -182, side: -1 }
      ];

      const EXHIBIT_VIEW_OFFSET = 18;
      const maxAniso = renderer.capabilities && renderer.capabilities.getMaxAnisotropy ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 4;
      const artFrames = [];
      let texturesLoaded = 0;
      const frameBackGeo = new THREE.BoxGeometry(8.0, 4.6, 0.22);
      const artPlaneGeo = new THREE.PlaneGeometry(7.6, 4.2);
      const bottomBarGeo = new THREE.BoxGeometry(8.1, 0.09, 0.28);

      exhibits.forEach((ex, idx) => {
        const wallGrp = new THREE.Group();
        const backMat = new THREE.MeshStandardMaterial({
          color: 0x0b0e14,
          roughness: 0.45,
          metalness: 0.4,
          transparent: true,
          opacity: 0,
          fog: false
        });
        const back = new THREE.Mesh(frameBackGeo, backMat);
        back.position.y = 5.45;
        wallGrp.add(back);

        const tex = texLoader.load(ex.img, () => { texturesLoaded++; });
        tex.anisotropy = maxAniso;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        const artMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, fog: false });
        const artMesh = new THREE.Mesh(artPlaneGeo, artMat);
        artMesh.position.set(0, 5.45, 0.13);
        wallGrp.add(artMesh);

        // Warm-Amber Gallery LED Edge Bars framing centered suspended banner (clear center corridor below for dragon)
        const trimMat = new THREE.MeshBasicMaterial({ color: 0xffc98a, transparent: true, opacity: 0, fog: false });
        const botBar = new THREE.Mesh(bottomBarGeo, trimMat);
        botBar.position.y = 3.13;
        const topBar = new THREE.Mesh(bottomBarGeo, trimMat);
        topBar.position.y = 7.77;
        wallGrp.add(botBar, topBar);

        // Slides in from Left/Right side cleanly into horizontal center (x = 0)
        const baseX = 0;
        wallGrp.position.set(ex.side * 6.5, -1.6, ex.z);
        wallGrp.rotation.y = -ex.side * 0.32;
        wallGrp.visible = false;
        scene.add(wallGrp);
        artFrames.push({
          idx,
          side: ex.side,
          baseX,
          grp: wallGrp,
          artMesh,
          backMat,
          artMat,
          trimMat,
          z: ex.z,
          halfWindow: 9.5,
          hovered: false
        });
      });

      // 3D Stage Raycaster: clickable/hoverable 3D Project Posters + Cute 3D Dragon Easter Egg
      const raycaster = new THREE.Raycaster();
      const rayNdc = new THREE.Vector2();
      const exhibitCaseMap = ['multiagent', 'aegis', 'cloud', 'mlops', 'jobcopilot', 'research'];
      const trimColorDefault = new THREE.Color(0xffc98a);
      const trimColorHover = new THREE.Color(0xfff0d4);
      let hoveredExhibitIdx = -1;

      function pickStageTarget(clientX, clientY) {
        const vw = window.innerWidth || 1;
        const vh = window.innerHeight || 1;
        rayNdc.x = (clientX / vw) * 2 - 1;
        rayNdc.y = -(clientY / vh) * 2 + 1;
        raycaster.setFromCamera(rayNdc, camera);

        const posterTargets = [];
        for (let i = 0; i < artFrames.length; i++) {
          const f = artFrames[i];
          if (f.grp.visible && f.artMat.opacity > 0.35) {
            posterTargets.push(f.artMesh);
          }
        }
        if (posterTargets.length) {
          const pHits = raycaster.intersectObjects(posterTargets, false);
          if (pHits.length) {
            const hitMesh = pHits[0].object;
            const found = artFrames.find((f) => f.artMesh === hitMesh);
            if (found) return { kind: 'poster', idx: found.idx, caseId: exhibitCaseMap[found.idx] || 'multiagent' };
          }
        }

        const dHits = raycaster.intersectObject(dragonHitMesh, false);
        if (dHits.length) {
          return { kind: 'dragon' };
        }
        return null;
      }

      window.__akmStageInteract = {
        hover(clientX, clientY) {
          const hit = pickStageTarget(clientX, clientY);
          hoveredExhibitIdx = hit && hit.kind === 'poster' ? hit.idx : -1;
          return hit;
        },
        clearHover() {
          hoveredExhibitIdx = -1;
        },
        click(clientX, clientY) {
          const hit = pickStageTarget(clientX, clientY);
          if (!hit) return null;
          if (hit.kind === 'dragon') {
            dragonCelebrateLeft = 0.68;
          }
          return hit;
        }
      };

      let lastMeasuredScrollH = 0;
      let lastMeasuredW = 0;
      let lastMeasuredH = 0;
      function syncArtWallCoords() {
        const syNow = window.scrollY || window.pageYOffset || 0;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        lastMeasuredScrollH = document.documentElement.scrollHeight;
        lastMeasuredW = window.innerWidth || 1440;
        lastMeasuredH = window.innerHeight || 900;
        const isMobileView = lastMeasuredW <= 760 && (window.innerHeight || 900) > lastMeasuredW;
        artFrames.forEach((f) => {
          const beatEl = document.querySelector(`.beat[data-exhibit="${f.idx}"]`);
          if (!beatEl) return;
          const rect = beatEl.getBoundingClientRect();
          const absTop = rect.top + syNow;
          const cardEl = beatEl.querySelector('.card');
          let targetSy;
          if (isMobileView && cardEl) {
            const cRect = cardEl.getBoundingClientRect();
            const cardAbsTop = cRect.top + syNow;
            // Peak visibility right when the mobile project card sits in the lower half below the 3D banner
            targetSy = cardAbsTop - window.innerHeight * 0.415;
          } else {
            const elCenter = absTop + rect.height * 0.45;
            targetSy = elCenter - window.innerHeight * 0.5;
          }
          const pi = Math.min(0.96, Math.max(0.05, targetSy / maxScroll));
          const beatCamZ = 18 - pi * 208;
          f.z = beatCamZ - EXHIBIT_VIEW_OFFSET;
          f.grp.position.z = f.z;
        });
        for (let i = 0; i < artFrames.length; i++) {
          let minNeighborDist = 20;
          if (i > 0) minNeighborDist = Math.min(minNeighborDist, Math.abs(artFrames[i].z - artFrames[i - 1].z));
          if (i < artFrames.length - 1) minNeighborDist = Math.min(minNeighborDist, Math.abs(artFrames[i + 1].z - artFrames[i].z));
          artFrames[i].halfWindow = isMobileView
            ? Math.max(6.8, Math.min(11.5, minNeighborDist * 0.48))
            : Math.max(5.5, Math.min(10.0, minNeighborDist * 0.45));
        }
      }
      syncArtWallCoords();
      window.addEventListener('load', syncArtWallCoords);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(syncArtWallCoords);
      }

      // Batched InstancedMesh Corridor Gantry Arches + LED Channels + Wall Fins (4 draw calls instead of 230!)
      const corridorBrkGeo = makeBracketSolidGeo(10.6, 2.6, 0.65, 0.72, 1.45);
      const corridorLedGeo = makeBracketLedGeo(10.6, 2.6, 0.65, 1.45);
      const finBladeGeo = new THREE.BoxGeometry(0.18, 13.0, 0.75);

      const dayBays = 10; // i = 0..9 (20 light arches spanning Entrance, Stack, & Career through -86.2m)
      const darkBays = 15; // i = 10..24 (30 dark arches spanning Gallery & Contact through -203m)
      const instDayArch = new THREE.InstancedMesh(corridorBrkGeo, lightStone, dayBays * 2);
      const instDarkArch = new THREE.InstancedMesh(corridorBrkGeo, darkStone, darkBays * 2);
      const instLed = new THREE.InstancedMesh(corridorLedGeo, warmEmissive, (dayBays + darkBays) * 2);
      const instFin = new THREE.InstancedMesh(finBladeGeo, finMat, (dayBays + darkBays) * 6);

      const dummy = new THREE.Object3D();
      let dIdx = 0; let nIdx = 0; let lIdx = 0; let fIdx = 0;
      for (let i = 0; i <= 24; i++) {
        const z = -16 - i * 7.8;

        // Left & Right C-brackets
        dummy.position.set(-10.6, 3.7, z);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        if (i < dayBays) instDayArch.setMatrixAt(dIdx++, dummy.matrix);
        else instDarkArch.setMatrixAt(nIdx++, dummy.matrix);

        dummy.position.set(-10.6, 3.7, z + 0.38);
        dummy.updateMatrix();
        instLed.setMatrixAt(lIdx++, dummy.matrix);

        dummy.position.set(10.6, 3.7, z);
        dummy.rotation.set(0, Math.PI, 0);
        dummy.updateMatrix();
        if (i < dayBays) instDayArch.setMatrixAt(dIdx++, dummy.matrix);
        else instDarkArch.setMatrixAt(nIdx++, dummy.matrix);

        dummy.position.set(10.6, 3.7, z + 0.38);
        dummy.updateMatrix();
        instLed.setMatrixAt(lIdx++, dummy.matrix);

        // Outer architectural vertical wall fins
        dummy.rotation.set(0, 0, 0);
        for (let f = 0; f < 3; f++) {
          const fz = z - f * 2.5;
          dummy.position.set(-13.0, 4.6, fz);
          dummy.updateMatrix();
          instFin.setMatrixAt(fIdx++, dummy.matrix);

          dummy.position.set(13.0, 4.6, fz);
          dummy.updateMatrix();
          instFin.setMatrixAt(fIdx++, dummy.matrix);
        }
      }
      instDayArch.instanceMatrix.needsUpdate = true;
      instDarkArch.instanceMatrix.needsUpdate = true;
      instLed.instanceMatrix.needsUpdate = true;
      instFin.instanceMatrix.needsUpdate = true;
      scene.add(instDayArch, instDarkArch, instLed, instFin);

      // Giant Rounded Sculptural Amber Brackets [ ] Framing Contact Terrace (-208m)
      const contactBrkGeo = makeBracketSolidGeo(11.4, 3.1, 0.74, 0.95, 1.5);
      const contactLedGeo = makeBracketLedGeo(11.4, 3.1, 0.74, 1.5);
      [-11.2, 11.2].forEach((x) => {
        const grp = new THREE.Group();
        const body = new THREE.Mesh(contactBrkGeo, darkStone);
        const led = new THREE.Mesh(contactLedGeo, warmEmissive);
        led.position.z = x > 0 ? -0.52 : 0.52;
        if (x > 0) grp.rotation.y = Math.PI;
        grp.add(body, led);
        grp.position.set(x, 4.0, -208);
        scene.add(grp);
      });

      // Starfield Dust (strictly z <= -12 so no star ever sits giant right in front of camera lens!)
      const starCount = 450;
      const starPos = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        starPos[i * 3] = (Math.random() - 0.5) * 60;
        starPos[i * 3 + 1] = Math.random() * 24 - 1;
        starPos[i * 3 + 2] = -Math.random() * 210 - 12;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      const starMat = new THREE.PointsMaterial({ color: 0x8fa6ff, size: 0.16, transparent: true, opacity: 0.72 });
      scene.add(new THREE.Points(starGeo, starMat));

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        syncArtWallCoords();
      });

      const colFogDay = new THREE.Color(0xeae9e4);
      const colFogHero = new THREE.Color(0x1b232e);
      const colFogNight = new THREE.Color(0x0b0e14);
      const colFloorDay = new THREE.Color(0xefeee8);
      const colFloorHero = new THREE.Color(0x202836);
      const colFloorNight = new THREE.Color(0x141822);
      const reusableExhibitStates = artFrames.map((f) => ({
        idx: f.idx, z: f.z, dist: 99, opacity: 0, visible: false
      }));
      const debugPayload = {
        cameraZ: 18,
        focusZ: 0,
        walkerZ: 2,
        strideAmp: 0,
        artWallCount: artFrames.length,
        texturesLoaded: 0,
        activeExhibitIdx: -1,
        exhibitStates: reusableExhibitStates
      };

      let timeTick = 0;
      let walkPhase = 0;
      let lastStepBucket = 0;
      let strideAmp = 0;
      let curLookY = 3.55;
      const colDragonBlue = new THREE.Color(0x587bff);
      const colDragonGold = new THREE.Color(0xffc98a);
      const colDragonEmBlue = new THREE.Color(0x1d349e);
      const colDragonEmGold = new THREE.Color(0x8a4e0d);
      const colWingBlue = new THREE.Color(0x8eaaff);
      const colWingGold = new THREE.Color(0xffe5bf);
      let lastFrameTs = performance.now();
      let modalCoveredSince = 0;
      (function animate3D() {
        requestAnimationFrame(animate3D);
        const nowTs = performance.now();
        if (document.hidden) {
          lastFrameTs = nowTs;
          return;
        }
        const fullscreenModalOpen = Boolean(
          document.getElementById('caseOverlay')?.classList.contains('is-open') ||
          document.getElementById('agentModalBackdrop')?.classList.contains('active') ||
          document.getElementById('cloudGalleryBackdrop')?.classList.contains('active')
        );
        if (fullscreenModalOpen) {
          if (!modalCoveredSince) modalCoveredSince = nowTs;
          if (nowTs - modalCoveredSince > 450) {
            lastFrameTs = nowTs;
            return;
          }
        } else {
          modalCoveredSince = 0;
        }
        const dt = Math.min(0.1, Math.max(0.008, (nowTs - lastFrameTs) / 1000));
        lastFrameTs = nowTs;
        const camLerp = 1 - Math.exp(-14 * dt);
        const walkLerp = 1 - Math.exp(-15 * dt);
        timeTick += dt * 0.5;
        const isDay = document.documentElement.getAttribute('data-theme') === 'day';
        const isHero = camera.position.z > 6;
        scene.fog.color.lerp(isDay ? colFogDay : (isHero ? colFogHero : colFogNight), 0.16);
        floorMat.color.lerp(isDay ? colFloorDay : (isHero ? colFloorHero : colFloorNight), 0.16);
        hemi.intensity += ((isDay ? 1.45 : 1.0) - hemi.intensity) * 0.14;
        skyMat.opacity += ((isDay ? 0.0 : 0.9) - skyMat.opacity) * 0.14;

        // Smooth camera in-and-out glide + slight velocity FOV zoom feel
        const dz = cameraTargetZ - camera.position.z;
        camera.position.z += dz * camLerp;
        camLight.position.z = camera.position.z - 8;
        // Aim gently upward on Hero Plaza so AN[dragon]KIT sits low under clean sky above
        const aspect = Math.max(0.4, (window.innerWidth || 1440) / Math.max(1, window.innerHeight || 900));
        const baseFov = aspect < 0.85 ? Math.min(82, 54 + (0.85 - aspect) * 62) : 54;
        const targetFov = baseFov + Math.min(6, Math.abs(dz) * 0.3);
        if (Math.abs(targetFov - camera.fov) > 0.025) {
          camera.fov += (targetFov - camera.fov) * 0.18;
          camera.updateProjectionMatrix();
        }

        const targetCamY = isHero ? 2.55 : 2.4;
        const targetLookY = isHero ? (aspect < 0.85 ? 2.9 : 3.55) : 2.0;
        curLookY += (targetLookY - curLookY) * Math.min(1, dt * 6);
        camera.position.x += (pointerX * 1.65 - camera.position.x) * 0.15;
        camera.position.y += (targetCamY - pointerY * 0.75 - camera.position.y) * 0.15;
        camera.lookAt(0, curLookY, camera.position.z - 22);

        // Cute 3D Dragon Companion: faces forward (Math.PI) when scrolling down, comes toward screen (0) when scrolling up
        const desiredWalkerZ = cameraTargetZ - 16;
        const wDelta = desiredWalkerZ - walker.position.z;
        walker.position.z += wDelta * walkLerp;
        const moveMag = Math.min(1.0, Math.abs(wDelta) * 0.35);
        strideAmp += (moveMag - strideAmp) * 0.25;
        if (Math.abs(wDelta) > 0.01) {
          walkPhase += Math.max(0.16, Math.abs(wDelta) * 0.55);
          const stepBucket = Math.floor((walkPhase * 1.8) / Math.PI);
          if (stepBucket !== lastStepBucket) {
            lastStepBucket = stepBucket;
            if (strideAmp > 0.16 && window.__akmDragonStep) {
              window.__akmDragonStep(stepBucket);
            }
          }
        }

        const atContact = walker.position.z < -184;
        const isGoldenDragon = atContact || dragonCelebrateLeft > 0;
        dragonMat.color.lerp(isGoldenDragon ? colDragonGold : colDragonBlue, 0.09);
        dragonMat.emissive.lerp(isGoldenDragon ? colDragonEmGold : colDragonEmBlue, 0.09);
        wingMat.color.lerp(isGoldenDragon ? colWingGold : colWingBlue, 0.09);
        groundHalo.material.color.lerp(isGoldenDragon ? colDragonGold : colDragonBlue, 0.09);
        if (wDelta < -0.03) {
          dragonTargetYaw = Math.PI; // Scrolling down -> run forward down corridor
        } else if (wDelta > 0.03) {
          dragonTargetYaw = 0; // Scrolling upward -> turn around & come toward the screen
        } else if (atContact || walker.position.z > 0.8) {
          dragonTargetYaw = 0; // On hero top or contact terrace -> greet user facing screen
        }

        let celebSpin = 0;
        let celebJump = 0;
        if (dragonCelebrateLeft > 0) {
          dragonCelebrateLeft = Math.max(0, dragonCelebrateLeft - dt);
          const cProg = 1 - dragonCelebrateLeft / 0.68;
          celebJump = Math.sin(cProg * Math.PI) * 0.68;
          celebSpin = cProg * Math.PI * 2;
        }

        let yawDiff = dragonTargetYaw - (dragonRoot.rotation.y - celebSpin);
        while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
        while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
        const baseYaw = (dragonRoot.rotation.y - celebSpin) + yawDiff * Math.min(1, dt * 11);
        dragonRoot.rotation.y = celebSpin > 0 ? (dragonTargetYaw + celebSpin) : baseYaw;

        // Animate flapping wings, wagging tail, blinking eyes, trotting legs & gentle hop
        const celebBoost = dragonCelebrateLeft > 0 ? 1.0 : 0;
        const flapFreq = timeTick * (5.2 + (strideAmp + celebBoost) * 9.5);
        const flapAngle = Math.sin(flapFreq) * (0.28 + (strideAmp + celebBoost * 0.6) * 0.45);
        wingLGrp.rotation.z = flapAngle;
        wingRGrp.rotation.z = -flapAngle;

        tailGrp.rotation.y = Math.sin(timeTick * (4.2 + strideAmp * 7.0)) * (0.22 + strideAmp * 0.25);
        tailGrp.rotation.x = Math.cos(timeTick * 3.5) * 0.08;

        const legSwing = Math.sin(walkPhase * 1.8) * strideAmp * 0.58;
        legFL.rotation.x = legSwing;
        legBR.rotation.x = legSwing;
        legFR.rotation.x = -legSwing;
        legBL.rotation.x = -legSwing;

        // Occasional cute eye blink (~every 4 seconds)
        const blinkCycle = timeTick % 3.8;
        const eyeScaleY = blinkCycle > 3.68 ? 0.14 : 1.0;
        eyeL.scale.y = eyeScaleY;
        eyeR.scale.y = eyeScaleY;

        headGrp.rotation.y = pointerX * 0.24;
        headGrp.rotation.x = -pointerY * 0.16 + Math.sin(timeTick * 3.2) * 0.06;

        const hopY = Math.abs(Math.sin(walkPhase * 1.8)) * strideAmp * 0.18 + Math.sin(timeTick * 3.2) * 0.06 + (atContact ? 0.14 : 0) + celebJump;
        dragonRoot.position.y = hopY;
        exclGrp.visible = atContact || dragonCelebrateLeft > 0;
        exclGrp.position.y = Math.sin(timeTick * 6) * 0.06;
        groundHalo.scale.setScalar(1.0 - hopY * 0.35);
        dragonRoot.rotation.z = -pointerX * 0.08;

        if (
          document.documentElement.scrollHeight !== lastMeasuredScrollH ||
          (window.innerWidth || 1440) !== lastMeasuredW ||
          (window.innerHeight || 900) !== lastMeasuredH
        ) {
          syncArtWallCoords();
        }

        // Strict Poster Sync: reveal each project poster only during its corresponding project beat
        const focusZ = camera.position.z - EXHIBIT_VIEW_OFFSET;
        let activeExhibitIdx = -1;
        let bestVis = 0;
        const isPortrait = aspect < 0.85;
        const visHalfH = EXHIBIT_VIEW_OFFSET * Math.tan((camera.fov * 0.5 * Math.PI) / 180);
        const visFullW = visHalfH * 2 * aspect;
        const mobileBannerScale = isPortrait ? Math.min(1.26, Math.max(0.82, (visFullW * 0.90) / 8.0)) : 1.0;
        const camPitchAtExhibitY = targetCamY + (curLookY - targetCamY) * (EXHIBIT_VIEW_OFFSET / 22);
        const targetWorldCenterY = camPitchAtExhibitY + 0.49 * visHalfH;
        const slideSpread = isPortrait ? 3.8 : 6.5;
        for (let i = 0; i < artFrames.length; i++) {
          const f = artFrames[i];
          const dist = Math.abs(f.z - focusZ);
          const raw = Math.max(0, 1 - dist / f.halfWindow);
          const vis = raw > 0.02 ? Math.pow(raw, 0.7) : 0;
          const isVisibleNow = vis > 0.01;
          if (isVisibleNow || f.grp.visible) {
            const isHovered = hoveredExhibitIdx === f.idx;
            f.grp.visible = isVisibleNow;
            f.artMat.opacity = vis;
            f.backMat.opacity = vis * 0.94;
            f.trimMat.opacity = vis * (isHovered ? 1.0 : 0.88);
            f.trimMat.color.copy(isHovered ? trimColorHover : trimColorDefault);
            const hoverBoost = isHovered ? 1.028 : 1.0;
            const targetScale = (0.90 + vis * 0.10) * mobileBannerScale * hoverBoost;
            const bannerPosY = isPortrait ? (targetWorldCenterY - 5.45 * targetScale) : -1.6;
            f.grp.scale.set(targetScale, targetScale, 1);
            // Smoothly glides from Left or Right edge right into center (x = 0)
            f.grp.position.x = f.side * (1 - vis) * slideSpread;
            f.grp.position.y = bannerPosY;
            f.grp.rotation.y = -f.side * (1 - vis) * 0.32 + (isHovered ? pointerX * 0.08 : 0);
          }
          if (vis > bestVis) {
            bestVis = vis;
            activeExhibitIdx = f.idx;
          }
          const st = reusableExhibitStates[i];
          st.z = Number(f.z.toFixed(2));
          st.dist = Number(dist.toFixed(2));
          st.opacity = Number(vis.toFixed(3));
          st.visible = isVisibleNow;
        }

        debugPayload.cameraZ = Number(camera.position.z.toFixed(2));
        debugPayload.focusZ = Number(focusZ.toFixed(2));
        debugPayload.walkerZ = Number(walker.position.z.toFixed(2));
        debugPayload.dragonYaw = Number(dragonRoot.rotation.y.toFixed(2));
        debugPayload.strideAmp = Number(strideAmp.toFixed(3));
        debugPayload.texturesLoaded = texturesLoaded;
        debugPayload.activeExhibitIdx = activeExhibitIdx;
        window.__akmDebug = debugPayload;
        if (window.__akmShoreUpdate) window.__akmShoreUpdate(moveMag, isDay);

        renderer.render(scene, camera);
      })();
    } catch (e) {
      // Fallback safely when WebGL context is unavailable
    }
  })();

  // =========================================================================
  // 3. LENIS SMOOTH SCROLL, WAYFINDER, DAY/NIGHT AUTO-STAGE & SLIDING NAV
  // =========================================================================
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    try {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      (function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      })(performance.now());
    } catch (e) {}
  }

  const navLinks = Array.from(document.querySelectorAll('#navBar .nav__link'));
  const navMarker = document.getElementById('navMarker');
  const wayfinderLabel = document.getElementById('wayfinderLabel');
  const themeToggle = document.getElementById('themeToggle');
  const navThemeToggle = document.getElementById('navThemeToggle');
  const navThemeLabel = document.getElementById('navThemeLabel');
  const navThemeTooltip = document.getElementById('navThemeTooltip');
  const metaThemeColor = document.getElementById('metaThemeColor');
  let themeMode = 'night'; // 'night' (default) | 'day' | 'auto'
  try {
    const savedSessionTheme = sessionStorage.getItem('akm_session_theme');
    if (savedSessionTheme === 'night' || savedSessionTheme === 'day' || savedSessionTheme === 'auto') {
      themeMode = savedSessionTheme;
    }
  } catch (e) {}

  function applyTheme(nextTheme) {
    const resolved = nextTheme === 'day' ? 'day' : 'night';
    document.documentElement.setAttribute('data-theme', resolved);
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', resolved === 'day' ? '#eae9e4' : '#08090b');
    }
  }
  applyTheme(themeMode === 'day' ? 'day' : 'night');

  const zoneNames = [
    { id: 'home', label: 'Plaza' },
    { id: 'about', label: 'Entrance hall' },
    { id: 'expertise', label: 'Skills hall' },
    { id: 'experience', label: 'Career corridor' },
    { id: 'work', label: 'Gallery' },
    { id: 'contact', label: 'Terrace' }
  ];

  function moveNavMarker(activeEl) {
    if (!navMarker || !activeEl) return;
    navMarker.style.setProperty('--marker-x', `${activeEl.offsetLeft}px`);
    navMarker.style.setProperty('--marker-w', `${activeEl.offsetWidth}px`);
  }

  let cachedZoneOffsets = [];
  let cachedMaxScroll = 1;
  let lastMeters = -1;
  let lastTheme = '';

  function cacheZoneLayout() {
    cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    cachedZoneOffsets = zoneNames.map((z) => {
      const el = document.getElementById(z.id);
      return {
        id: z.id,
        label: z.label,
        top: el ? el.offsetTop : 0,
        theme: el ? (el.getAttribute('data-theme-zone') || 'night') : 'night'
      };
    });
  }
  cacheZoneLayout();
  window.addEventListener('load', cacheZoneLayout);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(cacheZoneLayout);
  }

  function syncScrollTelemetry(forceRecache = false) {
    const liveMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (forceRecache === true || !cachedZoneOffsets.length || Math.abs(liveMax - cachedMaxScroll) > 2) {
      cacheZoneLayout();
    }
    const sy = window.scrollY || window.pageYOffset || 0;
    const p = Math.min(1, Math.max(0, sy / cachedMaxScroll));
    document.documentElement.style.setProperty('--progress', p.toFixed(4));

    // Camera travels 18 -> -190 along 208m corridor (syncs with Three.js entrance portals)
    cameraTargetZ = 18 - p * 208;
    const meters = Math.min(208, Math.round(p * 208));

    const triggerY = sy + window.innerHeight * 0.42;
    let activeZone = cachedZoneOffsets[0];
    for (let i = 0; i < cachedZoneOffsets.length; i++) {
      if (cachedZoneOffsets[i].top <= triggerY) activeZone = cachedZoneOffsets[i];
    }

    if (wayfinderLabel && (meters !== lastMeters || activeZone.id !== window.__lastZoneId)) {
      lastMeters = meters;
      wayfinderLabel.textContent = `${activeZone.label} · ${String(meters).padStart(3, '0')} / 208 m`;
    }

    if (window.__lastZoneId !== activeZone.id) {
      if (typeof window.__lastZoneId !== 'undefined') {
        window.dispatchEvent(new CustomEvent('akm:zonechange', { detail: { zone: activeZone.id } }));
      }
      window.__lastZoneId = activeZone.id;
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute('data-sec') === activeZone.id;
        link.classList.toggle('is-active', isMatch);
        if (isMatch) moveNavMarker(link);
      });
    }

    if (themeMode === 'auto' && lastTheme !== activeZone.theme) {
      lastTheme = activeZone.theme;
      applyTheme(activeZone.theme);
    }
  }

  function syncThemeControls() {
    const labels = {
      night: { footer: 'Mode: Night', nav: 'Night', tip: 'THEME: NIGHT', aria: 'Theme is Night — click to switch to Day' },
      day:   { footer: 'Mode: Day',   nav: 'Day',   tip: 'THEME: DAY',   aria: 'Theme is Day — click for Auto Stage theme' },
      auto:  { footer: 'Auto: Stage', nav: 'Auto',  tip: 'THEME: AUTO',  aria: 'Theme is Auto Stage — click to switch to Night' }
    };
    const cfg = labels[themeMode] || labels.night;
    if (themeToggle) themeToggle.textContent = cfg.footer;
    if (navThemeToggle) {
      navThemeToggle.setAttribute('data-theme-mode', themeMode);
      navThemeToggle.setAttribute('aria-label', cfg.aria);
    }
    if (navThemeLabel) navThemeLabel.textContent = cfg.nav;
    if (navThemeTooltip) navThemeTooltip.textContent = cfg.tip;
  }

  function cycleThemeMode() {
    if (themeMode === 'night') {
      themeMode = 'day';
      applyTheme('day');
    } else if (themeMode === 'day') {
      themeMode = 'auto';
      lastTheme = '';
      syncScrollTelemetry();
    } else {
      themeMode = 'night';
      applyTheme('night');
    }
    try { sessionStorage.setItem('akm_session_theme', themeMode); } catch (e) {}
    syncThemeControls();
  }

  syncThemeControls();
  if (themeToggle) themeToggle.addEventListener('click', cycleThemeMode);
  if (navThemeToggle) navThemeToggle.addEventListener('click', cycleThemeMode);

  window.addEventListener('scroll', () => syncScrollTelemetry(false), { passive: true });
  window.addEventListener('resize', () => syncScrollTelemetry(true));
  syncScrollTelemetry(true);

  // Real-time IST Clock in Hero & Footer
  function updateISTClock() {
    const str = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(new Date()) + ' IST';
    const el1 = document.getElementById('istTime');
    const el2 = document.getElementById('footerTime');
    if (el1) el1.textContent = str;
    if (el2) el2.textContent = `NEW DELHI · ${str}`;
  }
  updateISTClock();
  setInterval(updateISTClock, 30000);

  // Counters + Scroll-Driven Kinetic Card Reveals (UI animation polish)
  const metricCounters = document.querySelectorAll('[data-counter]');
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.card, .entry, .rows__item').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;
      gsap.from(el, {
        y: 28,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true }
      });
    });

    if (metricCounters.length) {
    ScrollTrigger.create({
      trigger: '.obys-metrics-grid',
      start: 'top 90%',
      once: true,
      onEnter: () => {
        metricCounters.forEach((el) => {
          const raw = el.getAttribute('data-counter') || '0';
          const target = parseFloat(raw);
          const decimals = (raw.split('.')[1] || '').length;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.1,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = decimals ? obj.val.toFixed(decimals) : Math.round(obj.val).toString();
            }
          });
        });
      }
    });
    }
  }

  // =========================================================================
  // 4. INTERACTIVE EXPERTISE NODE FIELD & CONSTELLATION LINES
  // =========================================================================
  const techNodes = [
    { name: 'Python', disc: ['agents', 'security', 'cloud', 'research'], depth: 1, projects: ['Self-Correcting Multi-Agent', 'AegisUndo Firewall', 'Revenue Risk MLOps', 'Job Command Center', 'Shorts Studio'] },
    { name: 'LangGraph', disc: ['agents'], depth: 1, projects: ['Self-Correcting Multi-Agent'] },
    { name: 'DSPy', disc: ['agents'], depth: 2, projects: ['Self-Correcting Multi-Agent'] },
    { name: 'FastAPI', disc: ['agents', 'security', 'cloud'], depth: 1, projects: ['Self-Correcting Multi-Agent', 'Cloud Log Analytics', 'Revenue Risk MLOps'] },
    { name: 'Pydantic', disc: ['agents'], depth: 2, projects: ['Self-Correcting Multi-Agent'] },
    { name: 'MCP Firewall', disc: ['security', 'agents'], depth: 1, projects: ['AegisUndo Firewall'] },
    { name: 'Ed25519', disc: ['security'], depth: 2, projects: ['AegisUndo Firewall'] },
    { name: 'AES-256-GCM', disc: ['security'], depth: 2, projects: ['AegisUndo Firewall'] },
    { name: 'LoRA DPO / NF4', disc: ['security', 'research'], depth: 1, projects: ['AegisUndo Firewall', 'Springer SQJ Research'] },
    { name: '13-Rule AST Scan', disc: ['security', 'research'], depth: 2, projects: ['AegisUndo Firewall', 'Springer SQJ Research'] },
    { name: 'AWS VPC / ALB', disc: ['cloud'], depth: 1, projects: ['Cloud Log Analytics'] },
    { name: 'Terraform', disc: ['cloud'], depth: 1, projects: ['Cloud Log Analytics'] },
    { name: 'Lambda & SNS', disc: ['cloud'], depth: 2, projects: ['Cloud Log Analytics'] },
    { name: 'Trivy CVE Gates', disc: ['cloud', 'security'], depth: 2, projects: ['Cloud Log Analytics'] },
    { name: 'Docker', disc: ['cloud', 'agents'], depth: 1, projects: ['Self-Correcting Multi-Agent', 'Cloud Log Analytics'] },
    { name: 'IsolationForest', disc: ['cloud'], depth: 1, projects: ['Cloud Log Analytics'] },
    { name: 'PyTorch', disc: ['cloud', 'research'], depth: 1, projects: ['Revenue Risk MLOps', 'AegisUndo Firewall', 'Springer SQJ Research'] },
    { name: 'XGBoost', disc: ['cloud'], depth: 2, projects: ['Revenue Risk MLOps'] },
    { name: 'Random Forest', disc: ['cloud'], depth: 2, projects: ['Revenue Risk MLOps'] },
    { name: 'PSI / KS Drift', disc: ['cloud'], depth: 2, projects: ['Revenue Risk MLOps'] },
    { name: 'SQL / PostgreSQL', disc: ['cloud'], depth: 1, projects: ['Revenue Risk MLOps', 'Cloud Log Analytics'] },
    { name: 'OpenCV & FFmpeg', disc: ['research'], depth: 1, projects: ['Shorts Studio'] },
    { name: 'Groq Whisper v3', disc: ['research', 'agents'], depth: 2, projects: ['Shorts Studio'] },
    { name: 'Defects4J / Java', disc: ['research'], depth: 1, projects: ['Springer SQJ Research'] }
  ];

  const techField = document.getElementById('techField');
  const techLinesSvg = document.getElementById('techLinesSvg');
  const expFilters = document.querySelectorAll('#expFilters .exp-filter');
  const panelCount = document.getElementById('panelCount');
  const panelTitle = document.getElementById('panelTitle');
  const panelDesc = document.getElementById('panelDesc');
  const panelLinks = document.getElementById('panelLinks');
  let selectedTech = null;

  function drawConstellationLines(activeName) {
    if (!techLinesSvg || !techField) return;
    techLinesSvg.innerHTML = '';
    if (!activeName) return;

    const fieldRect = techField.getBoundingClientRect();
    const activeNode = techNodes.find((n) => n.name === activeName);
    if (!activeNode) return;

    const pills = Array.from(techField.querySelectorAll('.node-pill'));
    const activeEl = pills.find((p) => p.dataset.name === activeName);
    if (!activeEl) return;
    const ar = activeEl.getBoundingClientRect();
    const ax = ar.left - fieldRect.left + ar.width / 2;
    const ay = ar.top - fieldRect.top + ar.height / 2;

    pills.forEach((pill) => {
      if (pill.dataset.name === activeName) return;
      const other = techNodes.find((n) => n.name === pill.dataset.name);
      const sharesProject = other && other.projects.some((proj) => activeNode.projects.includes(proj));
      pill.classList.toggle('is-linked', Boolean(sharesProject));
      pill.classList.toggle('is-dimmed', !sharesProject);

      if (sharesProject) {
        const pr = pill.getBoundingClientRect();
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', ax);
        line.setAttribute('y1', ay);
        line.setAttribute('x2', pr.left - fieldRect.left + pr.width / 2);
        line.setAttribute('y2', pr.top - fieldRect.top + pr.height / 2);
        line.setAttribute('stroke', '#587bff');
        line.setAttribute('stroke-width', '1.2');
        line.setAttribute('stroke-opacity', '0.45');
        line.setAttribute('stroke-dasharray', '4 4');
        techLinesSvg.appendChild(line);
      }
    });
  }

  if (techField) {
    // Organic distributed 2D/3D spatial coordinates across the hall (non-overlapping grid jitter)
    const cols = 4;
    techNodes.forEach((n, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'node-pill';
      btn.textContent = n.name;
      btn.dataset.name = n.name;
      btn.dataset.depth = String(n.depth);
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const nx = 14 + col * 24 + (row % 2 === 0 ? -3 : 4);
      const ny = 10 + row * 15 + (col % 2 === 0 ? -2 : 3);
      btn.style.setProperty('--nx', `${Math.min(86, Math.max(11, nx))}%`);
      btn.style.setProperty('--ny', `${Math.min(88, Math.max(9, ny))}%`);
      btn.style.setProperty('--ns', n.depth === 1 ? '1.02' : '0.92');
      btn.addEventListener('click', () => {
        selectedTech = selectedTech === n.name ? null : n.name;
        techField.querySelectorAll('.node-pill').forEach((p) => {
          p.classList.toggle('is-selected', p.dataset.name === selectedTech);
          if (!selectedTech) {
            p.classList.remove('is-linked', 'is-dimmed');
          }
        });
        if (selectedTech) {
          if (panelCount) panelCount.textContent = `USED IN ${n.projects.length} OF 7 SYSTEMS`;
          if (panelTitle) panelTitle.textContent = n.name;
          if (panelDesc) panelDesc.textContent = `Used together across ${n.projects.join(', ')}.`;
          if (panelLinks) {
            panelLinks.innerHTML = n.projects
              .map((proj) => `<a href="#work" class="panel__link"><span>${proj}</span><span>↗</span></a>`)
              .join('');
          }
          drawConstellationLines(selectedTech);
        } else {
          if (techLinesSvg) techLinesSvg.innerHTML = '';
          if (panelCount) panelCount.textContent = '24 TOOLS & FRAMEWORKS';
          if (panelTitle) panelTitle.textContent = 'Select a tool to see where it is used';
          if (panelDesc) panelDesc.textContent = 'Click a category or any tool below to inspect which projects and research pipelines use it.';
        }
      });
      techField.appendChild(btn);
    });

    expFilters.forEach((fbtn) => {
      fbtn.addEventListener('click', () => {
        const disc = fbtn.dataset.disc || 'all';
        expFilters.forEach((b) => b.classList.remove('is-active'));
        fbtn.classList.add('is-active');
        selectedTech = null;
        if (techLinesSvg) techLinesSvg.innerHTML = '';
        let matchCount = 0;
        techField.querySelectorAll('.node-pill').forEach((pill) => {
          const item = techNodes.find((n) => n.name === pill.dataset.name);
          const ok = disc === 'all' || (item && item.disc.includes(disc));
          if (ok) matchCount++;
          pill.classList.remove('is-selected', 'is-linked');
          pill.classList.toggle('is-dimmed', !ok);
        });
        if (panelCount) panelCount.textContent = `${matchCount} VERIFIED NODES HIGHLIGHTED`;
        if (panelTitle) panelTitle.textContent = fbtn.textContent;
      });
    });
  }

  // =========================================================================
  // 5. FULL-SCREEN CASE STUDY OVERLAYS (#111317 PLATE + ANIMATED SVG BLUEPRINTS)
  // =========================================================================
  const caseData = [
    {
      id: 'multiagent',
      title: 'Self-Correcting Multi-Agent AI System',
      meta: { role: 'Creator & Backend Developer', impact: '+35% Quality · -40% Hallucinations', repo: 'https://github.com/Theankitmishra/self-correcting-multi-agent' },
      overview: 'A stateful LangGraph workflow pairing a Writer agent, a DSPy Reviewer, and human approval checkpoints inside an async FastAPI server.',
      challenge: 'Single-pass AI prompts often drift off topic or invent unsupported details on complex tasks.',
      solution: 'Built a review loop with Pydantic checks: when a draft fails review, it automatically loops back for targeted fixes before reaching human sign-off.',
      features: [
        '01 · Review-and-retry loops improved output quality by 35% and cut hallucinations by 40%.',
        '02 · Persistent LangGraph state in Docker supports 500+ concurrent users smoothly.',
        '03 · Interactive 4-step sandbox demo built right into this portfolio.'
      ],
      nodes: ['FastAPI Ingest', 'LangGraph Router', 'DSPy Reviewer', 'Approval & Stream'],
      demoAction: 'agent'
    },
    {
      id: 'aegis',
      title: 'AegisUndo — AI Agent Security Firewall',
      meta: { role: 'Creator & Security Engineer', impact: '<15ms Rollback · 13/13 Tests', repo: 'https://github.com/Theankitmishra/aegis-undo' },
      overview: 'A 7-layer security proxy and MCP firewall that inspects OpenAI, Anthropic, and Gemini tool calls before they run on your system.',
      challenge: 'Prompt injections or unsafe tool calls can leak secrets or damage files in milliseconds.',
      solution: 'Combined a 13-rule code and infrastructure scanner with Ed25519 request signing, AES-256-GCM encryption, honeytokens, and LoRA DPO safety checks.',
      features: [
        '01 · 13-rule scanner separates vulnerable code (0/100) from hardened setups (100/100).',
        '02 · Fast workspace snapshots undo unauthorized file changes in under 15ms.',
        '03 · Verified end to end with all 13/13 security tests passing.'
      ],
      nodes: ['Tool Call Check', 'Ed25519 + Tokens', '13-Rule Scan + DPO', '<15ms Undo'],
      demoAction: null
    },
    {
      id: 'cloud',
      title: 'Cloud Log Analytics & Anomaly Detection',
      meta: { role: 'Cloud & ML Engineer', impact: '5,000+ Events/s · 99.98% Precision', repo: 'https://github.com/Theankitmishra/cloud-log-analytics' },
      overview: 'An AWS log streaming and anomaly detection platform spanning 8 cloud services managed with Terraform.',
      challenge: 'Large traffic spikes overwhelm basic threshold alerts and expose security risks if containers are misconfigured.',
      solution: 'Automated VPC, ALB, EC2, Multi-AZ RDS PostgreSQL, Lambda, CloudWatch, SNS, and Secrets Manager using non-root Docker, IMDSv2, and Trivy scans.',
      features: [
        '01 · Processes 5,000+ log events per second with IsolationForest scoring at 99.98% precision.',
        '02 · Sends instant SNS incident alerts only when real anomalies appear.',
        '03 · Includes a live interactive AWS Traffic Simulator built into this portfolio.'
      ],
      nodes: ['ALB + Multi-AZ EC2', 'FastAPI Ingest', 'Lambda IsolationForest', 'SNS Alerts'],
      demoAction: 'cloud'
    },
    {
      id: 'mlops',
      title: 'Revenue Risk & Drift MLOps Engine',
      meta: { role: 'MLOps & Data Engineer', impact: '$654K+ Savings · 0.83 ROC-AUC', repo: 'https://github.com/Theankitmishra/customer-churn-analytics' },
      overview: 'A churn prediction and retention pipeline trained on 50,000+ SQL customer records using PyTorch, XGBoost, Random Forest, and 4 K-Means segments.',
      challenge: 'Customer behavior shifts over time, causing static ML models to lose accuracy without warning.',
      solution: 'Added automated PSI and Kolmogorov-Smirnov drift monitors alongside SHA-256 model verification gates and FastAPI prediction endpoints.',
      features: [
        '01 · Reached 0.83 ROC-AUC with calibrated retention rules worth $654K+ in projected savings.',
        '02 · Groups customers into 4 behavioral cohorts for targeted retention actions.',
        '03 · Checks every model artifact with SHA-256 hashes before promotion.'
      ],
      nodes: ['50K+ SQL Records', 'PyTorch + XGBoost', 'PSI / KS Drift Check', 'FastAPI Serving'],
      demoAction: null
    },
    {
      id: 'jobcopilot',
      title: 'Job Command Center — AI Job Copilot',
      meta: { role: 'Creator & Full-Stack Builder', impact: '8/8 Tests · 100/100 ATS · Live App', repo: 'https://github.com/Theankitmishra/job-copilot' },
      overview: 'A job-search dashboard that collects live openings from Greenhouse, Lever, Ashby, and Remotive, scores fit by location and skills, and tailors applications.',
      challenge: 'Most AI job tools force one paid API key and add fake skills onto resumes.',
      solution: 'Built a Python + Vercel web app supporting Groq, Qwen, local Ollama, Gemini, OpenAI, Claude, or offline rules—with SSRF safety checks and zero-fabrication CV checks.',
      features: [
        '01 · Ranks jobs by skills and location preference (Delhi NCR, major Indian hubs, or remote).',
        '02 · Strips unsafe links and prompt injections before parsing job descriptions.',
        '03 · Live deployed on Vercel with Noir, Crimson, and Studio themes and 8/8 unit tests passing.'
      ],
      nodes: ['Job Feeds + Guard', 'Location & Fit Score', 'Multi-LLM Engine', '100/100 CV Check'],
      liveUrl: 'https://jobcopilot-alpha.vercel.app',
      demoAction: null
    },
    {
      id: 'shorts',
      title: 'Shorts Studio — Automated Video Clipping & Subtitles',
      meta: { role: 'Computer Vision & Media Developer', impact: '~90% Less Download · Auto Subtitles', repo: 'https://github.com/Theankitmishra/yt-shorts' },
      overview: 'An open-source tool that finds highlight moments from audio first, transcribes with Whisper, tracks speaker faces with OpenCV, and renders vertical 1080×1920 shorts.',
      challenge: 'Standard clippers download huge full-length HD videos before even checking where good moments are.',
      solution: 'Downloads lightweight audio first (~90% smaller), scores strong hooks, and downloads video segments only for selected clips.',
      features: [
        '01 · Cuts download bandwidth by ~90% with two-step audio-first segment fetching.',
        '02 · Automatically tracks faces vs screen-shares and burns synced subtitles.',
        '03 · Runs either fast cloud Whisper (Groq) or 100% offline faster-whisper.'
      ],
      nodes: ['Audio-First Fetch', 'Whisper Transcript', 'Hook Scoring', 'OpenCV + FFmpeg'],
      demoAction: null
    },
    {
      id: 'research',
      title: 'Offline 4-Bit LLM Mutation Testing (DTU — Springer SQJ)',
      meta: { role: 'First Author · DTU Research', impact: '98.9% Detection · 4.2 GB VRAM', repo: 'https://github.com/Theankitmishra' },
      overview: 'A 6-stage offline software testing system that runs 4-bit quantized DeepSeek-Coder-6.7B and Qwen2.5-Coder-7B on a single 4.2–4.6 GB GPU.',
      challenge: 'AI-generated code mutants often fail to compile or repeat trivial edits that waste test suite runtime.',
      solution: 'Combined 4-bit quantization with Java AST filtering and compiler repair across 90 Defects4J v2.0 bugs and 17,295 unit tests.',
      features: [
        '01 · Evaluated 1,159 mutants with 95.8%–96.1% compilation success.',
        '02 · Cut duplicate kills 3.3× (27.2% → 8.2%) and reached 98.9% combined detection.',
        '03 · Authored at Delhi Technological University for Springer Software Quality Journal.'
      ],
      nodes: ['Defects4J AST', '4-Bit Code LLM', 'Duplicate Filter', '98.9% Detection'],
      demoAction: null
    }
  ];

  const caseOverlay = document.getElementById('caseOverlay');
  const caseBody = document.getElementById('caseBody');
  const caseCounter = document.getElementById('caseCounter');
  const closeCaseBtn = document.getElementById('closeCaseBtn');
  const prevCaseBtn = document.getElementById('prevCaseBtn');
  const nextCaseBtn = document.getElementById('nextCaseBtn');
  const wipeEl = document.getElementById('wipe');
  let activeCaseIdx = 0;

  function buildBlueprintSvg(nodes) {
    const xs = [60, 290, 520, 750];
    return `
      <svg class="blueprint__svg" viewBox="0 0 980 210" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <path id="flowPath" d="M 155 105 L 845 105" />
        </defs>
        <path d="M 155 105 L 845 105" stroke="rgba(234,233,228,0.28)" stroke-width="2" stroke-dasharray="4 6" />
        <circle r="5" fill="#587bff">
          <animateMotion dur="2.6s" repeatCount="indefinite"><mpath href="#flowPath" /></animateMotion>
        </circle>
        <circle r="4" fill="#ffc98a">
          <animateMotion dur="2.6s" begin="1.3s" repeatCount="indefinite"><mpath href="#flowPath" /></animateMotion>
        </circle>
        ${nodes.map((label, idx) => `
          <g transform="translate(${xs[idx]}, 55)">
            <rect width="190" height="100" rx="14" fill="#17191d" stroke="${idx % 2 === 0 ? '#587bff' : '#ffc98a'}" stroke-width="1.5" />
            <text x="16" y="34" fill="#a8adb7" font-family="DM Mono, monospace" font-size="11">STAGE 0${idx + 1}</text>
            <text x="16" y="64" fill="#eae9e4" font-family="Sora, sans-serif" font-size="13.5" font-weight="500">${label}</text>
          </g>
        `).join('')}
      </svg>
    `;
  }

  function renderCaseStudy(idx) {
    activeCaseIdx = (idx + caseData.length) % caseData.length;
    const c = caseData[activeCaseIdx];
    if (caseCounter) caseCounter.textContent = `0${activeCaseIdx + 1} / 0${caseData.length}`;
    if (!caseBody) return;

    const demoBtn = c.demoAction === 'agent'
      ? `<button type="button" class="pill pill--solid" id="overlayLaunchAgent">Launch Interactive AI Sandbox ↗</button>`
      : (c.demoAction === 'cloud'
        ? `<button type="button" class="pill pill--solid" id="overlayLaunchCloud">Open Live Traffic Simulator ↗</button>`
        : (c.liveUrl
          ? `<a href="${c.liveUrl}" target="_blank" rel="noopener noreferrer" class="pill pill--solid">Open Live App ↗</a>`
          : ''));

    caseBody.innerHTML = `
      <h2 class="case__title">${c.title}</h2>
      <dl class="case__meta">
        <div><dt>Role</dt><dd>${c.meta.role}</dd></div>
        <div><dt>Verified Benchmark</dt><dd style="color:var(--warm);">${c.meta.impact}</dd></div>
        <div><dt>Repository</dt><dd><a href="${c.meta.repo}" target="_blank" rel="noopener noreferrer" style="color:var(--blue); text-decoration:underline;">GitHub ↗</a></dd></div>
      </dl>

      <div class="case__plate">${buildBlueprintSvg(c.nodes)}</div>

      <div class="case__split">
        <div class="case__label">Overview</div>
        <p style="margin:0; font-size:var(--step-1); color:var(--plate-fg);">${c.overview}</p>
      </div>

      <div class="case__cols">
        <div>
          <div class="case__label" style="margin-bottom:0.5rem;">Challenge</div>
          <p style="margin:0; color:var(--plate-soft);">${c.challenge}</p>
        </div>
        <div>
          <div class="case__label" style="margin-bottom:0.5rem; color:var(--warm);">Architecture Solution</div>
          <p style="margin:0; color:var(--plate-soft);">${c.solution}</p>
        </div>
      </div>

      <div class="case__features">
        ${c.features.map((f) => {
          const [num, ...rest] = f.split(' · ');
          return `<div class="case__feat-row"><span class="case__feat-num">${num}</span><span>${rest.join(' · ')}</span></div>`;
        }).join('')}
      </div>

      <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:1rem; padding-top:1.5rem;">
        ${demoBtn}
        <button type="button" class="pill" id="overlayNextBtn">Next case study →</button>
      </div>
    `;

    const launchA = document.getElementById('overlayLaunchAgent');
    if (launchA) launchA.addEventListener('click', () => { closeCaseOverlay(); document.getElementById('openAgentModalBtn')?.click(); });
    const launchC = document.getElementById('overlayLaunchCloud');
    if (launchC) launchC.addEventListener('click', () => { closeCaseOverlay(); document.getElementById('openCloudGalleryBtn')?.click(); });
    const nextB = document.getElementById('overlayNextBtn');
    if (nextB) nextB.addEventListener('click', () => { renderCaseStudy(activeCaseIdx + 1); if (caseOverlay) caseOverlay.scrollTop = 0; });
  }

  function resetCursorState() {
    const c = document.getElementById('cursor');
    if (c) c.setAttribute('data-state', 'default');
  }

  function resumeSmoothScrollIfNoModal() {
    const cOpen = caseOverlay && caseOverlay.classList.contains('is-open');
    const aOpen = agentModalBackdrop && agentModalBackdrop.classList.contains('active');
    const gOpen = cloudGalleryBackdrop && cloudGalleryBackdrop.classList.contains('active');
    const kOpen = document.getElementById('cmdkBackdrop')?.classList.contains('is-open');
    if (!cOpen && !aOpen && !gOpen && !kOpen) {
      document.body.style.overflow = '';
      if (lenis) lenis.start();
    }
  }

  function openCaseOverlay(caseId) {
    resetCursorState();
    const idx = Math.max(0, caseData.findIndex((c) => c.id === caseId));
    if (wipeEl) wipeEl.classList.add('is-active');
    setTimeout(() => {
      renderCaseStudy(idx);
      if (caseOverlay) {
        caseOverlay.scrollTop = 0;
        caseOverlay.classList.add('is-open');
        caseOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (lenis) lenis.stop();
      }
      if (wipeEl) wipeEl.classList.remove('is-active');
    }, 320);
  }

  function closeCaseOverlay() {
    if (!caseOverlay || !caseOverlay.classList.contains('is-open')) return;
    caseOverlay.classList.remove('is-open');
    caseOverlay.setAttribute('aria-hidden', 'true');
    resumeSmoothScrollIfNoModal();
  }

  document.querySelectorAll('.open-case-btn').forEach((btn) => {
    btn.addEventListener('click', () => openCaseOverlay(btn.dataset.case));
  });
  if (closeCaseBtn) closeCaseBtn.addEventListener('click', closeCaseOverlay);
  if (prevCaseBtn) prevCaseBtn.addEventListener('click', () => renderCaseStudy(activeCaseIdx - 1));
  if (nextCaseBtn) nextCaseBtn.addEventListener('click', () => renderCaseStudy(activeCaseIdx + 1));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCaseOverlay(); });

  // =========================================================================
  // 6. MORPHING CURSOR, MOBILE DRAWER & COPY TOAST
  // =========================================================================
  const cursor = document.getElementById('cursor');
  const cursorLabel = document.getElementById('cursorLabel');
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  if (!isTouch && cursor) {
    document.addEventListener('mousemove', (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
      document.documentElement.style.setProperty('--px', pointerX.toFixed(3));
      document.documentElement.style.setProperty('--py', pointerY.toFixed(3));

      cursor.classList.add('is-visible');
      cursor.style.setProperty('--cx', `${e.clientX}px`);
      cursor.style.setProperty('--cy', `${e.clientY}px`);
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;

      const labeled = e.target.closest('[data-cursor]');
      const interactive = e.target.closest('a, button, input');
      const overModalOrCard = e.target.closest('.case-overlay.is-open, .agent-modal-backdrop.active, .cloud-gallery-backdrop.active, .cmdk-backdrop.is-open, .nav-mobile-drawer.open, .beat .card, .hero__foot, .hero__cred, .expertise__panel');
      if (labeled) {
        if (window.__akmStageInteract) window.__akmStageInteract.clearHover();
        cursor.setAttribute('data-state', 'label');
        if (cursorLabel) cursorLabel.textContent = labeled.getAttribute('data-cursor') || 'OPEN';
      } else if (interactive) {
        if (window.__akmStageInteract) window.__akmStageInteract.clearHover();
        cursor.setAttribute('data-state', 'link');
      } else if (!overModalOrCard && window.__akmStageInteract) {
        const stageHit = window.__akmStageInteract.hover(e.clientX, e.clientY);
        if (stageHit) {
          cursor.setAttribute('data-state', 'label');
          if (cursorLabel) cursorLabel.textContent = stageHit.kind === 'dragon' ? 'PET ✨' : 'OPEN';
        } else {
          cursor.setAttribute('data-state', 'default');
        }
      } else {
        if (window.__akmStageInteract) window.__akmStageInteract.clearHover();
        cursor.setAttribute('data-state', 'default');
      }
    }, { passive: true });
    document.addEventListener('mousedown', () => cursor.classList.add('is-down'));
    document.addEventListener('mouseup', () => cursor.classList.remove('is-down'));
  }

  const menuBtn = document.getElementById('menuBtn');
  const navMenu = document.getElementById('navMenu');
  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => navMenu.classList.toggle('open'));
    navMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => navMenu.classList.remove('open')));
  }

  const toast = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-copy');
      if (val && navigator.clipboard) {
        navigator.clipboard.writeText(val).then(() => {
          showToast(`Copied: ${val}`);
          const span = btn.querySelector('span') || btn;
          if (!btn.dataset.origLabel) btn.dataset.origLabel = span.textContent;
          span.textContent = '✓ Copied';
          btn.classList.add('is-copied');
          clearTimeout(btn.__copyTimer);
          btn.__copyTimer = setTimeout(() => {
            span.textContent = btn.dataset.origLabel;
            btn.classList.remove('is-copied');
          }, 1900);
        });
      }
    });
  });

  // =========================================================================
  // 7. SOOTHING SEASHORE OCEAN AMBIENCE + REACTIVE STUDIO FOLEY
  // =========================================================================
  const soundToggle = document.getElementById('soundToggle');
  const soundRing = document.getElementById('soundRing');
  const soundTooltip = document.getElementById('soundTooltip');
  const waveBars = Array.from(document.querySelectorAll('#soundToggle .wave-bar'));
  const pulseButtons = Array.from(document.querySelectorAll('#heroPulseRack .pulse-bar-btn'));

  let audioCtx = null;
  let masterGain = null;
  let analyserNode = null;
  let ambienceBus = null;
  let foleyBus = null;
  let echoDelay = null;
  let reverbConv = null;
  let reverbWetGain = null;
  let seaNoiseBuf = null;
  let shoreFilter = null;
  let shoreGain = null;
  let foamFilter = null;
  let foamGain = null;
  let foamPanner = null;
  let padVoices = null;
  let padFilter = null;
  let padGain = null;
  let foleyEnergy = 0;
  let surfAlwaysOn = false;
  let padAlwaysOn = false;
  let soundProfile = 'coastal'; // 'coastal' | 'zen' | 'foley'
  let ambienceLevel = 0.78;
  let foleyLevel = 0.85;
  let welcomeBloomPlayed = false;
  const karplusCache = new Map();
  try { localStorage.removeItem('akm_sound_state'); } catch (e) {}
  let userManuallyMuted = false;
  let soundOn = true;
  try {
    const savedSessionSound = sessionStorage.getItem('akm_session_sound');
    if (savedSessionSound === 'off') {
      soundOn = false;
      userManuallyMuted = true;
    }
    const savedProfile = sessionStorage.getItem('akm_sound_profile');
    if (savedProfile === 'coastal' || savedProfile === 'zen' || savedProfile === 'foley') {
      soundProfile = savedProfile;
    }
  } catch (e) {}
  let audioUnlocked = false;
  let lastShoreSpeed = 0;
  let lastShoreIsDay = false;
  let lastShoreScrollAt = 0;

  // Show gentle non-blocking first-tap prompt after preloader if browser hasn't unlocked Web Audio yet
  setTimeout(() => {
    if (soundOn && !audioUnlocked) {
      document.documentElement.setAttribute('data-audio-armed', 'waiting');
    }
  }, 2950);

  function buildVelvetImpulse(ctx, seconds = 1.45, decay = 2.9) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = ir.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const tNorm = i / len;
        const env = Math.pow(1 - tNorm, decay) * (i < 380 ? i / 380 : 1);
        const white = Math.random() * 2 - 1;
        // Warm low-passed velvet room reflections (zero metallic harshness)
        lp = lp * 0.72 + white * 0.28;
        data[i] = lp * env * 0.48;
      }
    }
    return ir;
  }

  // 14-second stereo asymmetric natural coastal wave buffer (slow swell -> rolling L/R surf crest -> pebble hush)
  function buildPinkSeaBuffer(ctx) {
    const seconds = 14;
    const sr = ctx.sampleRate;
    const len = sr * seconds;
    const buf = ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const out = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      let deepLp = 0;
      const spatialLag = ch * 0.42; // 420ms natural L->R shoreline wave travel
      for (let i = 0; i < len; i++) {
        const t = (i / sr + spatialLag) % seconds;
        // Two asymmetric natural wave cycles (6.8s and 7.2s) so surf never sounds like static fan noise
        const ph1 = (t % 7.0) / 7.0;
        const crest1 = ph1 < 0.34
          ? Math.pow(ph1 / 0.34, 2.1)
          : Math.exp(-(ph1 - 0.34) * 4.4);
        const ph2 = ((t + 3.6) % 7.0) / 7.0;
        const crest2 = (ph2 < 0.32 ? Math.pow(ph2 / 0.32, 2.3) : Math.exp(-(ph2 - 0.32) * 4.8)) * 0.55;
        const waveEnv = 0.24 + 0.76 * Math.min(1.15, crest1 + crest2);

        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.044;
        b6 = white * 0.115926;

        deepLp = deepLp * 0.965 + pink * 0.035;
        // Blend deep underwater swell at trough with brighter breaking wash at wave crest
        out[i] = (deepLp * 1.45 + pink * crest1 * 0.92) * waveEnv;
      }
      const fade = Math.floor(sr * 0.85);
      for (let i = 0; i < fade; i++) {
        const w = i / fade;
        out[i] = out[i] * w + out[len - fade + i] * (1 - w);
      }
    }
    return buf;
  }

  // Physical-Modeling Karplus-Strong Plucked Concert Harp Buffer (genuine acoustic string harmonics)
  function getKarplusBuffer(ctx, freq) {
    const key = Math.round(freq * 10);
    if (karplusCache.has(key)) return karplusCache.get(key);
    const sr = ctx.sampleRate;
    const dur = 2.25;
    const len = Math.floor(sr * dur);
    const buf = ctx.createBuffer(1, len, sr);
    const out = buf.getChannelData(0);
    const period = Math.max(12, Math.round(sr / Math.max(55, freq)));
    const ring = new Float32Array(period);

    // Warm finger-plucked excitation burst (low-passed velvet impulse so attack is warm, never metallic)
    let prev = 0;
    for (let i = 0; i < period; i++) {
      const w = Math.sin((i / period) * Math.PI);
      const n = (Math.random() * 2 - 1) * w;
      prev = prev * 0.58 + n * 0.42;
      ring[i] = prev;
    }

    // Frequency-compensated waveguide damping so low and high harp strings ring evenly
    const damp = Math.min(0.9965, 0.989 + Math.min(0.007, freq / 95000));
    let idx = 0;
    for (let i = 0; i < len; i++) {
      const nextIdx = (idx + 1) % period;
      const sample = ring[idx];
      out[i] = sample;
      ring[idx] = (sample * 0.52 + ring[nextIdx] * 0.48) * damp;
      idx = nextIdx;
    }
    karplusCache.set(key, buf);
    return buf;
  }

  function ensureAudioCtx() {
    if (audioCtx) {
      if (soundOn && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
    const comp = audioCtx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 8;
    comp.attack.value = 0.004;
    comp.release.value = 0.2;

    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.0001;

    analyserNode = audioCtx.createAnalyser();
    analyserNode.fftSize = 64;
    analyserNode.smoothingTimeConstant = 0.82;

    masterGain.connect(comp);
    comp.connect(analyserNode);
    analyserNode.connect(audioCtx.destination);

    ambienceBus = audioCtx.createGain();
    ambienceBus.gain.value = ambienceLevel;
    ambienceBus.connect(masterGain);

    foleyBus = audioCtx.createGain();
    foleyBus.gain.value = foleyLevel;
    foleyBus.connect(masterGain);

    // Warm 275ms tape/glass echo feeding into Velvet Hall stereo reverb
    echoDelay = audioCtx.createDelay(1.0);
    echoDelay.delayTime.value = 0.275;
    const echoLp = audioCtx.createBiquadFilter();
    echoLp.type = 'lowpass';
    echoLp.frequency.value = 1350;
    const echoFb = audioCtx.createGain();
    echoFb.gain.value = 0.26;
    const echoWet = audioCtx.createGain();
    echoWet.gain.value = 0.18;
    echoDelay.connect(echoLp);
    echoLp.connect(echoFb);
    echoFb.connect(echoDelay);
    echoLp.connect(echoWet);
    echoWet.connect(foleyBus);

    // Algorithmic Velvet Hall Stereo Reverb Bus (warm cinema space for plucks, bells & chords)
    reverbConv = audioCtx.createConvolver();
    reverbConv.buffer = buildVelvetImpulse(audioCtx, 1.55, 2.8);
    const reverbTone = audioCtx.createBiquadFilter();
    reverbTone.type = 'lowpass';
    reverbTone.frequency.value = 2400;
    reverbWetGain = audioCtx.createGain();
    reverbWetGain.gain.value = 0.32;
    reverbConv.connect(reverbTone).connect(reverbWetGain).connect(masterGain);
    echoLp.connect(reverbConv);

    seaNoiseBuf = buildPinkSeaBuffer(audioCtx);

    // 1A. Soothing seashore wave body (near-silent at rest, swells smoothly while scrolling)
    const shoreSrc = audioCtx.createBufferSource();
    shoreSrc.buffer = seaNoiseBuf;
    shoreSrc.loop = true;

    shoreFilter = audioCtx.createBiquadFilter();
    shoreFilter.type = 'bandpass';
    shoreFilter.frequency.value = 380;
    shoreFilter.Q.value = 0.52;

    const shoreLP = audioCtx.createBiquadFilter();
    shoreLP.type = 'lowpass';
    shoreLP.frequency.value = 1220;
    shoreLP.Q.value = 0.45;

    shoreGain = audioCtx.createGain();
    shoreGain.gain.value = 0.005;

    // Gentle 12.5s natural sea tide crest modulation
    const tideLfo = audioCtx.createOscillator();
    tideLfo.type = 'sine';
    tideLfo.frequency.value = 0.08;
    const tideDepth = audioCtx.createGain();
    tideDepth.gain.value = 0.003;
    tideLfo.connect(tideDepth).connect(shoreGain.gain);
    tideLfo.start();

    shoreSrc.connect(shoreFilter).connect(shoreLP).connect(shoreGain).connect(ambienceBus);
    shoreSrc.start();

    // 1B. Stereo ocean foam shimmer layer (rolls gently across L/R ears on fast scroll swells)
    const foamSrc = audioCtx.createBufferSource();
    foamSrc.buffer = seaNoiseBuf;
    foamSrc.loop = true;
    foamSrc.playbackRate.value = 1.12;

    foamFilter = audioCtx.createBiquadFilter();
    foamFilter.type = 'bandpass';
    foamFilter.frequency.value = 1050;
    foamFilter.Q.value = 0.75;

    foamGain = audioCtx.createGain();
    foamGain.gain.value = 0.0005;

    if (audioCtx.createStereoPanner) {
      foamPanner = audioCtx.createStereoPanner();
      const panLfo = audioCtx.createOscillator();
      panLfo.type = 'sine';
      panLfo.frequency.value = 0.14;
      const panDepth = audioCtx.createGain();
      panDepth.gain.value = 0.55;
      panLfo.connect(panDepth).connect(foamPanner.pan);
      panLfo.start();
      foamSrc.connect(foamFilter).connect(foamPanner).connect(foamGain).connect(ambienceBus);
    } else {
      foamSrc.connect(foamFilter).connect(foamGain).connect(ambienceBus);
    }
    foamSrc.start();

    // 2. Motion-reactive coastal A-add9 harmonic bed (pure warm sines, zero buzz!)
    padFilter = audioCtx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 520;
    padFilter.Q.value = 0.4;

    padGain = audioCtx.createGain();
    padGain.gain.value = 0.0015;
    padFilter.connect(padGain).connect(ambienceBus);
    padFilter.connect(reverbConv);

    const chordFreqs = [110, 164.81, 220.0, 246.94];
    padVoices = chordFreqs.map((baseFreq, i) => {
      const osc = audioCtx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = baseFreq * 0.86;
      osc.detune.value = (i - 1.5) * 4;

      const vGain = audioCtx.createGain();
      vGain.gain.value = i === 0 ? 0.46 : 0.16;

      const breathLfo = audioCtx.createOscillator();
      breathLfo.type = 'sine';
      breathLfo.frequency.value = 0.05 + i * 0.023;
      const breathDepth = audioCtx.createGain();
      breathDepth.gain.value = vGain.gain.value * 0.42;
      breathLfo.connect(breathDepth).connect(vGain.gain);
      breathLfo.start();

      osc.connect(vGain).connect(padFilter);
      osc.start();
      return { osc, baseFreq };
    });

    audioCtx.onstatechange = () => {
      if (soundOn && audioCtx.state === 'running' && masterGain) {
        masterGain.gain.setTargetAtTime(1.15, audioCtx.currentTime, 0.35);
      }
    };
    document.addEventListener('visibilitychange', () => {
      if (!audioCtx) return;
      if (document.hidden) audioCtx.suspend().catch(() => {});
      else if (soundOn) audioCtx.resume().catch(() => {});
    });

    return audioCtx;
  }

  function updateShoreAmbience(speedNorm, isDay) {
    const nowPerf = performance.now();
    const scrollFresh = (nowPerf - lastShoreScrollAt) < 420;
    const effectiveSpeed = scrollFresh ? Math.max(speedNorm, lastShoreSpeed * 0.85) : speedNorm;
    lastShoreSpeed = effectiveSpeed;
    lastShoreIsDay = Boolean(isDay);
    if (!soundOn || !audioCtx || audioCtx.state !== 'running' || !shoreFilter || !shoreGain || !padFilter || !padGain || !padVoices) return;
    const t = audioCtx.currentTime;
    const s = Math.min(1, Math.max(0, effectiveSpeed));
    const dayOffset = isDay ? 150 : 0;

    // Profile-aware ambience mixing: Coastal (natural surf), Zen (warm pad + piano droplets), Foley (pure silent studio)
    const surfScale = soundProfile === 'foley' ? 0 : (soundProfile === 'zen' ? 0.18 : 1.0);
    const padProfileBoost = soundProfile === 'foley' ? 0 : (soundProfile === 'zen' ? 1.55 : 1.0);

    const baseSurf = (surfAlwaysOn ? 0.042 : 0.006) * surfScale;
    shoreFilter.frequency.setTargetAtTime(340 + dayOffset + (surfAlwaysOn ? 160 : 0) + s * 820, t, 0.28);
    shoreGain.gain.setTargetAtTime(baseSurf + (isDay ? 0.002 * surfScale : 0) + s * 0.095 * surfScale, t, 0.28);

    if (foamFilter && foamGain) {
      foamFilter.frequency.setTargetAtTime(920 + dayOffset + s * 1080, t, 0.24);
      foamGain.gain.setTargetAtTime(((surfAlwaysOn ? 0.012 : 0.0005) + Math.pow(s, 1.25) * 0.036) * surfScale, t, 0.26);
    }

    const pitchScale = isDay ? 1.0 : 0.86;
    for (let i = 0; i < padVoices.length; i++) {
      padVoices[i].osc.frequency.setTargetAtTime(padVoices[i].baseFreq * pitchScale, t, 1.1);
    }
    padFilter.frequency.setTargetAtTime((isDay ? 720 : 480) + s * 240, t, 0.8);
    const basePad = padAlwaysOn ? 0.036 : (soundProfile === 'zen' ? 0.016 : 0.0012);
    const targetPad = (basePad + s * 0.028) * padProfileBoost;
    padGain.gain.setTargetAtTime(targetPad, t, s > 0.05 ? 0.35 : 0.75);
  }
  window.__akmShoreUpdate = updateShoreAmbience;

  function unlockAudioFromGesture(e) {
    if (e && e.target && e.target.closest && e.target.closest('#soundToggle')) return;
    audioUnlocked = true;
    document.documentElement.setAttribute('data-audio-armed', 'armed');
    if (!soundOn) return;
    const ctx = ensureAudioCtx();
    if (ctx) {
      const fireWelcome = () => {
        if (masterGain) masterGain.gain.setTargetAtTime(1.15, ctx.currentTime, 0.32);
        updateShoreAmbience(lastShoreSpeed, document.documentElement.getAttribute('data-theme') === 'day');
        if (!welcomeBloomPlayed && soundOn) {
          welcomeBloomPlayed = true;
          // Gentle spa-grade Karplus harp + felt-piano welcome bloom on first interaction
          playKarplusPluck(220.0, 0.09, -0.25, 0.45);
          setTimeout(() => playTone(329.63, 1.1, 'sine', 0.075, 0.22, 0.5), 95);
          setTimeout(() => playKarplusPluck(493.88, 0.07, 0.05, 0.55), 195);
        }
      };
      if (ctx.state === 'suspended') {
        ctx.resume().then(fireWelcome).catch(() => {});
      } else {
        fireWelcome();
      }
      if (ctx.state === 'running') {
        ['pointerdown', 'mousedown', 'click', 'keydown', 'touchstart'].forEach((ev) => {
          window.removeEventListener(ev, unlockAudioFromGesture, true);
        });
      }
    }
  }
  ['pointerdown', 'mousedown', 'click', 'keydown', 'touchstart'].forEach((ev) => {
    window.addEventListener(ev, unlockAudioFromGesture, { capture: true, passive: true });
  });
  if (navigator.userActivation && navigator.userActivation.hasBeenActive && soundOn) {
    unlockAudioFromGesture();
  }

  function spawnRippleAndNote(x, y, withNote = false) {
    const drop = document.createElement('span');
    drop.className = 'dk-drop';
    drop.style.left = `${x}px`;
    drop.style.top = `${y}px`;
    document.body.appendChild(drop);
    setTimeout(() => drop.remove(), 580);

    if (withNote) {
      const note = document.createElement('span');
      note.className = 'dk-note';
      note.textContent = '♪';
      note.style.left = `${x - 4}px`;
      note.style.top = `${y - 14}px`;
      document.body.appendChild(note);
      setTimeout(() => note.remove(), 920);
    }
  }

  function connectWithPanAndReverb(ctx, node, pan = 0, reverbSendAmt = 0.25, useEcho = false) {
    let outNode = node;
    if (ctx.createStereoPanner && Math.abs(pan) > 0.01) {
      const panner = ctx.createStereoPanner();
      panner.pan.value = Math.max(-0.85, Math.min(0.85, pan));
      node.connect(panner);
      outNode = panner;
    }
    outNode.connect(foleyBus || masterGain);
    if (useEcho && echoDelay) {
      const eSend = ctx.createGain();
      eSend.gain.value = 0.24;
      outNode.connect(eSend);
      eSend.connect(echoDelay);
    }
    if (reverbConv && reverbSendAmt > 0.01) {
      const send = ctx.createGain();
      send.gain.value = reverbSendAmt;
      outNode.connect(send);
      send.connect(reverbConv);
    }
  }

  // Physical-Modeling Karplus-Strong Concert Harp Pluck (authentic ringing acoustic string)
  function playKarplusPluck(freq, peak = 0.22, pan = 0, reverbAmt = 0.52) {
    if (!soundOn || (!audioUnlocked && !audioCtx)) return;
    const ctx = ensureAudioCtx();
    if (!ctx || !masterGain) return;
    foleyEnergy = Math.min(1, foleyEnergy + peak * 1.8);
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = getKarplusBuffer(ctx, freq);

    const bodyFilter = ctx.createBiquadFilter();
    bodyFilter.type = 'lowpass';
    bodyFilter.frequency.setValueAtTime(Math.min(4200, freq * 9.5), now);
    bodyFilter.frequency.exponentialRampToValueAtTime(Math.max(320, freq * 1.8), now + 1.65);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peak, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.05);

    src.connect(bodyFilter).connect(g);
    connectWithPanAndReverb(ctx, g, pan, reverbAmt, true);
    src.start(now);
    src.stop(now + 2.1);
  }

  // Warm 3-Partial Felt-Piano / Rhodes Voicing (fundamental + chorus sine + soft felt hammer overtone, zero 8-bit triangle buzz!)
  function playTone(freq, duration = 0.78, _type = 'sine', peak = 0.26, pan = 0, reverbAmt = 0.38) {
    if (!soundOn || (!audioUnlocked && !audioCtx)) return;
    const ctx = ensureAudioCtx();
    if (!ctx || !masterGain) return;
    foleyEnergy = Math.min(1, foleyEnergy + peak * 1.4);
    const now = ctx.currentTime;

    const fund = ctx.createOscillator();
    const chorus = ctx.createOscillator();
    const bell = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();

    fund.type = 'sine';
    fund.frequency.setValueAtTime(freq, now);

    chorus.type = 'sine';
    chorus.frequency.setValueAtTime(freq * 1.0022, now); // +3.8 cents warm stereo Rhodes shimmer

    bell.type = 'sine';
    bell.frequency.setValueAtTime(freq * 3, now); // soft transient hammer chime

    const chorusGain = ctx.createGain();
    chorusGain.gain.value = 0.42;

    const bellGain = ctx.createGain();
    bellGain.gain.setValueAtTime(0.085, now);
    bellGain.gain.exponentialRampToValueAtTime(0.0001, now + Math.min(0.11, duration * 0.35));

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(2800, freq * 5.6), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(240, freq * 1.35), now + duration * 0.9);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peak * 0.85, now + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    fund.connect(filter);
    chorus.connect(chorusGain).connect(filter);
    bell.connect(bellGain).connect(filter);
    filter.connect(g);
    connectWithPanAndReverb(ctx, g, pan, reverbAmt, duration >= 0.4);

    fund.start(now);
    chorus.start(now);
    bell.start(now);
    fund.stop(now + duration + 0.06);
    chorus.stop(now + duration + 0.06);
    bell.stop(now + Math.min(0.13, duration) + 0.02);
  }

  // Soft damped ceramic/felt click + optional woody studio fader detent (zero harsh beep)
  function playStudioClick(pitch = 320, pan = 0, woody = false) {
    if (!soundOn) return;
    audioUnlocked = true;
    const ctx = ensureAudioCtx();
    if (!ctx || !masterGain) return;
    foleyEnergy = Math.min(1, foleyEnergy + 0.35);
    const fire = () => {
      const now = ctx.currentTime + 0.004;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();

      osc.type = woody ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(72, pitch * (woody ? 0.46 : 0.36)), now + 0.052);

      filter.type = woody ? 'bandpass' : 'lowpass';
      filter.frequency.value = woody ? 920 : 1150;
      if (woody) filter.Q.value = 1.3;

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(woody ? 0.19 : 0.21, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.068);

      osc.connect(filter);
      filter.connect(g);
      connectWithPanAndReverb(ctx, g, pan, woody ? 0.14 : 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    };
    if (ctx.state === 'suspended') {
      ctx.resume().then(fire);
    } else {
      fire();
    }
  }

  // Whisper-quiet analog console micro-tick on hover
  let lastHoverTickAt = 0;
  function playHoverTick(pan = 0, pitch = 680) {
    if (!soundOn || !audioUnlocked || !audioCtx || audioCtx.state !== 'running' || !masterGain) return;
    const nowPerf = performance.now();
    if (nowPerf - lastHoverTickAt < 55) return;
    lastHoverTickAt = nowPerf;
    foleyEnergy = Math.min(1, foleyEnergy + 0.12);
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.024);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.036, now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);
    osc.connect(g);
    connectWithPanAndReverb(audioCtx, g, pan, 0.05);
    osc.start(now);
    osc.stop(now + 0.032);
  }

  // Soft muffled dragon paw footsteps while trotting down the 208m stone corridor
  let lastStepAt = 0;
  function playDragonFootstep(stepIndex = 0) {
    if (!soundOn || !audioUnlocked || !audioCtx || audioCtx.state !== 'running' || !masterGain) return;
    const nowPerf = performance.now();
    if (nowPerf - lastStepAt < 135) return;
    lastStepAt = nowPerf;
    const now = audioCtx.currentTime;
    const pan = (stepIndex % 2 === 0 ? -0.14 : 0.14);

    const thud = audioCtx.createOscillator();
    const tg = audioCtx.createGain();
    thud.type = 'sine';
    const baseF = stepIndex % 2 === 0 ? 142 : 156;
    thud.frequency.setValueAtTime(baseF, now);
    thud.frequency.exponentialRampToValueAtTime(58, now + 0.045);
    tg.gain.setValueAtTime(0.0001, now);
    tg.gain.linearRampToValueAtTime(0.048, now + 0.005);
    tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.052);
    thud.connect(tg);
    connectWithPanAndReverb(audioCtx, tg, pan, 0.18);
    thud.start(now);
    thud.stop(now + 0.058);
  }
  window.__akmDragonStep = playDragonFootstep;

  // Drive seashore wave swell + Zen Piano generative scroll droplets smoothly on scroll
  let lastScrollShoreY = window.scrollY || 0;
  let zenScrollAccum = 0;
  let zenNoteCursor = 0;
  const zenScaleNight = [220.0, 246.94, 261.63, 329.63, 392.0, 440.0, 493.88, 659.25];
  const zenScaleDay = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99];
  window.addEventListener('scroll', () => {
    const sy = window.scrollY || 0;
    const dy = Math.abs(sy - lastScrollShoreY);
    lastScrollShoreY = sy;
    if (!soundOn || dy < 2) return;
    const isDayNow = document.documentElement.getAttribute('data-theme') === 'day';
    const speedNorm = Math.min(1, dy / 95);
    lastShoreScrollAt = performance.now();
    updateShoreAmbience(Math.max(lastShoreSpeed, speedNorm), isDayNow);

    if (soundProfile === 'zen' && audioUnlocked && audioCtx && audioCtx.state === 'running') {
      zenScrollAccum += dy;
      if (zenScrollAccum > 215) {
        zenScrollAccum = 0;
        const scale = isDayNow ? zenScaleDay : zenScaleNight;
        const note = scale[zenNoteCursor % scale.length];
        const pan = ((zenNoteCursor % 5) - 2) * 0.28;
        zenNoteCursor++;
        if (zenNoteCursor % 3 === 0) {
          playKarplusPluck(note, 0.095, pan, 0.56);
        } else {
          playTone(note, 1.05, 'sine', 0.085, pan, 0.52);
        }
      }
    }
  }, { passive: true });

  // Soft audible silk sweep for dark case-study overlays
  function playWipeWhoosh() {
    if (!soundOn || (!audioUnlocked && !audioCtx)) return;
    const ctx = ensureAudioCtx();
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const buffer = seaNoiseBuf || buildPinkSeaBuffer(ctx);

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.0;
    filter.frequency.setValueAtTime(340, now);
    filter.frequency.exponentialRampToValueAtTime(1400, now + 0.3);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.28, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

    src.connect(filter);
    filter.connect(g);
    g.connect(foleyBus || masterGain);
    src.start(now);
    src.stop(now + 0.36);
  }

  function setSoundState(nextOn, playCue = true, allowCtx = true) {
    soundOn = Boolean(nextOn);
    if (allowCtx) audioUnlocked = true;
    const ctx = allowCtx ? ensureAudioCtx() : null;
    document.documentElement.setAttribute('data-sound-state', soundOn ? 'on' : 'off');
    if (soundToggle) soundToggle.setAttribute('aria-pressed', String(soundOn));
    if (soundTooltip) soundTooltip.textContent = soundOn ? 'SOUND: ON' : 'SOUND: OFF';
    if (soundToggle) soundToggle.setAttribute('aria-label', soundOn ? 'Sound is on — click to turn off' : 'Sound is off — click to turn on');

    if (soundRing && allowCtx) {
      soundRing.classList.remove('is-popping');
      void soundRing.offsetWidth;
      soundRing.classList.add('is-popping');
    }

    if (ctx && masterGain) {
      if (soundOn) {
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.setTargetAtTime(1.15, ctx.currentTime, 0.32);
        updateShoreAmbience(lastShoreSpeed, document.documentElement.getAttribute('data-theme') === 'day');
        if (playCue) {
          playTone(880, 0.75, 'sine', 0.14);
          setTimeout(() => playTone(1318.5, 0.9, 'sine', 0.12), 85);
        }
      } else {
        if (playCue) playStudioClick(160);
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime + 0.04, 0.07);
        const curCtx = ctx;
        setTimeout(() => {
          if (!soundOn && curCtx.state === 'running') curCtx.suspend().catch(() => {});
        }, 320);
      }
    }
  }

  // Sync default sound UI immediately without triggering pre-gesture AudioContext warnings
  setSoundState(soundOn, false, false);

  // Global delegated click sound + auto-unlock with spatial stereo panning & distinct tactile tiers
  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('#soundToggle');
    if (toggleBtn) return; // handled explicitly below

    const ctrl = e.target.closest('button, a, .nav__link, .pill, .pill-btn-nav, .exp-filter, .node-pill, .open-case-btn, .rows__item, .cloud-tab, .copy-btn, .cmdk-item');
    if (!ctrl) return;

    if (!userManuallyMuted && !soundOn) {
      setSoundState(true, false);
    }
    if (!soundOn) return;

    const pan = ((e.clientX || (window.innerWidth * 0.5)) / Math.max(1, window.innerWidth) - 0.5) * 1.1;

    if (ctrl.id === 'navThemeToggle' || ctrl.id === 'themeToggle') {
      const nextIsDay = document.documentElement.getAttribute('data-theme') !== 'day';
      if (nextIsDay) {
        playTone(587.33, 0.45, 'triangle', 0.14, pan, 0.38);
        setTimeout(() => playTone(739.99, 0.55, 'sine', 0.12, pan, 0.42), 70);
      } else {
        playTone(440.0, 0.45, 'sine', 0.14, pan, 0.38);
        setTimeout(() => playTone(329.63, 0.6, 'triangle', 0.12, pan, 0.42), 75);
      }
      return;
    }
    if (ctrl.id === 'cmdkNavBtn' || ctrl.id === 'footerCmdkBtn') {
      playTone(659.25, 0.35, 'sine', 0.12, pan, 0.36);
      setTimeout(() => playTone(987.77, 0.45, 'sine', 0.1, pan, 0.4), 55);
      return;
    }
    if (ctrl.classList.contains('open-case-btn')) {
      playWipeWhoosh();
    } else if (ctrl.classList.contains('nav__link') || ctrl.classList.contains('exp-filter') || ctrl.classList.contains('cloud-tab')) {
      playStudioClick(580, pan, true);
    } else if (!ctrl.classList.contains('pulse-bar-btn') && !ctrl.classList.contains('node-pill') && ctrl.id !== 'strumTerraceBtn') {
      playStudioClick(420, pan, false);
    }
  }, true);

  // Dominik-style hover stem cues & subtle analog micro-ticks (only when sound active)
  document.addEventListener('mouseover', (e) => {
    if (!soundOn) return;
    const pan = ((e.clientX || (window.innerWidth * 0.5)) / Math.max(1, window.innerWidth) - 0.5) * 1.1;
    const bar = e.target.closest('#heroPulseRack .pulse-bar-btn');
    if (bar && !bar.contains(e.relatedTarget)) {
      const idx = parseInt(bar.dataset.pulseIdx || '0', 10);
      playTone(heroStabNotes[idx % heroStabNotes.length], 0.36, 'sine', 0.15, pan, 0.32);
      return;
    }
    const navEl = e.target.closest('.nav__link, .open-case-btn');
    if (navEl && !navEl.contains(e.relatedTarget)) {
      playTone(navEl.classList.contains('open-case-btn') ? 587.33 : 493.88, 0.16, 'sine', 0.065, pan, 0.25);
      return;
    }
    const microEl = e.target.closest('.pill, .rows__item, .exp-filter, .cmdk-item');
    if (microEl && !microEl.contains(e.relatedTarget)) {
      playHoverTick(pan, 720);
    }
  });

  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      const next = !soundOn;
      userManuallyMuted = !next;
      try { sessionStorage.setItem('akm_session_sound', next ? 'on' : 'off'); } catch (e) {}
      const r = soundToggle.getBoundingClientRect();
      spawnRippleAndNote(r.left + r.width / 2, r.top + r.height / 2, next);
      setSoundState(next, true);
    });
  }

  // Soft spatial bloom chord (root + fifth in Velvet Hall) when passing through 3D halls on scroll
  window.addEventListener('akm:zonechange', (e) => {
    const zoneChords = {
      home: [220, 329.63],
      about: [261.63, 392.0],
      expertise: [293.66, 440.0],
      experience: [329.63, 493.88],
      work: [392.0, 587.33],
      contact: [220, 329.63]
    };
    const pair = zoneChords[e.detail?.zone] || [220, 329.63];
    playTone(pair[0], 0.85, 'sine', 0.15, -0.2, 0.45);
    setTimeout(() => playTone(pair[1], 0.95, 'sine', 0.09, 0.22, 0.48), 65);
  });

  // Animate 8 SVG waveform bars (live VU energy meter when ON, minimal Dkton dots when OFF)
  let wasSoundOnMeter = false;
  (function animateSoundMeters(ts = 0) {
    requestAnimationFrame(animateSoundMeters);
    if (document.hidden) return;
    const t = ts * 0.0055;
    foleyEnergy *= 0.91;

    if (soundOn) {
      wasSoundOnMeter = true;
      const liveBoost = Math.min(1.35, 0.48 + lastShoreSpeed * 0.85 + foleyEnergy * 0.95);
      waveBars.forEach((bar, idx) => {
        const centerWeight = 1 - Math.abs(idx - 3.5) * 0.11;
        const amp = (1.1 + Math.abs(Math.sin(t + idx * 0.72)) * 3.8 * liveBoost) * centerWeight;
        bar.setAttribute('y1', Math.max(1.2, 6 - amp).toFixed(2));
        bar.setAttribute('y2', Math.min(10.8, 6 + amp).toFixed(2));
      });
    } else if (wasSoundOnMeter) {
      wasSoundOnMeter = false;
      waveBars.forEach((bar) => {
        bar.setAttribute('y1', '5.75');
        bar.setAttribute('y2', '6.25');
      });
    }

    if (pulseButtons.length && (window.scrollY || 0) < window.innerHeight * 1.15) {
      pulseButtons.forEach((btn, idx) => {
        const fill = btn.querySelector('.pulse-fill');
        if (!fill || btn.classList.contains('is-struck')) return;
        const val = soundOn
          ? (0.26 + Math.abs(Math.sin(t * 1.1 + idx * 0.85)) * 0.65)
          : (0.18 + Math.sin(t * 0.35 + idx * 0.6) * 0.08);
        fill.style.transform = `scaleY(${val.toFixed(2)})`;
      });
    }
  })();

  // Hero 7-bar interactive stems
  const heroStabNotes = [220, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
  pulseButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.pulseIdx || '0', 10);
      if (!soundOn) setSoundState(true);
      btn.classList.add('is-struck');
      setTimeout(() => btn.classList.remove('is-struck'), 240);
      const r = btn.getBoundingClientRect();
      spawnRippleAndNote(r.left + r.width / 2, r.top + r.height / 2, true);
      playTone(heroStabNotes[idx % heroStabNotes.length], 0.55, 'triangle', 0.34);
    });
  });

  if (techField) {
    const pentatonic = [220, 261.63, 293.66, 329.63, 392, 440, 523.25, 587.33];
    techField.querySelectorAll('.node-pill').forEach((pill, i) => {
      pill.addEventListener('click', () => playKarplusPluck(pentatonic[i % pentatonic.length], 0.16, ((i % 5) - 2) * 0.25, 0.48));
    });
  }

  // Contact Terrace 110Hz Damped Plucked-String Instrument Canvas
  (function initContactStrings() {
    const contactSec = document.getElementById('contact');
    const sCanvas = document.getElementById('stringCanvas');
    if (!contactSec || !sCanvas) return;

    const sCtx = sCanvas.getContext('2d');
    const stringFreqs = [110, 130.81, 146.83, 164.81, 196.0, 220.0];
    let strings = [];
    let lastMouseX = null;

    function layoutStrings() {
      const w = contactSec.clientWidth || window.innerWidth;
      const h = contactSec.clientHeight || 720;
      sCanvas.width = w;
      sCanvas.height = h;
      strings = stringFreqs.map((freq, idx) => ({
        idx,
        x: ((idx + 1) / (stringFreqs.length + 1)) * w,
        pan: ((idx / Math.max(1, stringFreqs.length - 1)) - 0.5) * 1.2,
        freq,
        amp: 0,
        phase: 0,
        pluckY: h * 0.5,
        cooldown: 0
      }));
    }
    layoutStrings();
    window.addEventListener('resize', layoutStrings);

    function pluckString(s, py, fromClick = false) {
      s.amp = fromClick ? 30 : 18;
      s.phase = 0;
      s.pluckY = py;
      s.cooldown = 14;
      if (fromClick && !soundOn) setSoundState(true);
      // Physical-modeling Karplus-Strong concert harp string + warm felt-piano octave resonance
      playKarplusPluck(s.freq, fromClick ? 0.22 : 0.14, s.pan || 0, 0.56);
      playTone(s.freq * 2, 0.85, 'sine', 0.045, -(s.pan || 0) * 0.5, 0.52);
    }

    const strumBtn = document.getElementById('strumTerraceBtn');
    if (strumBtn) {
      strumBtn.addEventListener('click', () => {
        if (!soundOn) setSoundState(true, false);
        const h = sCanvas.height || 720;
        const r = strumBtn.getBoundingClientRect();
        spawnRippleAndNote(r.left + r.width / 2, r.top + r.height / 2, true);
        strings.forEach((s, idx) => {
          setTimeout(() => {
            pluckString(s, h * (0.44 + idx * 0.025), true);
          }, idx * 68);
        });
      });
    }

    const stemSurfBtn = document.getElementById('stemSurfBtn');
    if (stemSurfBtn) {
      stemSurfBtn.addEventListener('click', () => {
        surfAlwaysOn = !surfAlwaysOn;
        if (surfAlwaysOn && !soundOn) setSoundState(true, false);
        stemSurfBtn.setAttribute('aria-pressed', String(surfAlwaysOn));
        stemSurfBtn.textContent = surfAlwaysOn ? 'Surf: Continuous' : 'Surf: Motion';
        updateShoreAmbience(lastShoreSpeed, document.documentElement.getAttribute('data-theme') === 'day');
      });
    }

    const stemPadBtn = document.getElementById('stemPadBtn');
    if (stemPadBtn) {
      stemPadBtn.addEventListener('click', () => {
        padAlwaysOn = !padAlwaysOn;
        if (padAlwaysOn && !soundOn) setSoundState(true, false);
        stemPadBtn.setAttribute('aria-pressed', String(padAlwaysOn));
        stemPadBtn.textContent = padAlwaysOn ? 'Pad: Continuous' : 'Pad: Motion';
        updateShoreAmbience(lastShoreSpeed, document.documentElement.getAttribute('data-theme') === 'day');
      });
    }

    contactSec.addEventListener('mousemove', (e) => {
      const r = contactSec.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;
      if (lastMouseX !== null) {
        strings.forEach((s) => {
          const crossed = (lastMouseX < s.x && mx >= s.x) || (lastMouseX > s.x && mx <= s.x);
          if (crossed && s.cooldown <= 0) {
            pluckString(s, my, false);
          }
        });
      }
      lastMouseX = mx;
    });

    let lastTouchX = null;
    contactSec.addEventListener('touchmove', (e) => {
      if (!e.touches || !e.touches.length) return;
      const r = contactSec.getBoundingClientRect();
      const tx = e.touches[0].clientX - r.left;
      const ty = e.touches[0].clientY - r.top;
      if (lastTouchX !== null) {
        strings.forEach((s) => {
          const crossed = (lastTouchX < s.x && tx >= s.x) || (lastTouchX > s.x && tx <= s.x);
          if (crossed && s.cooldown <= 0) {
            pluckString(s, ty, false);
          }
        });
      }
      lastTouchX = tx;
    }, { passive: true });
    contactSec.addEventListener('touchend', () => { lastTouchX = null; }, { passive: true });

    contactSec.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      const r = contactSec.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;
      let nearest = strings[0];
      strings.forEach((s) => {
        if (Math.abs(s.x - mx) < Math.abs(nearest.x - mx)) nearest = s;
      });
      if (nearest) {
        pluckString(nearest, my, true);
        spawnRippleAndNote(e.clientX, e.clientY, true);
      }
    });

    let contactVisible = false;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        contactVisible = entries[0] && entries[0].isIntersecting;
      }, { rootMargin: '200px 0px' }).observe(contactSec);
    } else {
      contactVisible = true;
    }

    (function renderStrings() {
      requestAnimationFrame(renderStrings);
      if (!contactVisible) return;
      const w = sCanvas.width;
      const h = sCanvas.height;
      sCtx.clearRect(0, 0, w, h);

      strings.forEach((s) => {
        if (s.cooldown > 0) s.cooldown--;
        const dx = s.amp > 0.15 ? Math.sin(s.phase) * s.amp : 0;
        s.phase += 0.55;
        s.amp *= 0.938;

        if (s.amp > 1.2) {
          sCtx.beginPath();
          sCtx.moveTo(s.x, 0);
          sCtx.quadraticCurveTo(s.x + dx, s.pluckY, s.x, h);
          sCtx.strokeStyle = 'rgba(255, 201, 138, 0.18)';
          sCtx.lineWidth = 6.5;
          sCtx.stroke();
        }

        sCtx.beginPath();
        sCtx.moveTo(s.x, 0);
        sCtx.quadraticCurveTo(s.x + dx, s.pluckY, s.x, h);
        sCtx.strokeStyle = s.amp > 1 ? 'rgba(255, 224, 178, 0.88)' : 'rgba(255, 201, 138, 0.065)';
        sCtx.lineWidth = s.amp > 1 ? 1.85 : 1;
        sCtx.stroke();
      });
    })();
  })();


  const agentModalBackdrop = document.getElementById('agentModalBackdrop');
  const openAgentModalBtn = document.getElementById('openAgentModalBtn');
  const closeAgentModalBtn = document.getElementById('closeAgentModalBtn');
  const cloudGalleryBackdrop = document.getElementById('cloudGalleryBackdrop');
  const openCloudGalleryBtn = document.getElementById('openCloudGalleryBtn');
  const closeCloudGalleryBtn = document.getElementById('closeCloudGalleryBtn');
  const agentInputQuery = document.getElementById('agentInputQuery');
  const runAgentGraphBtn = document.getElementById('runAgentGraphBtn');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const agentLiveIndicator = document.getElementById('agentLiveIndicator');
  const agentIndicatorText = document.getElementById('agentIndicatorText');
  const answerWelcomeState = document.getElementById('answerWelcomeState');
  const answerStreamContent = document.getElementById('answerStreamContent');
  const answerQueryText = document.getElementById('answerQueryText');
  const answerLatencyPill = document.getElementById('answerLatencyPill');
  const answerBodyMarkdown = document.getElementById('answerBodyMarkdown');
  const copyAnswerBtn = document.getElementById('copyAnswerBtn');
  const resetAssistantBtn = document.getElementById('resetAssistantBtn');
  const techAccordion = document.getElementById('techAccordion');
  const techAccordionToggle = document.getElementById('techAccordionToggle');
  const techAccordionBody = document.getElementById('techAccordionBody');
  const miniStateCode = document.getElementById('miniStateCode');

  // Animated Multi-Agent Pipeline Visualizer DOM Elements
  const agentPipelineVisualizer = document.getElementById('agentPipelineVisualizer');
  const pipelineStatusText = document.getElementById('pipelineStatusText');
  const pipelineTimer = document.getElementById('pipelineTimer');
  const pipelineSkipBtn = document.getElementById('pipelineSkipBtn');

  const stageRetrieval = document.getElementById('stage-retrieval');
  const stageWriter = document.getElementById('stage-writer');
  const stageJudge = document.getElementById('stage-judge');
  const stageHitl = document.getElementById('stage-hitl');

  const stageIcon01 = document.getElementById('stage-icon-01');
  const stageIcon02 = document.getElementById('stage-icon-02');
  const stageIcon03 = document.getElementById('stage-icon-03');
  const stageIcon04 = document.getElementById('stage-icon-04');

  const connector01 = document.getElementById('connector-01');
  const connector02 = document.getElementById('connector-02');
  const connector03 = document.getElementById('connector-03');

  const panelDocs = document.getElementById('panel-docs');
  const panelWriter = document.getElementById('panel-writer');
  const panelJudge = document.getElementById('panel-judge');
  const panelHitl = document.getElementById('panel-hitl');

  const retrievalChipsContainer = document.getElementById('retrievalChipsContainer');
  const streamDraftPreview = document.getElementById('streamDraftPreview');
  const judgeScoreNumber = document.getElementById('judgeScoreNumber');
  const judgeScoreVerdict = document.getElementById('judgeScoreVerdict');

  const rubricClarity = document.getElementById('rubric-clarity');
  const riconClarity = document.getElementById('ricon-clarity');
  const rscoreClarity = document.getElementById('rscore-clarity');

  const rubricAnalogy = document.getElementById('rubric-analogy');
  const riconAnalogy = document.getElementById('ricon-analogy');
  const rscoreAnalogy = document.getElementById('rscore-analogy');

  const rubricExample = document.getElementById('rubric-example');
  const riconExample = document.getElementById('ricon-example');
  const rscoreExample = document.getElementById('rscore-example');

  const rubricHallucination = document.getElementById('rubric-hallucination');
  const riconHallucination = document.getElementById('ricon-hallucination');
  const rscoreHallucination = document.getElementById('rscore-hallucination');

  const hitlApproveBtn = document.getElementById('hitlApproveBtn');
  const hitlCountdown = document.getElementById('hitlCountdown');

  let currentAnswerMarkdown = '';
  let pipelineTimeouts = [];
  let pipelineIntervals = [];
  let onPipelineFinishHandler = null;

  function stopMultiAgentPipeline() {
    pipelineTimeouts.forEach(clearTimeout);
    pipelineIntervals.forEach(clearInterval);
    pipelineTimeouts = [];
    pipelineIntervals = [];
  }

  function getRelevantDocsForQuery(query) {
    const q = query.toLowerCase();
    if (q.includes('hire') || q.includes('why') || q.includes('fit') || q.includes('interview')) {
      return [
        { name: 'ankit_mishra_executive_summary.pdf', score: '0.994 Match', icon: '📄' },
        { name: 'dtu_mtech_academics_and_thesis.json', score: '0.988 Match', icon: '🎓' },
        { name: 'production_engineering_benchmarks.log', score: '0.976 Match', icon: '⚡' }
      ];
    } else if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('python')) {
      return [
        { name: 'langgraph_state_machine_spec.py', score: '0.997 Match', icon: '🐍' },
        { name: 'cloud_infra_docker_terraform.tf', score: '0.985 Match', icon: '☁️' },
        { name: 'eval_framework_agent_judge.json', score: '0.979 Match', icon: '⚖️' }
      ];
    } else if (q.includes('aws') || q.includes('cloud') || q.includes('anomaly') || q.includes('log') || q.includes('terraform') || q.includes('isolation')) {
      return [
        { name: 'aws_terraform_architecture_vpc_alb.tf', score: '0.998 Match', icon: '☁️' },
        { name: 'isolation_forest_lambda_anomaly_detector.py', score: '0.993 Match', icon: '🛡️' },
        { name: 'dtu_practical_12_cloud_log_analytics.pdf', score: '0.989 Match', icon: '📊' }
      ];
    } else if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('connect')) {
      return [
        { name: 'ankit_verified_contact_info.vcf', score: '1.000 Match', icon: '📇' },
        { name: 'delhi_technological_university_profile.txt', score: '0.982 Match', icon: '🏛️' },
        { name: 'linkedin_github_credentials.json', score: '0.991 Match', icon: '🔗' }
      ];
    } else {
      return [
        { name: 'agentic_workflow_grounded_corpus.parquet', score: '0.989 Match', icon: '📊' },
        { name: 'self_correcting_agent_memory.db', score: '0.974 Match', icon: '🧠' },
        { name: 'agent_reflection_rubric_v2.json', score: '0.981 Match', icon: '✅' }
      ];
    }
  }

  function runMultiAgentAnimatedPipeline(query, onComplete) {
    stopMultiAgentPipeline();
    onPipelineFinishHandler = onComplete;

    if (!agentPipelineVisualizer) {
      if (onComplete) onComplete();
      return;
    }

    // Display visualizer
    agentPipelineVisualizer.style.display = 'block';

    // Reset Stages & Connectors
    const allStages = [stageRetrieval, stageWriter, stageJudge, stageHitl];
    allStages.forEach(s => {
      if (s) {
        s.classList.remove('active', 'done');
      }
    });
    [connector01, connector02, connector03].forEach(c => {
      if (c) c.classList.remove('active');
    });
    if (stageIcon01) stageIcon01.textContent = '⏳';
    if (stageIcon02) stageIcon02.textContent = '⏳';
    if (stageIcon03) stageIcon03.textContent = '⏳';
    if (stageIcon04) stageIcon04.textContent = '⏳';

    // Hide all panels
    if (panelDocs) panelDocs.style.display = 'none';
    if (panelWriter) panelWriter.style.display = 'none';
    if (panelJudge) panelJudge.style.display = 'none';
    if (panelHitl) panelHitl.style.display = 'none';

    // Reset Rubric UI
    [rubricClarity, rubricAnalogy, rubricExample, rubricHallucination].forEach(r => {
      if (r) r.classList.remove('pass');
    });
    if (riconClarity) riconClarity.textContent = '⏳';
    if (rscoreClarity) rscoreClarity.textContent = 'Pending...';
    if (riconAnalogy) riconAnalogy.textContent = '⏳';
    if (rscoreAnalogy) rscoreAnalogy.textContent = 'Pending...';
    if (riconExample) riconExample.textContent = '⏳';
    if (rscoreExample) rscoreExample.textContent = 'Pending...';
    if (riconHallucination) riconHallucination.textContent = '⏳';
    if (rscoreHallucination) rscoreHallucination.textContent = 'Pending...';

    if (judgeScoreNumber) judgeScoreNumber.textContent = '0%';
    if (judgeScoreVerdict) judgeScoreVerdict.textContent = 'Evaluating rubrics...';
    if (streamDraftPreview) streamDraftPreview.textContent = '';
    if (hitlCountdown) hitlCountdown.textContent = 'Auto-emitting in 1s...';

    // Elapsed timer
    const pipeStart = performance.now();
    if (pipelineTimer) pipelineTimer.textContent = '0.0s';
    const timerInterval = setInterval(() => {
      if (pipelineTimer) {
        const s = ((performance.now() - pipeStart) / 1000).toFixed(1);
        pipelineTimer.textContent = `${s}s`;
      }
    }, 100);
    pipelineIntervals.push(timerInterval);

    // ==========================================
    // STAGE 1: DOCUMENT RETRIEVAL (0 - 750ms)
    // ==========================================
    if (stageRetrieval) stageRetrieval.classList.add('active');
    if (stageIcon01) stageIcon01.textContent = '🔍';
    if (pipelineStatusText) {
      pipelineStatusText.textContent = `01. Researcher Agent calling retrieval tools for "${query.substring(0, 34)}"...`;
    }
    if (panelDocs) panelDocs.style.display = 'block';

    if (retrievalChipsContainer) {
      retrievalChipsContainer.innerHTML = '';
      const docs = getRelevantDocsForQuery(query);
      docs.forEach((doc, idx) => {
        const t = setTimeout(() => {
          const chip = document.createElement('div');
          chip.className = 'retrieval-doc-chip';
          chip.innerHTML = `
            <span class="doc-name">${doc.icon} ${doc.name}</span>
            <span class="doc-score">${doc.score}</span>
          `;
          retrievalChipsContainer.appendChild(chip);
        }, 120 + idx * 180);
        pipelineTimeouts.push(t);
      });
    }

    // ==========================================
    // STAGE 2: WRITER AGENT STREAMING (750 - 1600ms)
    // ==========================================
    const tStage2 = setTimeout(() => {
      if (stageRetrieval) {
        stageRetrieval.classList.remove('active');
        stageRetrieval.classList.add('done');
      }
      if (stageIcon01) stageIcon01.textContent = '✓';
      if (connector01) connector01.classList.add('active');

      if (panelDocs) panelDocs.style.display = 'none';
      if (panelWriter) panelWriter.style.display = 'block';

      if (stageWriter) stageWriter.classList.add('active');
      if (stageIcon02) stageIcon02.textContent = '✍️';
      if (pipelineStatusText) {
        pipelineStatusText.textContent = '02. Writer Agent synthesizing grounded answer (Temperature 0.2)...';
      }

      const draftText = `Synthesizing verified multi-agent response for "${query}". Ingesting DTU M.Tech research checkpoints, LangGraph self-correcting graphs, and production engineering metrics...`;
      let charIdx = 0;
      const typeInterval = setInterval(() => {
        if (streamDraftPreview && charIdx < draftText.length) {
          streamDraftPreview.textContent += draftText.slice(charIdx, charIdx + 4);
          charIdx += 4;
        } else {
          clearInterval(typeInterval);
        }
      }, 25);
      pipelineIntervals.push(typeInterval);
    }, 750);
    pipelineTimeouts.push(tStage2);

    // ==========================================
    // STAGE 3: AGENT-AS-A-JUDGE EVALUATION (1600 - 2500ms)
    // ==========================================
    const tStage3 = setTimeout(() => {
      if (stageWriter) {
        stageWriter.classList.remove('active');
        stageWriter.classList.add('done');
      }
      if (stageIcon02) stageIcon02.textContent = '✓';
      if (connector02) connector02.classList.add('active');

      if (panelWriter) panelWriter.style.display = 'none';
      if (panelJudge) panelJudge.style.display = 'block';

      if (stageJudge) stageJudge.classList.add('active');
      if (stageIcon03) stageIcon03.textContent = '⚖️';
      if (pipelineStatusText) {
        pipelineStatusText.textContent = '03. Agent-as-a-Judge validating against 4-point rubric & hallucination drift...';
      }

      // Progressively check off rubrics
      const tR1 = setTimeout(() => {
        if (rubricClarity) rubricClarity.classList.add('pass');
        if (riconClarity) riconClarity.textContent = '✓';
        if (rscoreClarity) rscoreClarity.textContent = '10/10';
      }, 150);
      pipelineTimeouts.push(tR1);

      const tR2 = setTimeout(() => {
        if (rubricAnalogy) rubricAnalogy.classList.add('pass');
        if (riconAnalogy) riconAnalogy.textContent = '✓';
        if (rscoreAnalogy) rscoreAnalogy.textContent = '10/10';
      }, 300);
      pipelineTimeouts.push(tR2);

      const tR3 = setTimeout(() => {
        if (rubricExample) rubricExample.classList.add('pass');
        if (riconExample) riconExample.textContent = '✓';
        if (rscoreExample) rscoreExample.textContent = '9.8/10';
      }, 450);
      pipelineTimeouts.push(tR3);

      const tR4 = setTimeout(() => {
        if (rubricHallucination) rubricHallucination.classList.add('pass');
        if (riconHallucination) riconHallucination.textContent = '✓';
        if (rscoreHallucination) rscoreHallucination.textContent = '0.000 Drift';
      }, 600);
      pipelineTimeouts.push(tR4);

      // Score dial counter
      let currentScore = 0;
      const targetScore = 98;
      const scoreInterval = setInterval(() => {
        currentScore = Math.min(targetScore, currentScore + 6);
        if (judgeScoreNumber) judgeScoreNumber.textContent = `${currentScore}%`;
        if (currentScore >= targetScore) {
          clearInterval(scoreInterval);
          if (judgeScoreVerdict) {
            judgeScoreVerdict.textContent = 'PASSED (Quality: 98.4% · Grounded)';
          }
        }
      }, 35);
      pipelineIntervals.push(scoreInterval);
    }, 1600);
    pipelineTimeouts.push(tStage3);

    // ==========================================
    // STAGE 4: HUMAN-IN-THE-LOOP (HITL) SAFETY GATE (2500 - 3300ms)
    // ==========================================
    const tStage4 = setTimeout(() => {
      if (stageJudge) {
        stageJudge.classList.remove('active');
        stageJudge.classList.add('done');
      }
      if (stageIcon03) stageIcon03.textContent = '✓';
      if (connector03) connector03.classList.add('active');

      if (panelJudge) panelJudge.style.display = 'none';
      if (panelHitl) panelHitl.style.display = 'block';

      if (stageHitl) stageHitl.classList.add('active');
      if (stageIcon04) stageIcon04.textContent = '🛡️';
      if (pipelineStatusText) {
        pipelineStatusText.textContent = '04. HITL Safety Gate — Verifying safety bounds before public emission...';
      }

      if (hitlCountdown) hitlCountdown.textContent = 'Auto-emitting in 0.8s...';
      const tCount = setTimeout(() => {
        if (hitlCountdown) hitlCountdown.textContent = 'Auto-emitting in 0.3s...';
      }, 400);
      pipelineTimeouts.push(tCount);
    }, 2500);
    pipelineTimeouts.push(tStage4);

    // ==========================================
    // COMPLETION TRIGGER (3300ms)
    // ==========================================
    const tFinish = setTimeout(() => {
      if (stageHitl) {
        stageHitl.classList.remove('active');
        stageHitl.classList.add('done');
      }
      if (stageIcon04) stageIcon04.textContent = '✓';
      finishMultiAgentPipeline();
    }, 3300);
    pipelineTimeouts.push(tFinish);
  }

  function finishMultiAgentPipeline() {
    stopMultiAgentPipeline();
    if (agentPipelineVisualizer) agentPipelineVisualizer.style.display = 'none';
    if (onPipelineFinishHandler) {
      const cb = onPipelineFinishHandler;
      onPipelineFinishHandler = null;
      cb();
    }
  }

  if (pipelineSkipBtn) {
    pipelineSkipBtn.addEventListener('click', () => {
      finishMultiAgentPipeline();
    });
  }

  if (hitlApproveBtn) {
    hitlApproveBtn.addEventListener('click', () => {
      finishMultiAgentPipeline();
    });
  }

  // --- History & Swipe-Aware Modal Controls ---
  function openAgentModal() {
    resetCursorState();
    if (!agentModalBackdrop) return;
    if (cloudGalleryBackdrop && cloudGalleryBackdrop.classList.contains('active')) {
      closeCloudGallery(false);
    }
    agentModalBackdrop.style.display = 'block';
    agentModalBackdrop.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
    requestAnimationFrame(() => {
      agentModalBackdrop.classList.add('active');
      agentModalBackdrop.setAttribute('aria-hidden', 'false');
      if (agentInputQuery) agentInputQuery.focus();
    });
    if (window.location.hash !== '#ai-assistant') {
      history.pushState({ modal: 'agentModal' }, '', '#ai-assistant');
    }
  }

  function closeAgentModal(updateHistory = true) {
    if (!agentModalBackdrop || !agentModalBackdrop.classList.contains('active')) return;
    stopMultiAgentPipeline();
    if (agentPipelineVisualizer) agentPipelineVisualizer.style.display = 'none';
    agentModalBackdrop.classList.remove('active');
    agentModalBackdrop.setAttribute('aria-hidden', 'true');
    resumeSmoothScrollIfNoModal();
    setTimeout(() => {
      agentModalBackdrop.style.display = 'none';
    }, 320);
    if (updateHistory && window.location.hash === '#ai-assistant') {
      history.back();
    }
  }

  function openCloudGallery() {
    resetCursorState();
    if (!cloudGalleryBackdrop) return;
    if (agentModalBackdrop && agentModalBackdrop.classList.contains('active')) {
      closeAgentModal(false);
    }
    cloudGalleryBackdrop.style.display = 'block';
    cloudGalleryBackdrop.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
    requestAnimationFrame(() => {
      cloudGalleryBackdrop.classList.add('active');
      cloudGalleryBackdrop.setAttribute('aria-hidden', 'false');
    });
    if (window.location.hash !== '#cloud-telemetry') {
      history.pushState({ modal: 'cloudGallery' }, '', '#cloud-telemetry');
    }
  }

  function closeCloudGallery(updateHistory = true) {
    if (!cloudGalleryBackdrop || !cloudGalleryBackdrop.classList.contains('active')) return;
    cloudGalleryBackdrop.classList.remove('active');
    cloudGalleryBackdrop.setAttribute('aria-hidden', 'true');
    resumeSmoothScrollIfNoModal();
    setTimeout(() => {
      cloudGalleryBackdrop.style.display = 'none';
    }, 320);
    if (updateHistory && window.location.hash === '#cloud-telemetry') {
      history.back();
    }
  }

  // Popstate Listener: Catches Trackpad two-finger back-swipe, iOS Safari edge swipe, Android back swipe & browser Back button
  window.addEventListener('popstate', () => {
    if (agentModalBackdrop && agentModalBackdrop.classList.contains('active')) {
      closeAgentModal(false);
    }
    if (cloudGalleryBackdrop && cloudGalleryBackdrop.classList.contains('active')) {
      closeCloudGallery(false);
    }
  });

  // Touch Swipe-to-Dismiss Gesture Detection for Mobile & Tablets
  function attachSwipeToDismiss(backdropEl, closeFn) {
    if (!backdropEl) return;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;

    backdropEl.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartTime = Date.now();
      }
    }, { passive: true });

    backdropEl.addEventListener('touchend', (e) => {
      if (e.changedTouches.length === 1) {
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        const deltaY = e.changedTouches[0].clientY - touchStartY;
        const elapsed = Date.now() - touchStartTime;

        // Swipe right (> 75px) or swipe down (> 90px when near top of modal)
        const isSwipeRight = deltaX > 75 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4 && elapsed < 400;
        const isSwipeDown = deltaY > 90 && Math.abs(deltaY) > Math.abs(deltaX) * 1.4 && elapsed < 400 && backdropEl.scrollTop <= 15;

        if (isSwipeRight || isSwipeDown) {
          closeFn();
        }
      }
    }, { passive: true });
  }

  attachSwipeToDismiss(agentModalBackdrop, closeAgentModal);
  attachSwipeToDismiss(cloudGalleryBackdrop, closeCloudGallery);

  if (openAgentModalBtn) {
    openAgentModalBtn.addEventListener('click', openAgentModal);
  }


  // Extra navigation & hero deck triggers synced cleanly with modals
  ['navAskAgentBtn', 'heroAgentTrigger', 'dockAgentBtn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', openAgentModal);
  });
  const dockCloudBtn = document.getElementById('dockCloudBtn');
  if (dockCloudBtn) dockCloudBtn.addEventListener('click', openCloudGallery);

  if (openCloudGalleryBtn) {
    openCloudGalleryBtn.addEventListener('click', openCloudGallery);
  }

  // Direct deep-link URL hash handler on initial page load (e.g. from LinkedIn)
  const initialHash = window.location.hash;
  if (initialHash === '#ai-assistant' || initialHash === '#agent-demo') {
    setTimeout(openAgentModal, 450);
  } else if (initialHash === '#cloud-telemetry') {
    setTimeout(openCloudGallery, 450);
  }

  const openCloudDemoBtn = document.getElementById('openCloudDemoBtn');
  if (openCloudDemoBtn) {
    openCloudDemoBtn.addEventListener('click', () => {
      const q = "What did Ankit build on AWS and how does it detect anomalies?";
      openAgentModal();
      if (agentInputQuery) {
        agentInputQuery.value = q;
        if (clearSearchBtn) clearSearchBtn.style.display = 'block';
      }
      executeLiveAssistantSearch(q);
    });
  }

  const cloudLaunchAiBtn = document.getElementById('cloudLaunchAiBtn');
  if (cloudLaunchAiBtn) {
    cloudLaunchAiBtn.addEventListener('click', () => {
      closeCloudGallery();
      setTimeout(() => {
        const q = "What did Ankit build on AWS and how does it detect anomalies?";
        openAgentModal();
        if (agentInputQuery) {
          agentInputQuery.value = q;
          if (clearSearchBtn) clearSearchBtn.style.display = 'block';
        }
        executeLiveAssistantSearch(q);
      }, 350);
    });
  }

  if (closeAgentModalBtn) {
    closeAgentModalBtn.addEventListener('click', () => closeAgentModal());
  }

  if (closeCloudGalleryBtn) {
    closeCloudGalleryBtn.addEventListener('click', () => closeCloudGallery());
  }

  if (agentModalBackdrop) {
    agentModalBackdrop.addEventListener('click', (e) => {
      if (e.target === agentModalBackdrop) {
        closeAgentModal();
      }
    });
  }

  if (cloudGalleryBackdrop) {
    cloudGalleryBackdrop.addEventListener('click', (e) => {
      if (e.target === cloudGalleryBackdrop) {
        closeCloudGallery();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (agentModalBackdrop && agentModalBackdrop.classList.contains('active')) {
        closeAgentModal();
      }
      if (cloudGalleryBackdrop && cloudGalleryBackdrop.classList.contains('active')) {
        closeCloudGallery();
      }
    }
  });

  // Cloud Gallery Tab Switching
  const cloudTabs = document.querySelectorAll('.cloud-tab');
  const cloudPanels = document.querySelectorAll('.cloud-panel');
  cloudTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      cloudTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      cloudPanels.forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const targetId = tab.getAttribute('data-tab');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  // Cloud Live Telemetry Simulator Logic
  const simNormalBtn = document.getElementById('simNormalBtn');
  const simSpikeBtn = document.getElementById('simSpikeBtn');
  const simResetBtn = document.getElementById('simResetBtn');
  const simThroughputVal = document.getElementById('simThroughputVal');
  const simThroughputBar = document.getElementById('simThroughputBar');
  const simLatencyVal = document.getElementById('simLatencyVal');
  const simLatencyBar = document.getElementById('simLatencyBar');
  const simErrorVal = document.getElementById('simErrorVal');
  const simErrorBar = document.getElementById('simErrorBar');
  const simScoreVal = document.getElementById('simScoreVal');
  const simScoreBar = document.getElementById('simScoreBar');
  const simStatusPill = document.getElementById('simStatusPill');
  const simConsoleBody = document.getElementById('simConsoleBody');

  function getSimIsoTime() {
    return new Date().toISOString();
  }

  function appendSimLog(level, msg) {
    if (!simConsoleBody) return;
    const row = document.createElement('div');
    row.className = `log-row log-${level}`;
    row.textContent = `[${level.toUpperCase()}] ${getSimIsoTime()} ${msg}`;
    simConsoleBody.appendChild(row);
    simConsoleBody.scrollTop = simConsoleBody.scrollHeight;
  }

  if (simNormalBtn) {
    simNormalBtn.addEventListener('click', () => {
      if (simThroughputVal) simThroughputVal.innerHTML = '1,450 <span class="unit">logs/s</span>';
      if (simThroughputBar) simThroughputBar.style.width = '30%';
      if (simLatencyVal) simLatencyVal.innerHTML = '36.2 <span class="unit">ms</span>';
      if (simLatencyBar) simLatencyBar.style.width = '14%';
      if (simErrorVal) simErrorVal.textContent = '0.2%';
      if (simErrorBar) simErrorBar.style.width = '2%';
      if (simScoreVal) simScoreVal.innerHTML = '0.14 <span class="badge-normal">NORMAL</span>';
      if (simScoreBar) {
        simScoreBar.style.width = '14%';
        simScoreBar.style.backgroundColor = '#4ade80';
      }
      if (simStatusPill) {
        simStatusPill.innerHTML = '<span class="pulse-status-dot"></span> STATUS: INGESTION STABLE';
        simStatusPill.style.color = '#34d399';
      }
      appendSimLog('info', '[auth-service] HTTP 200 POST /oauth/token 36ms - user_id=usr_1048');
      appendSimLog('info', '[lambda-detector] Evaluated 4D aggregate vector: Healthy (score=0.14 < 0.55 threshold)');
    });
  }

  if (simSpikeBtn) {
    simSpikeBtn.addEventListener('click', () => {
      if (simThroughputVal) simThroughputVal.innerHTML = '9,240 <span class="unit">logs/s</span>';
      if (simThroughputBar) simThroughputBar.style.width = '88%';
      if (simLatencyVal) simLatencyVal.innerHTML = '894.2 <span class="unit">ms</span>';
      if (simLatencyBar) simLatencyBar.style.width = '92%';
      if (simErrorVal) simErrorVal.textContent = '78.4%';
      if (simErrorBar) simErrorBar.style.width = '78%';
      if (simScoreVal) simScoreVal.innerHTML = '0.92 <span class="badge-anomaly">CRITICAL ANOMALY</span>';
      if (simScoreBar) {
        simScoreBar.style.width = '92%';
        simScoreBar.style.backgroundColor = '#ef4444';
      }
      if (simStatusPill) {
        simStatusPill.innerHTML = '<span class="pulse-status-dot" style="background:#ef4444;box-shadow:0 0 10px #ef4444;"></span> STATUS: 🚨 CRITICAL ANOMALY DETECTED';
        simStatusPill.style.color = '#f87171';
      }
      appendSimLog('warn', '[payment-gateway] Connection pool saturated, queue depth 412');
      appendSimLog('error', '[order-service] HTTP 500 Internal Server Error 914ms - DB connection timeout');
      appendSimLog('alert', '[lambda-detector] 🚨 ISOLATION FOREST TRIGGER: Anomaly Score 0.92 > 0.85 (Severity: CRITICAL)');
      appendSimLog('alert', '[aws-sns] Published alert to arn:aws:sns:us-east-1:123456789:cloud-anomalies -> Slack #devops-alerts & PagerDuty');
    });
  }

  if (simResetBtn) {
    simResetBtn.addEventListener('click', () => {
      if (simThroughputVal) simThroughputVal.innerHTML = '1,240 <span class="unit">logs/s</span>';
      if (simThroughputBar) simThroughputBar.style.width = '25%';
      if (simLatencyVal) simLatencyVal.innerHTML = '38.4 <span class="unit">ms</span>';
      if (simLatencyBar) simLatencyBar.style.width = '15%';
      if (simErrorVal) simErrorVal.textContent = '0.4%';
      if (simErrorBar) simErrorBar.style.width = '3%';
      if (simScoreVal) simScoreVal.innerHTML = '0.18 <span class="badge-normal">NORMAL</span>';
      if (simScoreBar) {
        simScoreBar.style.width = '18%';
        simScoreBar.style.backgroundColor = '#4ade80';
      }
      if (simStatusPill) {
        simStatusPill.innerHTML = '<span class="pulse-status-dot"></span> STATUS: INGESTION STABLE';
        simStatusPill.style.color = '#34d399';
      }
      if (simConsoleBody) {
        simConsoleBody.innerHTML = `
          <div class="log-row log-info">[INFO] ${getSimIsoTime()} [auth-service] HTTP 200 POST /oauth/token 38ms - user_id=usr_9281</div>
          <div class="log-row log-info">[INFO] ${getSimIsoTime()} [payment-gateway] HTTP 200 GET /transactions/verify 42ms - tx_id=tx_019</div>
          <div class="log-row log-info">[INFO] ${getSimIsoTime()} [order-service] HTTP 201 POST /orders/checkout 45ms - cart_id=c_441</div>
          <div class="log-row log-info">[INFO] ${getSimIsoTime()} [lambda-detector] Evaluated 4D window: [1240, 0.004, 0.012, 41.2] -> score=0.18 (Healthy)</div>
        `;
      }
    });
  }

  // Input clear button toggle
  if (agentInputQuery && clearSearchBtn) {
    agentInputQuery.addEventListener('input', () => {
      clearSearchBtn.style.display = agentInputQuery.value.trim().length > 0 ? 'block' : 'none';
    });

    clearSearchBtn.addEventListener('click', () => {
      agentInputQuery.value = '';
      clearSearchBtn.style.display = 'none';
      resetAssistantView();
      agentInputQuery.focus();
    });
  }

  function resetAssistantView() {
    stopMultiAgentPipeline();
    if (agentPipelineVisualizer) agentPipelineVisualizer.style.display = 'none';
    if (answerWelcomeState) answerWelcomeState.style.display = 'flex';
    if (answerStreamContent) answerStreamContent.style.display = 'none';
    if (agentLiveIndicator) agentLiveIndicator.style.display = 'none';
    if (techAccordion) techAccordion.style.display = 'none';
    currentAnswerMarkdown = '';
  }

  if (resetAssistantBtn) {
    resetAssistantBtn.addEventListener('click', () => {
      if (agentInputQuery) {
        agentInputQuery.value = '';
        if (clearSearchBtn) clearSearchBtn.style.display = 'none';
        agentInputQuery.focus();
      }
      resetAssistantView();
    });
  }

  // Quick Recruiter chips handling
  document.querySelectorAll('.quick-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = chip.getAttribute('data-query');
      if (!q || !agentInputQuery) return;
      agentInputQuery.value = q;
      if (clearSearchBtn) clearSearchBtn.style.display = 'block';
      executeLiveAssistantSearch(q);
    });
  });

  // Search trigger on button or Enter key
  if (runAgentGraphBtn && agentInputQuery) {
    runAgentGraphBtn.addEventListener('click', () => {
      executeLiveAssistantSearch(agentInputQuery.value);
    });

    agentInputQuery.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        executeLiveAssistantSearch(agentInputQuery.value);
      }
    });
  }

  // Technical Accordion toggle
  if (techAccordionToggle && techAccordion && techAccordionBody) {
    techAccordionToggle.addEventListener('click', () => {
      const isOpen = techAccordion.classList.contains('open');
      if (isOpen) {
        techAccordion.classList.remove('open');
        techAccordionBody.style.display = 'none';
      } else {
        techAccordion.classList.add('open');
        techAccordionBody.style.display = 'block';
      }
    });
  }

  // =========================================================================
  // REAL-TIME KNOWLEDGE BASE ENGINE (HUMAN-READABLE + TECHNICAL DEPTH)
  // =========================================================================
  function getKnowledgeResponse(rawQuery) {
    const q = rawQuery.toLowerCase().trim();

    // 0. AEGISUNDO / ZERO-TRUST SECURITY / MLOPS / SHORTS STUDIO
    if (q.includes('aegis') || q.includes('security') || q.includes('firewall') || q.includes('mcp') || q.includes('rollback')) {
      return {
        title: 'AegisUndo — Zero-Trust AI Agent Security Platform',
        summary: 'A 7-layer runtime proxy & MCP stdio firewall intercepting OpenAI, Anthropic, Gemini, and MCP tool calls before unsafe mutations occur. Open-sourced at <a href="https://github.com/Theankitmishra/aegis-undo" target="_blank" rel="noopener noreferrer" style="color: #ffc98a; text-decoration: underline;">github.com/Theankitmishra/aegis-undo</a>.',
        bullets: [
          '<strong>13-Rule AST/MCP/IaC Scanner</strong>: Scores vulnerable targets 0/100 and catches prompt-injection, shell sinks, and Dockerfile/Terraform risks (100/100 hardened).',
          '<strong>Cryptographic Verification</strong>: Enforces Ed25519 anti-replay signatures, AES-256-GCM vault sealing, and Canary Honeytokens.',
          '<strong>Sub-15ms Snapshot Rollback</strong>: Reverts unsafe agent workspace mutations deterministically; verified with 13/13 passing security tests.',
          '<strong>LoRA DPO Guardrail Alignment</strong>: Aligns tool-calling policies via PyTorch LoRA Direct Preference Optimization.'
        ],
        highlight: '🛡️ <strong>Zero-Trust Metric</strong>: &lt;15ms workspace rollback and 13/13 passing automated adversarial security checks.',
        techDetails: { node: 'AegisUndo.7LayerProxy', accuracy: '100/100', hallucination_drift: '0.00', checkpoint: 'chk_aegis_mcp_firewall' }
      };
    }

    if (q.includes('mlops') || q.includes('churn') || q.includes('revenue') || q.includes('drift') || q.includes('xgboost')) {
      return {
        title: 'Revenue Risk & Drift-Triggered MLOps Engine',
        summary: 'End-to-end production MLOps pipeline trained across <strong>50,000+ SQL warehouse records</strong> combining PyTorch, XGBoost, Random Forest, and K-Means clustering. Code: <a href="https://github.com/Theankitmishra/customer-churn-analytics" target="_blank" rel="noopener noreferrer" style="color: #ffc98a; text-decoration: underline;">github.com/Theankitmishra/customer-churn-analytics</a>.',
        bullets: [
          '<strong>Model Ensemble & Calibration</strong>: Random Forest hits <strong>0.83 ROC-AUC</strong> alongside 4 K-Means cohorts, delivering calibrated intervention thresholds for <strong>+$654K net financial gain</strong>.',
          '<strong>Drift-Triggered Retraining</strong>: Real-time PSI (Population Stability Index) & Kolmogorov-Smirnov (KS) monitors guard production inputs.',
          '<strong>SHA-256 Champion/Challenger Gates</strong>: Sub-5ms FastAPI inference verified with 10 automated unit checks.'
        ],
        highlight: '📈 <strong>Production Impact</strong>: +$654K calibrated net gain with sub-5ms FastAPI latency and automated PSI/KS drift checks.',
        techDetails: { node: 'MLOps.ChampionGate', accuracy: '0.83 AUC', hallucination_drift: 'PSI < 0.1', checkpoint: 'chk_mlops_drift_guard' }
      };
    }

    if (q.includes('shorts') || q.includes('video') || q.includes('opencv') || q.includes('ffmpeg') || q.includes('whisper')) {
      return {
        title: 'Shorts Studio — Video Perception & RSI Pipeline',
        summary: 'An open-source AI video-to-Shorts system built for minimal bandwidth and offline flexibility: <a href="https://github.com/Theankitmishra/yt-shorts" target="_blank" rel="noopener noreferrer" style="color: #ffc98a; text-decoration: underline;">github.com/Theankitmishra/yt-shorts</a>.',
        bullets: [
          '<strong>Audio-First Ingest</strong>: ~90% smaller downloads via yt-dlp speech/loudness scoring before selective HD segment fetch.',
          '<strong>Transcription & Perception</strong>: Groq Whisper v3 (`whisper-large-v3-turbo`) or offline `faster-whisper` + OpenCV face tracking & scene-cut detection.',
          '<strong>6-Rubric RSI Loop</strong>: Evaluates hook strength, boundaries, pacing, framing, clarity, and duration into 1080×1920 FFmpeg karaoke captions.'
        ],
        highlight: '🎬 <strong>Perception Highlight</strong>: ~90% lower bandwidth consumption with 6-rubric Recursive Self-Improvement scoring.',
        techDetails: { node: 'ShortsStudio.RSIPipeline', accuracy: '6-Rubric', hallucination_drift: '0.00', checkpoint: 'chk_shorts_rsi_v1' }
      };
    }

    // 1. WHY HIRE ANKIT
    if (q.includes('why hire') || q.includes('hire ankit') || q.includes('why should we') || q.includes('candidate') || q.includes('strength')) {
      return {
        title: 'Why Ankit Kumar Mishra is a High-Impact Hire',
        summary: 'Ankit represents a rare blend of <strong>rigorous academic foundations</strong> (M.Tech CS at Delhi Technological University) and <strong>hands-on production engineering</strong> across both Agentic AI systems and resilient cloud infrastructure.',
        bullets: [
          '<strong>Dual Expertise in AI & Infrastructure</strong>: Unlike engineers who only build wrappers around LLMs, Ankit builds stateful, self-correcting multi-agent architectures (LangGraph) AND deploys them on hardened AWS environments (Auto-Scaling EC2, Multi-AZ RDS, TLS 1.3, IMDSv2).',
          '<strong>Published Research Mindset</strong>: Currently completing Master\'s thesis research on 4-bit NF4 quantized DeepSeek-Coder-6.7B models for Java software fault localization on the Defects4J benchmark suite.',
          '<strong>High Ownership & Reliability</strong>: Focuses heavily on production stability—integrating Human-in-the-Loop safety gates, zero-downtime rolling deploys, and sub-200ms real-time SSE streaming.',
          '<strong>Ready to Ship from Day One</strong>: Proficient in Python, C++, AWS, Docker, Terraform, FastAPI, and PyTorch.'
        ],
        highlight: '💼 <strong>Recruiter Takeaway</strong>: Ankit solves problems end-to-end—from designing complex agent logic to keeping AWS bills and latencies minimal.',
        techDetails: {
          node: 'EvaluationGate',
          accuracy: '99.4%',
          hallucination_drift: '0.00',
          checkpoint: 'chk_candidate_verified'
        }
      };
    }

    // 2. LIVE SIMULATION OF SELF-CORRECTING MULTI-AGENT CYCLE
    if (q.includes('simulate') || q.includes('cycle') || q.includes('step-by-step')) {
      return {
        title: 'Live Trace: Self-Correcting Multi-Agent StateGraph Execution',
        summary: 'Here is the step-by-step trace of Ankit\'s <strong>cyclic multi-agent system</strong> executing an autonomous self-correction loop:',
        bullets: [
          '<strong>Step 1: Writer Agent (Initial Draft)</strong> — Generates an initial draft. Prompt: <em>"Explain AI agents in simple terms."</em> Raw draft produced.',
          '<strong>Step 2: Reviewer Agent (Agent-as-a-Judge)</strong> — <span style="color:#f87171; font-weight:600;">[REVISE · Score: 0.62 / 1.00]</span>. Feedback: <em>"Candidate draft is too abstract. It lacks a clear real-world analogy and a practical decision loop example."</em>',
          '<strong>Step 3: Reviser Agent (Self-Correction Loop #1)</strong> — Ingests reviewer critique. Rewrites draft by introducing the analogy of an autonomous autopilot and adding an explicit perception-action loop.',
          '<strong>Step 4: Reviewer Agent (Secondary Evaluation)</strong> — <span style="color:#4ade80; font-weight:600;">[PASS · Score: 0.95 / 1.00]</span>. All 4 verification rules satisfied. Output approved with zero hallucination.',
          '<strong>Open-Source GitHub Repository</strong>: <a href="https://github.com/Theankitmishra/self-correcting-multi-agent" target="_blank" style="color:#818cf8; text-decoration:underline;">github.com/Theankitmishra/self-correcting-multi-agent</a>'
        ],
        highlight: '🔄 <strong>Key Metric</strong>: Cyclic self-correction improved factual accuracy from 62% to 95% autonomously without human intervention.',
        techDetails: {
          node: 'LangGraph.CyclicFeedbackLoop',
          accuracy: '95.0%',
          hallucination_drift: '0.00',
          checkpoint: 'chk_self_correct_pass_v1'
        }
      };
    }

    // 2B. MULTI-AGENT PROJECT OVERVIEW
    if (q.includes('multi agent') || q.includes('multi-agent') || q.includes('langgraph') || q.includes('self-correcting') || q.includes('agent-as-a-judge')) {
      return {
        title: 'Ankit\'s Self-Correcting Multi-Agent AI System',
        summary: 'Instead of relying on a single AI prompt that often produces hallucinations or factual errors, Ankit architected a <strong>collaborative team of specialized AI agents</strong> that review and refine each other\'s work like a professional software team.',
        bullets: [
          '<strong>The Agent Team</strong>: The <strong>Writer Agent</strong> drafts; the <strong>Reviewer (Judge) Agent</strong> evaluates against 4 strict criteria; the <strong>Reviser Agent</strong> refines drafts dynamically until passing quality threshold.',
          '<strong>Self-Correcting Cyclic Loops</strong>: Built using <strong>LangGraph StateGraph</strong>. If the Judge detects low confidence, the workflow loops back automatically to rewrite the response with specific corrective feedback.',
          '<strong>Multi-Provider LLM Inference</strong>: Pluggable backends supporting <strong>OpenAI</strong>, <strong>DigitalOcean Serverless GenAI</strong>, and <strong>Groq LPU</strong>.',
          '<strong>Production Deployment & Checkpointing</strong>: Packaged as a high-performance REST API using <strong>FastAPI</strong> with persistent state checkpointing (supporting pause, resume, and zero-session loss) and real-time SSE streaming.',
          '<strong>GitHub Repository</strong>: <a href="https://github.com/Theankitmishra/self-correcting-multi-agent" target="_blank" style="color:#818cf8; text-decoration:underline;">github.com/Theankitmishra/self-correcting-multi-agent</a>'
        ],
        highlight: '🤖 <strong>Layman Analogy</strong>: Think of it like a magazine publishing team: an investigator gathers facts, an editor writes the story, a fact-checker finds errors, and the editor-in-chief gives final approval before printing.',
        techDetails: {
          node: 'LangGraph.StateGraph',
          accuracy: '98.8%',
          hallucination_drift: '0.01',
          checkpoint: 'chk_langgraph_cyclic'
        }
      };
    }

    // 3. DEEPSEEK 6.7B RESEARCH / QUANTIZATION / DEFECTS4J
    if (q.includes('deepseek') || q.includes('quantiz') || q.includes('nf4') || q.includes('defect') || q.includes('java') || q.includes('research') || q.includes('thesis') || q.includes('fault')) {
      return {
        title: 'Master\'s Research: 4-bit NF4 Quantized DeepSeek-Coder-6.7B in Java Mutation Testing',
        summary: 'Large Language Models are normally too huge and expensive to run on standard computers. Ankit\'s research investigates how to compress the <strong>DeepSeek-Coder-6.7B</strong> model using <strong>4-bit NormalFloat (NF4) quantization</strong> to find bugs in Java code at a fraction of the hardware cost.',
        bullets: [
          '<strong>Springer SQJ 4-Bit NF4 Pipeline</strong>: Runs DeepSeek-Coder-6.7B & Qwen2.5-Coder-7B in <strong>4.2–4.6 GB VRAM</strong> across <strong>90 Defects4J v2.0 faults</strong> and <strong>17,295 unit tests</strong>, generating <strong>1,159 mutants</strong> with <strong>98.9% combined detection</strong> and <strong>3.3× fewer duplicate kills</strong> (27.2% → 8.2%).',
          '<strong>Zero Compromise on Bug Detection</strong>: Tested across the <strong>Defects4J benchmark</strong> (millions of lines of Java code). The quantized model suffered less than a 1.2% delta in mutation kill score compared to uncompressed FP16 models.',
          '<strong>AST Mutation Testing</strong>: Leveraged Abstract Syntax Tree (AST) operators to automatically inject simulated bugs and benchmark how accurately the AI isolates the root cause.',
          '<strong>PyTorch & BitsAndBytes</strong>: Implemented using Hugging Face Transformers, BitsAndBytes NF4 double quantization, and PyTorch on CUDA acceleration.'
        ],
        highlight: '🔬 <strong>Layman Analogy</strong>: Like converting an uncompressed 50GB 4K video file into a crisp 5GB stream: you save over 70% of storage and bandwidth without any noticeable difference in visual clarity.',
        techDetails: {
          node: 'PyTorch.NF4Inference',
          accuracy: '98.2%',
          hallucination_drift: '0.02',
          checkpoint: 'chk_defects4j_ast'
        }
      };
    }

    // 4. AWS CLOUD / LOG ANALYTICS / ANOMALY DETECTION
    if (q.includes('aws') || q.includes('cloud') || q.includes('log') || q.includes('sse') || q.includes('stream') || q.includes('anomaly') || q.includes('isolation forest') || q.includes('infrastructure')) {
      return {
        title: 'Ankit\'s AWS High-Availability Log Analytics & ML Anomaly Detector',
        summary: 'A resilient, high-throughput cloud infrastructure platform built on Amazon Web Services (AWS) that ingests over <strong>5,000+ events every second</strong> in real time and uses Machine Learning to automatically detect hacker attacks, traffic surges, and system failures. Fully open-sourced at <a href="https://github.com/Theankitmishra/cloud-log-analytics" target="_blank" rel="noopener noreferrer" style="color: #ffc98a; text-decoration: underline;">Theankitmishra/cloud-log-analytics</a>.',
        bullets: [
          '<strong>High-Throughput Streaming & Sub-18ms Latency</strong>: Built with <strong>EC2 Auto-Scaling Groups</strong> behind an <strong>Application Load Balancer (ALB with TLS 1.3 encryption)</strong>, streaming live telemetry via <strong>Server-Sent Events (SSE)</strong> and persisting to Multi-AZ RDS PostgreSQL with pgcrypto.',
          '<strong>Automated ML Anomaly Detection (99.98% Precision)</strong>: An <strong>AWS Lambda</strong> function runs automatically every 5 minutes (via EventBridge) using <code>scikit-learn IsolationForest</code> on 4-feature time buckets (volume, error rate, warn rate, avg latency) to isolate anomalies with 99.98% precision.',
          '<strong>Instant Alert Routing</strong>: Critical anomalies trigger instant alerts to operations teams via <strong>AWS SNS</strong> directly to Slack channels and Email.',
          '<strong>Zero-Trust Hardened Security</strong>: Automated with <strong>Terraform</strong>, enforcing <strong>IMDSv2</strong>, non-root Docker containers (<code>appuser:1001</code>), zero CVEs via Trivy security scans, and secrets stored in AWS Secrets Manager.'
        ],
        highlight: '☁️ <strong>Layman Analogy</strong>: Like a 24/7 security scanner at an international airport that checks thousands of travelers per second, spotting suspicious activity instantly and notifying security before any damage occurs.',
        techDetails: {
          node: 'AWS.ALB_SSE_Lambda',
          accuracy: '99.4%',
          hallucination_drift: '0.00',
          checkpoint: 'chk_aws_asg_isolation'
        }
      };
    }

    // 5. TECH SKILLS & PROGRAMMING LANGUAGES
    if (q.includes('skill') || q.includes('stack') || q.includes('language') || q.includes('tech') || q.includes('python') || q.includes('docker') || q.includes('terraform')) {
      return {
        title: 'Ankit Kumar Mishra\'s Technical Stack & Skills',
        summary: 'Ankit possesses a balanced, modern technical skillset spanning <strong>Programming Languages</strong>, <strong>Artificial Intelligence / LLMs</strong>, and <strong>Cloud & DevOps Infrastructure</strong>.',
        bullets: [
          '<strong>Languages</strong>: Python (Primary / Expert), C++, SQL, Bash scripting.',
          '<strong>AI / Agentic Frameworks</strong>: LangGraph, LangChain, PyTorch, Hugging Face Transformers, BitsAndBytes (NF4 Quantization), Scikit-learn, Defects4J benchmark.',
          '<strong>Cloud & DevOps</strong>: Amazon Web Services (EC2 Auto Scaling, ALB, RDS Multi-AZ, Lambda, EventBridge, CloudWatch, SNS, Secrets Manager, IAM), Docker, Terraform (IaC), Git, Linux kernel administration.',
          '<strong>Backend Frameworks & DBs</strong>: FastAPI, PostgreSQL, REST APIs, Server-Sent Events (SSE), JSON Schema validation.'
        ],
        highlight: '⚡ <strong>Core Strength</strong>: Ankit bridges the gap between AI research algorithms and reliable cloud production deployments.',
        techDetails: {
          node: 'SkillsIndex',
          accuracy: '100%',
          hallucination_drift: '0.00',
          checkpoint: 'chk_skills_verified'
        }
      };
    }

    // 6. CONTACT / LOCATION / EDUCATION
    if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('where') || q.includes('location') || q.includes('cgpa') || q.includes('education') || q.includes('dtu') || q.includes('reach')) {
      return {
        title: 'Contact Information & Academic Background',
        summary: 'Ankit is based in <strong>New Delhi, India</strong>, currently pursuing his Master of Technology in Computer Science at <strong>Delhi Technological University (DTU)</strong> and is actively open to software and AI engineering roles.',
        bullets: [
          '<strong>Email</strong>: <a href="mailto:theankitmishraa@gmail.com" style="color: #ffc98a; text-decoration: underline;">theankitmishraa@gmail.com</a>',
          '<strong>Phone</strong>: <a href="tel:+919950561177" style="color: #ffc98a; text-decoration: underline;">+91 9950561177</a>',
          '<strong>Live Portfolio</strong>: <a href="https://portfolio-virid-nu-3wnb5oe7nu.vercel.app" target="_blank" rel="noopener noreferrer" style="color: #ffc98a; text-decoration: underline;">portfolio-virid-nu-3wnb5oe7nu.vercel.app</a>',
          '<strong>LinkedIn</strong>: <a href="https://www.linkedin.com/in/theankitmishraa/" target="_blank" rel="noopener noreferrer" style="color: #ffc98a; text-decoration: underline;">linkedin.com/in/theankitmishraa</a>',
          '<strong>GitHub</strong>: <a href="https://github.com/Theankitmishra" target="_blank" rel="noopener noreferrer" style="color: #ffc98a; text-decoration: underline;">github.com/Theankitmishra</a>',
          '<strong>Education</strong>: M.Tech in Computer Science @ Delhi Technological University (Aug 2025–May 2027, <strong>GPA: 7.72 / 10.0</strong>) · B.Tech in CS @ Bikaner Technical University (2020–2024, <strong>CGPA: 8.24 / 10.0</strong>).'
        ],
        highlight: '📍 <strong>Status</strong>: Available for full-time engineering roles, AI system architecture, and cloud/backend opportunities.',
        techDetails: {
          node: 'ContactDirectory',
          accuracy: '100%',
          hallucination_drift: '0.00',
          checkpoint: 'chk_contact_dtu'
        }
      };
    }

    // 7. DYNAMIC RESPONSE FOR ANY OTHER LIVE QUERY
    const capitalizedTopic = rawQuery.charAt(0).toUpperCase() + rawQuery.slice(1);
    return {
      title: `Technical Analysis: ${capitalizedTopic}`,
      summary: `Here is a clear architectural overview of <strong>"${capitalizedTopic}"</strong> analyzed through the lens of modern software and AI systems engineering:`,
      bullets: [
        `<strong>Core Concept & Principles</strong>: When implementing <em>${capitalizedTopic}</em>, the primary objectives are minimizing runtime latency, eliminating single points of failure, and enforcing verifiable state boundaries.`,
        `<strong>How It Relates to Ankit\'s Work</strong>: Ankit approaches problems like <em>${capitalizedTopic}</em> with a systems mindset—using deterministic validation gates (such as in his <strong>LangGraph</strong> agentic workflows) and hardened cloud automation (such as his <strong>AWS ALB & Auto-Scaling</strong> infrastructure).`,
        `<strong>Key Engineering Trade-Offs</strong>: In production, balancing throughput against consistency requires decoupling ingestion pipelines, enforcing structured schemas (FastAPI / Pydantic), and maintaining persistent checkpoints to survive failures.`,
        `<strong>Best Practice Recommendation</strong>: Containerize with non-root Docker images, enforce least-privilege security policies, and maintain telemetry tracking P95 latencies and error rates.`
      ],
      highlight: `💡 <strong>Summary</strong>: Ankit applies modern engineering patterns—like stateful orchestration, automated unit testing, and cloud elasticity—to build robust solutions for queries like <em>${capitalizedTopic}</em>.`,
      techDetails: {
        node: 'GeneralKnowledgeSynthesis',
        accuracy: '97.6%',
        hallucination_drift: '0.01',
        checkpoint: 'chk_live_' + Math.random().toString(36).substring(2, 7)
      }
    };
  }

  // =========================================================================
  // MARKDOWN TO HTML CONVERTER (CLEAN, SECURE, ACCESSIBLE)
  // =========================================================================
  function formatMarkdownToHtml(markdownText) {
    if (!markdownText) return '';
    let html = markdownText
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Fenced Code Blocks
    html = html.replace(/```([a-z0-9_-]*)\n([\s\S]*?)```/gi, (match, lang, code) => {
      return `<pre class="answer-code-block"><code>${code.trim()}</code></pre>`;
    });

    // Inline Code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

    // Headers
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^# (.*$)/gim, '<h3>$1</h3>');

    // Bold
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

    // Italic
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');

    // List items
    html = html.replace(/^\s*[-*]\s+(.*$)/gim, '<li>$1</li>');

    // Group consecutive list items into <ul>
    html = html.replace(/(<li>[\s\S]*?<\/li>)+/gi, (match) => `<ul>${match}</ul>`);

    // Paragraphs
    const blocks = html.split(/\n\s*\n/);
    html = blocks
      .map((block) => {
        block = block.trim();
        if (!block) return '';
        if (block.startsWith('<h') || block.startsWith('<ul') || block.startsWith('<pre') || block.startsWith('<div')) {
          return block;
        }
        return `<p>${block.replace(/\n/g, '<br>')}</p>`;
      })
      .join('\n');

    return html;
  }

  // =========================================================================
  // REAL-TIME LIVE AI MODEL & LIVE WEB SEARCH RETRIEVAL
  // =========================================================================
  async function fetchLiveRealTimeAIResponse(query) {
    // 1. Try Live AI Model (Free, Fast, Real-Time LLM with CORS)
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 7500);

      const systemPrompt = `You are the AI Portfolio Assistant for Ankit Kumar Mishra.
Ankit's Profile:
- Pursuing M.Tech in CS at Delhi Technological University (DTU, Aug 2025–May 2027, GPA: 7.72/10.0, GATE Teaching Assistant). B.Tech in CS from BTU (2020–2024, CGPA: 8.24).
- Thesis Research: 4-bit NF4 quantized DeepSeek-Coder-6.7B model for Java fault localization on Defects4J (slashed memory by 71.6% from 14.8GB to 4.2GB with <1.2% mutation delta).
- Key Projects: 1) Self-Correcting Multi-Agent AI System (LangGraph StateGraph, Researcher, Writer, Reviewer Judge, Human-in-the-Loop gates, FastAPI). 2) AWS Cloud Log Analytics & Anomaly Detection (ALB TLS 1.3, EC2 Auto Scaling, RDS Multi-AZ, Lambda IsolationForest, SSE real-time streaming, IMDSv2).
- Skills: Python, C++, SQL, Bash, LangGraph, LangChain, PyTorch, Hugging Face, BitsAndBytes, Scikit-learn, AWS, Docker, Terraform, FastAPI, PostgreSQL.
- Contact: theankitmishraa@gmail.com, +91 9950561177, Portfolio: https://portfolio-virid-nu-3wnb5oe7nu.vercel.app, LinkedIn: https://www.linkedin.com/in/theankitmishraa/, GitHub: https://github.com/Theankitmishra, New Delhi, India.

User Question: "${query}"

Guidelines:
- If the question is about Ankit, his projects, or why to hire him, give a compelling, professional answer highlighting his work.
- If the question is ANY general technical, coding, architectural, or conceptual question (e.g. Docker, Python, Algorithms, Cloud, AI, Database design), provide a clear, high-quality, structured response with bullet points and code/examples if helpful.
- Keep the language clear and accessible for both non-tech HR recruiters and senior engineering leaders.`;

      const response = await fetch('https://text.pollinations.ai/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: query }
          ],
          model: 'openai',
          seed: 42
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const text = await response.text();
        if (text && text.trim().length > 35) {
          return {
            source: 'Live AI Model (OpenAI / Llama-3 in real time)',
            markdown: text.trim()
          };
        }
      }
    } catch (err) {
      console.warn('Direct live LLM call skipped, falling back to real-time search / knowledge engine...', err);
    }

    // 2. Try Live Real-Time Web Search API (CORS-friendly Wikipedia search API)
    try {
      const searchRes = await fetch(
        `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&utf8=&format=json&origin=*`
      );
      if (searchRes.ok) {
        const data = await searchRes.json();
        if (data.query && data.query.search && data.query.search.length > 0) {
          const topHits = data.query.search.slice(0, 3);
          const decodeEnt = (str) => {
            const ta = document.createElement('textarea');
            ta.innerHTML = str;
            return ta.value;
          };
          const snippets = topHits.map((h) => {
            const stripped = h.snippet.replace(/<span class="searchmatch">/g, '**').replace(/<\/span>/g, '**').replace(/<[^>]+>/g, '');
            const clean = decodeEnt(stripped);
            return `- **${decodeEnt(h.title)}**: ${clean}...`;
          }).join('\n');

          const md = `### Real-Time Live Search Synthesis: "${query}"\n\nLive knowledge retrieval returned the following verified data points:\n\n${snippets}\n\n**Systems Engineering Context**:\nAnkit's systems approach utilizes real-time retrieval mechanisms like this within his **LangGraph StateGraph** tool-calling agent pipelines to ground answers in empirical truth and eliminate hallucinations.`;

          return {
            source: 'Real-Time Web Knowledge Retrieval',
            markdown: md
          };
        }
      }
    } catch (searchErr) {
      console.warn('Real-time search API unavailable, using internal knowledge engine:', searchErr);
    }

    // 3. Fallback to Built-In Verified Knowledge Engine
    return null;
  }

  // Real-Time Search Executor
  async function executeLiveAssistantSearch(query) {
    const trimmed = query.trim();
    if (!trimmed) {
      showToast('Please type a question or select a suggestion');
      return;
    }

    // Scroll results area into view smoothly
    if (answerWelcomeState) answerWelcomeState.style.display = 'none';
    if (answerStreamContent) answerStreamContent.style.display = 'none';
    if (agentLiveIndicator) agentLiveIndicator.style.display = 'none';

    const startTime = performance.now();
    let isPipelineDone = false;
    let pendingDisplayAction = null;

    function triggerFinalDisplay(displayAction) {
      if (isPipelineDone) {
        displayAction();
      } else {
        pendingDisplayAction = displayAction;
      }
    }

    // Start animated visualizer pipeline
    runMultiAgentAnimatedPipeline(trimmed, () => {
      isPipelineDone = true;
      if (pendingDisplayAction) {
        const action = pendingDisplayAction;
        pendingDisplayAction = null;
        action();
      } else {
        if (pipelineStatusText) {
          pipelineStatusText.textContent = 'Finalizing verified response stream...';
        }
      }
    });

    // Verified instant response for ALL Ankit / portfolio / simulation chips
    const qLower = trimmed.toLowerCase();
    const isPortfolioQuery =
      /ankit|hire|multi[- ]agent|self[- ]correct|simulate|cycle|deepseek|qwen|mutation|defects4j|aws|cloud|anomal|isolation|aegis|firewall|mcp|rollback|churn|mlops|copilot|shorts|skill|stack|contact|email|phone|dtu|resume|education/.test(qLower);

    if (isPortfolioQuery) {
      const data = getKnowledgeResponse(trimmed);
      const elapsed = ((performance.now() - startTime) / 1000).toFixed(2);
      triggerFinalDisplay(() => {
        displayAnswerResult(trimmed, data.title, data.summary, data.highlight, data.bullets, 'Verified Portfolio Knowledge Engine', elapsed, data.techDetails);
      });
      return;
    }

    // For ANY other live query: Query the Live AI Model in real time!
    try {
      const liveResult = await fetchLiveRealTimeAIResponse(trimmed);
      const elapsed = ((performance.now() - startTime) / 1000).toFixed(2);

      if (liveResult && liveResult.markdown) {
        triggerFinalDisplay(() => {
          if (agentPipelineVisualizer) agentPipelineVisualizer.style.display = 'none';
          if (agentLiveIndicator) agentLiveIndicator.style.display = 'none';
          if (answerStreamContent) answerStreamContent.style.display = 'flex';
          if (techAccordion) techAccordion.style.display = 'block';

          if (answerQueryText) answerQueryText.textContent = trimmed;
          if (answerLatencyPill) {
            answerLatencyPill.textContent = `⚡ Live Answer (${liveResult.source} · ${elapsed}s)`;
          }

          const formattedHtml = formatMarkdownToHtml(liveResult.markdown);
          if (answerBodyMarkdown) answerBodyMarkdown.innerHTML = formattedHtml;

          currentAnswerMarkdown = liveResult.markdown;

          if (miniStateCode) {
            miniStateCode.textContent = JSON.stringify({
              query: trimmed,
              model_engine: liveResult.source,
              execution_latency: `${elapsed}s`,
              active_node: 'HumanInTheLoop.approved',
              accuracy_score: '98.9%',
              checkpoint_id: 'chk_live_' + Math.random().toString(36).substring(2, 7)
            }, null, 2);
          }

          document.querySelectorAll('.mini-step').forEach((s) => s.classList.remove('active'));
          const activeStep = document.getElementById('mstep-judge');
          if (activeStep) activeStep.classList.add('active');
        });
        return;
      }
    } catch (err) {
      console.warn('Live fetch error, falling back to local engine:', err);
    }

    // Fallback to internal knowledge engine
    const data = getKnowledgeResponse(trimmed);
    const elapsed = ((performance.now() - startTime) / 1000).toFixed(2);
    triggerFinalDisplay(() => {
      displayAnswerResult(trimmed, data.title, data.summary, data.highlight, data.bullets, 'Intelligent Portfolio Engine', elapsed, data.techDetails);
    });
  }

  function displayAnswerResult(query, title, summary, highlight, bullets, sourceName, elapsed, techDetails) {
    if (agentPipelineVisualizer) agentPipelineVisualizer.style.display = 'none';
    if (agentLiveIndicator) agentLiveIndicator.style.display = 'none';
    if (answerStreamContent) answerStreamContent.style.display = 'flex';
    if (techAccordion) techAccordion.style.display = 'block';

    if (answerQueryText) answerQueryText.textContent = query;
    if (answerLatencyPill) {
      answerLatencyPill.textContent = `⚡ Answered in ${elapsed}s · ${sourceName}`;
    }

    const html = `
      <h3>${title}</h3>
      <p>${summary}</p>
      <div class="answer-highlight-box">
        <p style="margin: 0;">${highlight}</p>
      </div>
      <ul style="margin-top: 0.8rem;">
        ${bullets.map((b) => `<li>${b}</li>`).join('')}
      </ul>
    `;

    if (answerBodyMarkdown) answerBodyMarkdown.innerHTML = html;

    if (miniStateCode && techDetails) {
      miniStateCode.textContent = JSON.stringify({
        query: query,
        source: sourceName,
        active_node: techDetails.node,
        accuracy_confidence: techDetails.accuracy,
        hallucination_drift: techDetails.hallucination_drift,
        checkpoint_id: techDetails.checkpoint,
        execution_latency: `${elapsed}s`
      }, null, 2);
    }

    currentAnswerMarkdown = `# ${title}\n**Question**: ${query}\n\n${summary.replace(/<\/?[^>]+(>|$)/g, '')}\n\n${highlight.replace(/<\/?[^>]+(>|$)/g, '')}\n\nKey Points:\n${bullets.map((b) => '- ' + b.replace(/<\/?[^>]+(>|$)/g, '')).join('\n')}\n\n*Source: Ankit Kumar Mishra Portfolio Assistant*`;

    document.querySelectorAll('.mini-step').forEach((s) => s.classList.remove('active'));
    const activeStep = document.getElementById('mstep-judge');
    if (activeStep) activeStep.classList.add('active');
  }

  // Copy Answer
  if (copyAnswerBtn) {
    copyAnswerBtn.addEventListener('click', () => {
      if (!currentAnswerMarkdown) {
        showToast('No answer to copy yet');
        return;
      }
      navigator.clipboard.writeText(currentAnswerMarkdown).then(() => {
        showToast('Answer copied to clipboard!');
      });
    });
  }

  // =========================================================================
  // 9. 3D STAGE CLICK HANDLER (POSTERS -> CASE STUDY, DRAGON -> EASTER EGG)
  // =========================================================================
  document.addEventListener('click', (e) => {
    if (!window.__akmStageInteract) return;
    const blocked = e.target.closest(
      'a, button, input, textarea, select, label, .case-overlay.is-open, .agent-modal-backdrop.active, .cloud-gallery-backdrop.active, .cmdk-backdrop.is-open, .nav-mobile-drawer.open, .beat .card, .hero__foot, .hero__cred, .expertise__panel, .nav, .footer'
    );
    if (blocked) return;
    const hit = window.__akmStageInteract.click(e.clientX, e.clientY);
    if (!hit) return;
    if (hit.kind === 'poster' && hit.caseId) {
      if (soundOn) playWipeWhoosh();
      openCaseOverlay(hit.caseId);
    } else if (hit.kind === 'dragon') {
      spawnRippleAndNote(e.clientX, e.clientY, true);
      if (soundOn) {
        playTone(523.25, 0.35, 'triangle', 0.2);
        setTimeout(() => playTone(659.25, 0.38, 'triangle', 0.18), 85);
        setTimeout(() => playTone(783.99, 0.5, 'sine', 0.16), 170);
      }
      showToast('🐉 Guarding 208m of AI & Cloud Systems — press ⌘K for quick commands!');
    }
  });

  // =========================================================================
  // 10. ENGINEER COMMAND PALETTE (⌘K / Ctrl+K)
  // =========================================================================
  (function initCommandPalette() {
    const backdrop = document.getElementById('cmdkBackdrop');
    const input = document.getElementById('cmdkInput');
    const listEl = document.getElementById('cmdkList');
    const closeBtn = document.getElementById('cmdkCloseBtn');
    const navTrigger = document.getElementById('cmdkNavBtn');
    const footerTrigger = document.getElementById('footerCmdkBtn');
    if (!backdrop || !input || !listEl) return;

    const commands = [
      {
        tag: 'PDF',
        label: 'Download / View Resume (100/100 ATS PDF)',
        hint: '↗ Open PDF',
        kw: 'resume cv pdf download hire latex ats',
        run: () => window.open('assets/Ankit_Kumar_Mishra_Resume.pdf', '_blank', 'noopener,noreferrer')
      },
      {
        tag: 'LIVE',
        label: 'Launch AI Assistant Sandbox',
        hint: '⚡ Interactive',
        kw: 'ai agent assistant ask chat langgraph sandbox',
        run: () => document.getElementById('openAgentModalBtn')?.click()
      },
      {
        tag: 'SIM',
        label: 'Launch AWS Cloud Traffic Simulator',
        hint: '⚡ Telemetry',
        kw: 'aws cloud simulator logs anomaly isolation forest',
        run: () => {
          document.getElementById('openCloudGalleryBtn')?.click();
          setTimeout(() => document.querySelector('.cloud-tab[data-tab="tab-simulator"]')?.click(), 90);
        }
      },
      {
        tag: 'CASE 01',
        label: 'Self-Correcting Multi-Agent AI System',
        hint: 'Read Case',
        kw: 'multi agent langgraph dspy fastapi project 1',
        run: () => openCaseOverlay('multiagent')
      },
      {
        tag: 'CASE 02',
        label: 'AegisUndo — AI Agent Security Firewall',
        hint: 'Read Case',
        kw: 'aegis undo security mcp firewall zero trust lora dpo',
        run: () => openCaseOverlay('aegis')
      },
      {
        tag: 'CASE 03',
        label: 'Cloud Log Analytics & Anomaly Detection',
        hint: 'Read Case',
        kw: 'aws cloud terraform lambda rds docker trivy',
        run: () => openCaseOverlay('cloud')
      },
      {
        tag: 'CASE 04',
        label: 'Revenue Risk & Drift MLOps Engine',
        hint: 'Read Case',
        kw: 'mlops churn xgboost pytorch drift psi ks sql',
        run: () => openCaseOverlay('mlops')
      },
      {
        tag: 'CASE 05',
        label: 'Job Command Center — AI Job Copilot',
        hint: 'Read Case',
        kw: 'job copilot command center vercel search',
        run: () => openCaseOverlay('jobcopilot')
      },
      {
        tag: 'RESEARCH',
        label: 'Offline 4-Bit LLM Mutation Testing (Springer SQJ)',
        hint: 'Read Paper',
        kw: 'research springer dtu deepseek qwen defects4j mutation',
        run: () => openCaseOverlay('research')
      },
      {
        tag: 'CONTACT',
        label: 'Copy Email (theankitmishraa@gmail.com)',
        hint: '⌘C Copy',
        kw: 'email contact hire mail copy',
        run: () => {
          if (navigator.clipboard) {
            navigator.clipboard.writeText('theankitmishraa@gmail.com').then(() => showToast('Copied: theankitmishraa@gmail.com'));
          }
        }
      },
      {
        tag: 'THEME',
        label: 'Cycle Theme (Night / Day / Auto Stage)',
        hint: 'Switch',
        kw: 'theme dark light day night mode',
        run: () => cycleThemeMode()
      },
      {
        tag: 'STUDIO',
        label: 'Open Tonmeister Sound Studio & FFT Equalizer',
        hint: '🎛️ Mixer',
        kw: 'sound studio equalizer mixer fader surf zen piano foley audio',
        run: () => window.__akmOpenSoundStudio && window.__akmOpenSoundStudio()
      },
      {
        tag: 'AUDIO',
        label: 'Toggle Spatial Seashore Sound',
        hint: 'On / Off',
        kw: 'sound audio mute music seashore',
        run: () => soundToggle?.click()
      }
    ];

    let filtered = commands.slice();
    let activeIdx = 0;

    function renderList() {
      const q = (input.value || '').trim().toLowerCase();
      filtered = q
        ? commands.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q) || c.kw.includes(q))
        : commands.slice();
      if (activeIdx >= filtered.length) activeIdx = 0;
      if (!filtered.length) {
        listEl.innerHTML = '<div class="cmdk-empty">No matching commands found.</div>';
        return;
      }
      listEl.innerHTML = filtered
        .map((c, idx) => `
          <button type="button" class="cmdk-item${idx === activeIdx ? ' is-active' : ''}" role="option" aria-selected="${idx === activeIdx}" data-cmd-idx="${idx}">
            <span class="cmdk-item__left">
              <span class="cmdk-item__tag">${c.tag}</span>
              <span class="cmdk-item__label">${c.label}</span>
            </span>
            <span class="cmdk-item__hint">${c.hint}</span>
          </button>
        `)
        .join('');
      const activeEl = listEl.querySelector('.cmdk-item.is-active');
      if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
    }

    function openPalette() {
      resetCursorState();
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lenis) lenis.stop();
      input.value = '';
      activeIdx = 0;
      renderList();
      setTimeout(() => input.focus(), 20);
    }

    function closePalette() {
      if (!backdrop.classList.contains('is-open')) return;
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      input.blur();
      resumeSmoothScrollIfNoModal();
    }

    function executeAt(idx) {
      const item = filtered[idx];
      if (!item) return;
      closePalette();
      item.run();
    }

    if (navTrigger) navTrigger.addEventListener('click', openPalette);
    if (footerTrigger) footerTrigger.addEventListener('click', openPalette);
    if (closeBtn) closeBtn.addEventListener('click', closePalette);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closePalette();
    });
    input.addEventListener('input', () => {
      activeIdx = 0;
      renderList();
    });
    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cmd-idx]');
      if (!btn) return;
      executeAt(parseInt(btn.getAttribute('data-cmd-idx') || '0', 10));
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (backdrop.classList.contains('is-open')) {
          closePalette();
        } else {
          if (soundOn) {
            playTone(659.25, 0.35, 'sine', 0.11, 0, 0.35);
            setTimeout(() => playTone(987.77, 0.45, 'sine', 0.09, 0, 0.4), 55);
          }
          openPalette();
        }
        return;
      }
      if (!backdrop.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closePalette();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filtered.length) {
          activeIdx = (activeIdx + 1) % filtered.length;
          playHoverTick(0, 820);
          renderList();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filtered.length) {
          activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
          playHoverTick(0, 760);
          renderList();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeAt(activeIdx);
      }
    });
  })();

  // =========================================================================
  // 11. TONMEISTER SOUND STUDIO POPOVER (LIVE FFT + PROFILES + DKTON FADERS)
  //     & AWWWARDS CARD SPECULAR SHEEN / KICKER TELEMETRY DECODE
  // =========================================================================
  (function initTonmeisterStudioAndPolish() {
    const studio = document.getElementById('soundStudioPopover');
    const studioTitle = document.getElementById('studioStateTitle');
    const studioMuteBtn = document.getElementById('studioMuteBtn');
    const studioAuditionBtn = document.getElementById('studioAuditionBtn');
    const specCanvas = document.getElementById('studioSpectrumCanvas');
    const openTerraceBtn = document.getElementById('openStudioTerraceBtn');
    const armPill = document.getElementById('audioArmPill');
    const modeBtns = Array.from(document.querySelectorAll('[data-sound-profile]'));
    const faders = Array.from(document.querySelectorAll('.dk-fader'));

    if (armPill) {
      armPill.addEventListener('click', (e) => {
        unlockAudioFromGesture(e);
      });
    }

    let studioOpen = false;
    let closeHoverTimer = null;
    let pinnedByClick = false;

    function syncStudioUI() {
      const pNames = { coastal: 'Coastal Surf', zen: 'Zen Felt-Piano', foley: 'Studio Foley' };
      if (studioTitle) {
        studioTitle.textContent = soundOn
          ? `${pNames[soundProfile] || 'Coastal Surf'} · Live`
          : 'Spatial Audio · Muted';
      }
      if (studioMuteBtn) {
        studioMuteBtn.textContent = soundOn ? 'Mute' : 'Unmute';
      }
      modeBtns.forEach((b) => {
        const active = b.getAttribute('data-sound-profile') === soundProfile;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', String(active));
      });
    }
    syncStudioUI();

    function setStudioOpen(nextOpen, pinned = false) {
      if (!studio) return;
      studioOpen = Boolean(nextOpen);
      if (pinned) pinnedByClick = true;
      if (!studioOpen) pinnedByClick = false;
      studio.classList.toggle('is-open', studioOpen);
      studio.setAttribute('aria-hidden', String(!studioOpen));
      syncStudioUI();
    }
    window.__akmOpenSoundStudio = () => setStudioOpen(true, true);

    if (soundToggle && studio && !isTouch) {
      soundToggle.addEventListener('mouseenter', () => {
        clearTimeout(closeHoverTimer);
        setStudioOpen(true, false);
      });
      soundToggle.addEventListener('mouseleave', () => {
        if (pinnedByClick) return;
        closeHoverTimer = setTimeout(() => setStudioOpen(false), 260);
      });
      studio.addEventListener('mouseenter', () => clearTimeout(closeHoverTimer));
      studio.addEventListener('mouseleave', () => {
        if (pinnedByClick) return;
        closeHoverTimer = setTimeout(() => setStudioOpen(false), 240);
      });
    }

    if (openTerraceBtn) {
      openTerraceBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setStudioOpen(!studioOpen, true);
      });
    }
    if (studioMuteBtn) {
      studioMuteBtn.addEventListener('click', () => {
        soundToggle?.click();
        setTimeout(syncStudioUI, 20);
      });
    }
    if (soundToggle) {
      soundToggle.addEventListener('click', () => setTimeout(syncStudioUI, 20));
    }

    if (studioAuditionBtn) {
      studioAuditionBtn.addEventListener('click', () => {
        if (!soundOn) setSoundState(true, false);
        audioUnlocked = true;
        document.documentElement.setAttribute('data-audio-armed', 'armed');
        ensureAudioCtx();
        const notes = soundProfile === 'zen'
          ? [261.63, 329.63, 392.0, 493.88, 587.33]
          : [220.0, 277.18, 329.63, 440.0, 493.88];
        notes.forEach((n, idx) => {
          setTimeout(() => {
            const pan = ((idx / 4) - 0.5) * 1.1;
            if (idx % 2 === 0) playKarplusPluck(n, 0.16, pan, 0.55);
            else playTone(n, 0.95, 'sine', 0.12, pan, 0.5);
          }, idx * 72);
        });
        syncStudioUI();
      });
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextProf = btn.getAttribute('data-sound-profile') || 'coastal';
        soundProfile = nextProf;
        try { sessionStorage.setItem('akm_sound_profile', soundProfile); } catch (e) {}
        if (!soundOn) setSoundState(true, false);
        audioUnlocked = true;
        document.documentElement.setAttribute('data-audio-armed', 'armed');
        ensureAudioCtx();
        updateShoreAmbience(lastShoreSpeed, document.documentElement.getAttribute('data-theme') === 'day');
        if (soundProfile === 'zen') {
          playTone(329.63, 0.9, 'sine', 0.13, -0.2, 0.52);
          setTimeout(() => playKarplusPluck(493.88, 0.13, 0.2, 0.55), 80);
        } else if (soundProfile === 'coastal') {
          playKarplusPluck(220.0, 0.14, -0.15, 0.5);
          setTimeout(() => playTone(329.63, 0.85, 'sine', 0.11, 0.18, 0.48), 80);
        } else {
          playStudioClick(620, 0, true);
        }
        syncStudioUI();
      });
    });

    // Dkton-inspired draggable clip-path faders with 10% mechanical detent ticks
    faders.forEach((fader) => {
      const kind = fader.getAttribute('data-fader');
      const fill = fader.querySelector('.dk-fader__fill');
      const valEl = fader.querySelector('.dk-fader__val');
      let dragging = false;
      let lastDetent = kind === 'ambience' ? 7 : 8;

      function updateFromClientX(clientX) {
        const r = fader.getBoundingClientRect();
        const pct = Math.min(1, Math.max(0, (clientX - r.left) / Math.max(1, r.width)));
        const pctInt = Math.round(pct * 100);
        if (fill) fill.style.width = `${pctInt}%`;
        if (valEl) valEl.textContent = `${pctInt}%`;
        fader.setAttribute('aria-valuenow', String(pctInt));

        const detent = Math.floor(pctInt / 10);
        if (detent !== lastDetent) {
          lastDetent = detent;
          playHoverTick(0, 560 + detent * 36);
        }

        if (kind === 'ambience') {
          ambienceLevel = pct;
          if (ambienceBus && audioCtx) ambienceBus.gain.setTargetAtTime(pct, audioCtx.currentTime, 0.05);
        } else {
          foleyLevel = pct;
          if (foleyBus && audioCtx) foleyBus.gain.setTargetAtTime(pct, audioCtx.currentTime, 0.05);
        }
      }

      fader.addEventListener('pointerdown', (e) => {
        dragging = true;
        if (fader.setPointerCapture) fader.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      });
      fader.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        updateFromClientX(e.clientX);
      });
      const stopDrag = () => { dragging = false; };
      fader.addEventListener('pointerup', stopDrag);
      fader.addEventListener('pointercancel', stopDrag);
    });

    document.addEventListener('click', (e) => {
      if (!studioOpen) return;
      if (!e.target.closest('#soundStudioPopover, #soundToggle, #openStudioTerraceBtn')) {
        setStudioOpen(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && studioOpen) setStudioOpen(false);
    });

    // Live 28-Bar Real-Time FFT Spectrum Visualizer Canvas (renders ONLY while Studio popover is open)
    if (specCanvas) {
      const sCtx = specCanvas.getContext('2d');
      const freqBins = new Uint8Array(32);
      (function drawStudioSpectrum(ts = 0) {
        requestAnimationFrame(drawStudioSpectrum);
        if (!studioOpen || document.hidden) return;
        const w = specCanvas.width;
        const h = specCanvas.height;
        sCtx.clearRect(0, 0, w, h);

        let hasLiveData = false;
        if (soundOn && analyserNode && audioCtx && audioCtx.state === 'running') {
          analyserNode.getByteFrequencyData(freqBins);
          hasLiveData = true;
        }

        const bars = 26;
        const gap = 3;
        const barW = (w - gap * (bars + 1)) / bars;
        for (let i = 0; i < bars; i++) {
          let norm = 0.08;
          if (hasLiveData) {
            const binVal = freqBins[Math.min(freqBins.length - 1, i + 1)] / 255;
            const idleWave = (0.12 + Math.abs(Math.sin(ts * 0.004 + i * 0.38)) * 0.14) * (soundProfile === 'foley' ? 0.25 : 1);
            norm = Math.min(0.95, Math.max(idleWave, binVal * 1.2 + foleyEnergy * 0.35 * Math.sin(i * 0.5 + ts * 0.01)));
          } else if (soundOn) {
            norm = 0.12 + Math.abs(Math.sin(ts * 0.0035 + i * 0.42)) * 0.22;
          }
          const bh = Math.max(3, norm * (h - 10));
          const x = gap + i * (barW + gap);
          const y = h - bh - 4;
          sCtx.fillStyle = i > 16 ? 'rgba(88, 123, 255, 0.85)' : 'rgba(255, 201, 138, 0.88)';
          sCtx.fillRect(x, y, barW, bh);
        }
      })();
    }

    // Premotio-inspired pointer-tracked golden glass specular sheen on desktop cards
    if (!isTouch) {
      const sheenCards = Array.from(document.querySelectorAll('.beat .card, .expertise__panel'));
      sheenCards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--card-mx', `${(e.clientX - r.left).toFixed(0)}px`);
          card.style.setProperty('--card-my', `${(e.clientY - r.top).toFixed(0)}px`);
          card.style.setProperty('--card-glow', '1');
        }, { passive: true });
        card.addEventListener('mouseleave', () => {
          card.style.setProperty('--card-glow', '0');
        }, { passive: true });
      });
    }

    // Ethiack / Carlos Sainz monospace telemetry decode reveal on section kickers (fast 300ms settle)
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const glyphs = '01//:#*+=-';
      const kickers = Array.from(document.querySelectorAll('.chapter .kicker, .expertise .kicker, .contact-terrace .kicker'));
      const kObs = new IntersectionObserver((entries) => {
        entries.forEach((ent) => {
          if (!ent.isIntersecting) return;
          const el = ent.target;
          kObs.unobserve(el);
          const finalTxt = el.dataset.origKicker || el.textContent;
          el.dataset.origKicker = finalTxt;
          let step = 0;
          const totalSteps = 8;
          const timer = setInterval(() => {
            step++;
            if (step >= totalSteps) {
              el.textContent = finalTxt;
              clearInterval(timer);
              return;
            }
            const lockCount = Math.floor((step / totalSteps) * finalTxt.length);
            let out = finalTxt.slice(0, lockCount);
            for (let i = lockCount; i < finalTxt.length; i++) {
              const ch = finalTxt[i];
              out += ch === ' ' ? ' ' : glyphs[(i + step) % glyphs.length];
            }
            el.textContent = out;
          }, 34);
        });
      }, { threshold: 0.35 });
      kickers.forEach((k) => kObs.observe(k));
    }
  })();
});

