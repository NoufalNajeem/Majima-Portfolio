// ============================================
// Manjima K — Cyber Security Engineer Portfolio
// Falling-Letter Hero & Cohesive Section Motion
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isPearlTheme = () => document.documentElement.dataset.theme === 'pearl';
  const isMobileViewport = () => window.matchMedia('(max-width: 768px)').matches;
  const getCanvasPalette = () => {
    if (isPearlTheme()) {
      const mobLight = isMobileViewport();
      return {
        bg: '#fff9fb',
        bgPanel: 'rgba(255, 255, 255, 0.94)',
        ink: '#111118',
        muted: '#525264',
        accent: mobLight ? '#e21456' : '#e11d48',
        bright: '#be123c',
        soft: '#fb7185',
        secondary: '#fb7185',
        cyan: mobLight ? '#e21456' : '#e11d48',
        coreFill: mobLight ? '#e21456' : '#e11d48',
        ring: mobLight ? 'rgba(226, 20, 86, 0.28)' : 'rgba(225, 29, 72, 0.28)',
        path: mobLight ? 'rgba(226, 20, 86, 0.42)' : 'rgba(225, 29, 72, 0.42)',
        rgbPrimary: mobLight ? '226, 20, 86' : '225, 29, 72',
        rgbBright: '190, 18, 60',
        rgbSecondary: '251, 113, 133',
        rgbHead: '17, 17, 24'
      };
    }
    if (isMobileViewport()) {
      return {
        bg: '#090710',
        bgPanel: 'rgba(18, 13, 32, 0.9)',
        ink: '#ebe6f7',
        muted: '#9d93ba',
        accent: '#7e52b5',
        bright: '#9e82c9',
        soft: '#b8a4d9',
        secondary: '#7c84bd',
        cyan: '#82a7c4',
        coreFill: '#ebe6f7',
        ring: 'rgba(126, 82, 181, 0.22)',
        path: 'rgba(126, 82, 181, 0.34)',
        rgbPrimary: '126, 82, 181',
        rgbBright: '158, 130, 201',
        rgbSecondary: '124, 132, 189',
        rgbHead: '224, 217, 242'
      };
    }
    return {
      bg: '#090710',
      bgPanel: 'rgba(18, 13, 34, 0.9)',
      ink: '#f3efff',
      muted: '#a89ec4',
      accent: '#a855f7',
      bright: '#c084fc',
      soft: '#e9d5ff',
      secondary: '#818cf8',
      cyan: '#67e8f9',
      coreFill: '#ffffff',
      ring: 'rgba(168, 85, 247, 0.24)',
      path: 'rgba(168, 85, 247, 0.38)',
      rgbPrimary: '168, 85, 247',
      rgbBright: '192, 132, 252',
      rgbSecondary: '129, 140, 248',
      rgbHead: '245, 243, 255'
    };
  };

  /* ---------- Theme Toggle (Default Dark Obsidian Violet / Light Rose White) ---------- */
  const themeToggleBtn = document.getElementById('themeToggle');
  const themeToggleLabel = document.getElementById('themeToggleLabel');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const syncThemeUi = () => {
    const pearl = isPearlTheme();
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-pressed', String(pearl));
      themeToggleBtn.setAttribute('aria-label', pearl ? 'Switch to Dark theme' : 'Switch to Light theme');
    }
    if (themeToggleLabel) {
      themeToggleLabel.textContent = pearl ? 'Dark' : 'Light';
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', pearl ? '#fff9fb' : '#090710');
    }
  };
  syncThemeUi();
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const nextPearl = !isPearlTheme();
      if (nextPearl) {
        document.documentElement.setAttribute('data-theme', 'pearl');
        try { localStorage.setItem('mk_theme', 'pearl'); } catch (e) {}
      } else {
        document.documentElement.removeAttribute('data-theme');
        try { localStorage.removeItem('mk_theme'); } catch (e) {}
      }
      syncThemeUi();
    });
  }

  /* ---------- Footer Year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 1. Full-Page Alphabet & Number Rain + Interactive Hover Aura & Ripples ---------- */
  const matrixCanvas = document.getElementById('matrixCanvas');
  if (matrixCanvas) {
    const ctx = matrixCanvas.getContext('2d');
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const fontSize = 15;
    const colStep = 24;
    const rowStep = 22;
    let streams = [];
    let pointer = { x: -999, y: -999, active: false };
    let smoothPointer = { x: -999, y: -999 };
    let lastRipplePos = { x: -999, y: -999 };
    let ripples = [];

    const randChar = () => glyphs[Math.floor(Math.random() * glyphs.length)];

    const initMatrix = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      matrixCanvas.width = w;
      matrixCanvas.height = h;
      const cols = Math.max(1, Math.floor(w / colStep));
      const maxRows = Math.ceil(h / rowStep) + 14;

      streams = Array.from({ length: cols }, (_, colIdx) => {
        const len = 8 + Math.floor(Math.random() * 8);
        const dropRow = Math.random() * maxRows;
        return {
          x: colIdx * colStep + 6,
          dropRow,
          lastIntRow: Math.floor(dropRow),
          speed: 0.055 + Math.random() * 0.075,
          chars: Array.from({ length: len }, randChar),
          tint: Math.random() > 0.35 ? 'violet' : 'indigo'
        };
      });
    };

    initMatrix();
    window.addEventListener('resize', initMatrix);

    const bgHoverDisabledMq = window.matchMedia('(max-width: 768px), (hover: none), (pointer: coarse)');

    const clearBgHover = () => {
      pointer.active = false;
      ripples = [];
      document.documentElement.style.setProperty('--bg-hover-opacity', '0');
    };

    if (bgHoverDisabledMq.matches) clearBgHover();
    bgHoverDisabledMq.addEventListener('change', (e) => {
      if (e.matches) clearBgHover();
    });

    const spawnRipple = (x, y, maxR = 130) => {
      if (prefersReducedMotion || bgHoverDisabledMq.matches) return;
      ripples.push({ x, y, r: 8, maxR, alpha: 0.55 });
      if (ripples.length > 10) ripples.shift();
    };

    window.addEventListener('mousemove', (e) => {
      if (bgHoverDisabledMq.matches) return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!pointer.active) {
        smoothPointer.x = e.clientX;
        smoothPointer.y = e.clientY;
        pointer.active = true;
        document.documentElement.style.setProperty('--bg-hover-opacity', '1');
      }
      if (Math.hypot(e.clientX - lastRipplePos.x, e.clientY - lastRipplePos.y) > 95) {
        lastRipplePos.x = e.clientX;
        lastRipplePos.y = e.clientY;
        spawnRipple(e.clientX, e.clientY, 110);
      }
    });

    window.addEventListener('click', (e) => {
      if (bgHoverDisabledMq.matches) return;
      spawnRipple(e.clientX, e.clientY, 175);
    });

    document.addEventListener('mouseleave', () => {
      pointer.active = false;
      document.documentElement.style.setProperty('--bg-hover-opacity', '0');
    });

    const drawStaticMatrix = () => {
      const pal = getCanvasPalette();
      ctx.clearRect(0, 0, matrixCanvas.width, matrixCanvas.height);
      ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
      streams.forEach((s) => {
        s.chars.forEach((ch, idx) => {
          const y = (s.dropRow - idx) * rowStep;
          if (y < -rowStep || y > matrixCanvas.height + rowStep) return;
          const alpha = Math.max(0.06, (1 - idx / s.chars.length) * 0.38);
          ctx.fillStyle = `rgba(${pal.rgbPrimary}, ${alpha.toFixed(3)})`;
          ctx.fillText(ch, s.x, y);
        });
      });
    };

    if (prefersReducedMotion) {
      drawStaticMatrix();
    } else {
      const animateMatrix = () => {
        if (document.hidden) {
          requestAnimationFrame(animateMatrix);
          return;
        }
        const pal = getCanvasPalette();
        if (pointer.active) {
          smoothPointer.x += (pointer.x - smoothPointer.x) * 0.16;
          smoothPointer.y += (pointer.y - smoothPointer.y) * 0.16;
          document.documentElement.style.setProperty('--mx', `${smoothPointer.x.toFixed(1)}px`);
          document.documentElement.style.setProperty('--my', `${smoothPointer.y.toFixed(1)}px`);
        }

        ctx.clearRect(0, 0, matrixCanvas.width, matrixCanvas.height);
        ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;

        for (const s of streams) {
          const curIntRow = Math.floor(s.dropRow);
          if (curIntRow !== s.lastIntRow) {
            s.lastIntRow = curIntRow;
            s.chars.pop();
            s.chars.unshift(randChar());
          } else if (Math.random() < 0.015) {
            const mutIdx = Math.floor(Math.random() * s.chars.length);
            s.chars[mutIdx] = randChar();
          }

          let streamBoost = 1;

          for (let idx = 0; idx < s.chars.length; idx++) {
            const y = (s.dropRow - idx) * rowStep;
            if (y < -rowStep || y > matrixCanvas.height + rowStep) continue;

            const fade = 1 - idx / s.chars.length;
            const dist = pointer.active ? Math.hypot(s.x - smoothPointer.x, y - smoothPointer.y) : 9999;

            if (dist < 155) {
              const intensity = 1 - dist / 155;
              streamBoost = Math.max(streamBoost, 1 + intensity * 0.55);
              const alpha = Math.min(0.95, 0.35 + fade * 0.6);
              ctx.fillStyle = intensity > 0.45
                ? `rgba(${pal.rgbHead}, ${alpha.toFixed(3)})`
                : `rgba(${pal.rgbBright}, ${alpha.toFixed(3)})`;
              ctx.fillText(s.chars[idx], s.x, y);
            } else if (idx === 0) {
              ctx.fillStyle = isPearlTheme()
                ? `rgba(${pal.rgbPrimary}, 0.8)`
                : (isMobileViewport() ? 'rgba(184, 163, 218, 0.42)' : 'rgba(233, 213, 255, 0.58)');
              ctx.fillText(s.chars[idx], s.x, y);
            } else {
              const baseAlpha = fade * (isPearlTheme() ? 0.34 : (isMobileViewport() ? 0.3 : 0.42));
              ctx.fillStyle = s.tint === 'indigo'
                ? `rgba(${pal.rgbSecondary}, ${baseAlpha.toFixed(3)})`
                : `rgba(${pal.rgbPrimary}, ${baseAlpha.toFixed(3)})`;
              ctx.fillText(s.chars[idx], s.x, y);
            }
          }

          s.dropRow += s.speed * streamBoost;
          if ((s.dropRow - s.chars.length) * rowStep > matrixCanvas.height) {
            s.dropRow = -Math.random() * 6;
            s.lastIntRow = Math.floor(s.dropRow);
          }
        }

        // Draw subtle expanding telemetry ripples on cursor glide / click
        ripples = ripples.filter((rp) => rp.alpha > 0.02);
        for (const rp of ripples) {
          rp.r += (rp.maxR - rp.r) * 0.08 + 1.4;
          rp.alpha *= 0.94;
          ctx.strokeStyle = `rgba(${pal.rgbBright}, ${rp.alpha.toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.stroke();
        }

        requestAnimationFrame(animateMatrix);
      };
      requestAnimationFrame(animateMatrix);
    }
  }

  /* ---------- 2. Hero Role Typewriter ---------- */
  const typedEl = document.getElementById('typed-text');
  const roles = [
    'Cyber Security Engineer',
    'VAPT & Penetration Testing',
    'Red Teaming & Exploit Validation',
    'ISO / CERT-In Compliance'
  ];

  if (typedEl) {
    if (prefersReducedMotion) {
      typedEl.textContent = roles[0];
    } else {
      let roleIdx = 0;
      let charIdx = roles[0].length;
      let deleting = true;

      const tickType = () => {
        const current = roles[roleIdx];
        if (!deleting) {
          charIdx++;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx === current.length) {
            deleting = true;
            setTimeout(tickType, 1700);
            return;
          }
        } else {
          charIdx--;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
          }
        }
        setTimeout(tickType, deleting ? 32 : 58);
      };
      setTimeout(tickType, 1400);
    }
  }

  /* ---------- 3. Cipher Scramble Helper ---------- */
  const cipherGlyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%&*';

  const scrambleText = (el, finalText, duration = 560) => {
    if (!el) return;
    if (el.children.length > 0) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const segments = [];
      let textNode;
      while ((textNode = walker.nextNode())) {
        if (textNode.textContent.trim().length > 0) {
          segments.push({ node: textNode, target: textNode.textContent });
        }
      }
      if (!segments.length || prefersReducedMotion) return;
      const totalLen = segments.reduce((sum, seg) => sum + seg.target.length, 0);
      let frame = 0;
      const totalFrames = Math.max(8, Math.round(duration / 28));
      clearInterval(el._cipherTimer);

      el._cipherTimer = setInterval(() => {
        frame++;
        let revealedLeft = Math.floor((frame / totalFrames) * totalLen);
        segments.forEach(({ node, target }) => {
          let out = '';
          for (let i = 0; i < target.length; i++) {
            const ch = target[i];
            if (ch === ' ' || ch === '\n' || ch === '·' || ch === '&' || ch === '/' || ch === ',' || ch === "'") {
              out += ch;
            } else if (revealedLeft > 0) {
              out += ch;
            } else {
              out += cipherGlyphs[Math.floor(Math.random() * cipherGlyphs.length)];
            }
            revealedLeft--;
          }
          node.textContent = out;
        });
        if (frame >= totalFrames) {
          segments.forEach(({ node, target }) => { node.textContent = target; });
          clearInterval(el._cipherTimer);
        }
      }, 28);
      return;
    }

    if (prefersReducedMotion) {
      el.textContent = finalText;
      return;
    }
    let frame = 0;
    const totalFrames = Math.max(8, Math.round(duration / 28));
    clearInterval(el._cipherTimer);

    el._cipherTimer = setInterval(() => {
      frame++;
      const revealed = Math.floor((frame / totalFrames) * finalText.length);
      let output = '';
      for (let i = 0; i < finalText.length; i++) {
        const ch = finalText[i];
        if (ch === ' ' || ch === '·' || ch === '&' || ch === '/') {
          output += ch;
        } else if (i < revealed) {
          output += ch;
        } else {
          output += cipherGlyphs[Math.floor(Math.random() * cipherGlyphs.length)];
        }
      }
      el.textContent = output;
      if (frame >= totalFrames) {
        el.textContent = finalText;
        clearInterval(el._cipherTimer);
      }
    }, 28);
  };

  /* ---------- 4. Scroll Reveal + Cipher Headings + Telemetry Bars ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const triggerRevealEffects = (el) => {
    el.classList.add('in-view');

    if (el.classList.contains('cipher-reveal')) {
      const target = el.dataset.cipher || el.textContent.trim();
      scrambleText(el, target, 620);
    }

    el.querySelectorAll('.cipher-reveal').forEach((child) => {
      const target = child.dataset.cipher || child.textContent.trim();
      scrambleText(child, target, 620);
    });

    el.querySelectorAll('.neo-bar-fill, .kpi-bar-fill').forEach((bar) => {
      const targetWidth = bar.getAttribute('data-width');
      if (targetWidth) bar.style.width = targetWidth;
    });
  };

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(triggerRevealEffects);
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          triggerRevealEffects(entry.target);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- 5. Animated Hero Stat Counters ---------- */
  const counters = document.querySelectorAll('.stat-num');
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    if (prefersReducedMotion || target === 0) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => counterObserver.observe(el));
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------- 6. Skills Split-Rail Inspector + Animated Stage & Widgets ---------- */
  const skillsInspector = document.getElementById('skillsInspector');
  const railItems = Array.from(document.querySelectorAll('#skillsRail .rail-item'));
  const railIndicator = document.getElementById('railIndicator');
  const stageIndex = document.getElementById('stageIndex');
  const stageBadge = document.getElementById('stageBadge');
  const stageCount = document.getElementById('stageCount');
  const stageTitle = document.getElementById('stageTitle');
  const stageMeterFill = document.getElementById('stageMeterFill');
  const stageTools = document.getElementById('stageTools');
  const stageWidgetLabel = document.getElementById('stageWidgetLabel');
  const skillWidgetCanvas = document.getElementById('skillWidgetCanvas');
  const skillsMobileDeck = document.getElementById('skillsMobileDeck');
  const skillsDots = document.getElementById('skillsDots');
  const filterButtons = document.querySelectorAll('.filter-btn');

  let currentWidgetType = 'vapt';

  if (skillWidgetCanvas) {
    const wCtx = skillWidgetCanvas.getContext('2d');
    let wt = 0;

    const drawSkillWidget = () => {
      const w = skillWidgetCanvas.width;
      const h = skillWidgetCanvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const pal = getCanvasPalette();
      wCtx.clearRect(0, 0, w, h);

      if (currentWidgetType === 'vapt') {
        // Target reticle + sweeping radar + pulsing exploit blip
        [48, 30, 14].forEach((r, idx) => {
          wCtx.strokeStyle = idx === 0 ? `rgba(${pal.rgbBright}, 0.65)` : `rgba(${pal.rgbSecondary}, 0.5)`;
          wCtx.lineWidth = 1.2;
          wCtx.beginPath();
          wCtx.arc(cx, cy, r, wt * (idx % 2 === 0 ? 1 : -1), wt * (idx % 2 === 0 ? 1 : -1) + Math.PI * 1.45);
          wCtx.stroke();
        });
        // Crosshairs
        wCtx.strokeStyle = `rgba(${pal.rgbPrimary}, 0.4)`;
        wCtx.beginPath();
        wCtx.moveTo(cx - 54, cy); wCtx.lineTo(cx + 54, cy);
        wCtx.moveTo(cx, cy - 54); wCtx.lineTo(cx, cy + 54);
        wCtx.stroke();
        // Radar sweep ray
        wCtx.strokeStyle = pal.bright;
        wCtx.lineWidth = 1.6;
        wCtx.beginPath();
        wCtx.moveTo(cx, cy);
        wCtx.lineTo(cx + Math.cos(wt * 1.8) * 48, cy + Math.sin(wt * 1.8) * 48);
        wCtx.stroke();
        // Blip + core
        const bx = cx + Math.cos(1.1) * 28;
        const by = cy + Math.sin(1.1) * 28;
        wCtx.fillStyle = `rgba(${pal.rgbSecondary}, ${0.45 + 0.55 * Math.abs(Math.sin(wt * 3))})`;
        wCtx.beginPath();
        wCtx.arc(bx, by, 3.5, 0, Math.PI * 2);
        wCtx.fill();
      } else if (currentWidgetType === 'network') {
        // Segmented mesh + firewall arc + traveling packet
        wCtx.strokeStyle = `rgba(${pal.rgbBright}, 0.8)`;
        wCtx.lineWidth = 1.6;
        wCtx.beginPath();
        wCtx.arc(cx, cy, 46, -Math.PI * 0.7, Math.PI * 0.7);
        wCtx.stroke();

        const pts = [];
        for (let i = 0; i < 5; i++) {
          const a = wt * 0.6 + (i * Math.PI * 2) / 5;
          pts.push({ x: cx + Math.cos(a) * 32, y: cy + Math.sin(a) * 32 });
        }
        wCtx.strokeStyle = `rgba(${pal.rgbSecondary}, 0.52)`;
        wCtx.lineWidth = 1.1;
        for (let i = 0; i < pts.length; i++) {
          const n = pts[(i + 1) % pts.length];
          const m = pts[(i + 2) % pts.length];
          wCtx.beginPath();
          wCtx.moveTo(pts[i].x, pts[i].y); wCtx.lineTo(n.x, n.y);
          wCtx.moveTo(pts[i].x, pts[i].y); wCtx.lineTo(m.x, m.y);
          wCtx.stroke();
        }
        pts.forEach((p, idx) => {
          wCtx.fillStyle = idx === 0 ? pal.secondary : pal.accent;
          wCtx.beginPath();
          wCtx.arc(p.x, p.y, 3, 0, Math.PI * 2);
          wCtx.fill();
        });
      } else if (currentWidgetType === 'cloud') {
        // 3D rotating wireframe container cube + inner pod core
        const size = 28;
        const raw = [
          [-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],
          [-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]
        ];
        const cosY = Math.cos(wt * 0.9), sinY = Math.sin(wt * 0.9);
        const cosX = Math.cos(wt * 0.55), sinX = Math.sin(wt * 0.55);
        const proj = raw.map(([x, y, z]) => {
          const x1 = x * cosY - z * sinY;
          const z1 = x * sinY + z * cosY;
          const y2 = y * cosX - z1 * sinX;
          return [cx + x1 * size, cy + y2 * size];
        });
        const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
        wCtx.strokeStyle = `rgba(${pal.rgbBright}, 0.85)`;
        wCtx.lineWidth = 1.4;
        edges.forEach(([a, b]) => {
          wCtx.beginPath();
          wCtx.moveTo(proj[a][0], proj[a][1]);
          wCtx.lineTo(proj[b][0], proj[b][1]);
          wCtx.stroke();
        });
        wCtx.fillStyle = pal.secondary;
        wCtx.beginPath();
        wCtx.arc(cx, cy, 4 + Math.sin(wt * 3) * 1.2, 0, Math.PI * 2);
        wCtx.fill();
      } else if (currentWidgetType === 'iam') {
        // Counter-rotating concentric auth gate rings + lock core
        for (let r = 0; r < 3; r++) {
          const rad = 46 - r * 12;
          const dir = r % 2 === 0 ? 1 : -1;
          wCtx.strokeStyle = r === 1 ? `rgba(${pal.rgbSecondary}, 0.85)` : `rgba(${pal.rgbBright}, 0.8)`;
          wCtx.lineWidth = 1.6;
          for (let seg = 0; seg < 3; seg++) {
            const start = wt * dir + (seg * Math.PI * 2) / 3;
            wCtx.beginPath();
            wCtx.arc(cx, cy, rad, start, start + 1.2);
            wCtx.stroke();
          }
        }
        wCtx.fillStyle = pal.bright;
        wCtx.beginPath();
        wCtx.arc(cx, cy, 5, 0, Math.PI * 2);
        wCtx.fill();
      } else if (currentWidgetType === 'frameworks') {
        // Triangulated defense geometry + 4 orbiting framework nodes
        wCtx.strokeStyle = `rgba(${pal.rgbBright}, 0.8)`;
        wCtx.lineWidth = 1.5;
        wCtx.beginPath();
        for (let i = 0; i < 3; i++) {
          const a = wt * 0.7 + (i * Math.PI * 2) / 3;
          const px = cx + Math.cos(a) * 34;
          const py = cy + Math.sin(a) * 34;
          if (i === 0) wCtx.moveTo(px, py);
          else wCtx.lineTo(px, py);
        }
        wCtx.closePath();
        wCtx.stroke();

        wCtx.strokeStyle = `rgba(${pal.rgbSecondary}, 0.42)`;
        wCtx.beginPath();
        wCtx.arc(cx, cy, 48, 0, Math.PI * 2);
        wCtx.stroke();

        for (let i = 0; i < 4; i++) {
          const a = -wt + (i * Math.PI) / 2;
          wCtx.fillStyle = i % 2 === 0 ? pal.bright : pal.secondary;
          wCtx.beginPath();
          wCtx.arc(cx + Math.cos(a) * 48, cy + Math.sin(a) * 48, 3.5, 0, Math.PI * 2);
          wCtx.fill();
        }
      } else if (currentWidgetType === 'compliance') {
        // 4-Pillar ISO Audit Shield + rotating verification ring
        wCtx.strokeStyle = `rgba(${pal.rgbBright}, 0.88)`;
        wCtx.lineWidth = 1.6;
        wCtx.beginPath();
        wCtx.moveTo(cx, cy - 42);
        wCtx.lineTo(cx + 34, cy - 24);
        wCtx.lineTo(cx + 34, cy + 4);
        wCtx.quadraticCurveTo(cx + 30, cy + 32, cx, cy + 46);
        wCtx.quadraticCurveTo(cx - 30, cy + 32, cx - 34, cy + 4);
        wCtx.lineTo(cx - 34, cy - 24);
        wCtx.closePath();
        wCtx.stroke();

        // Checkmark pulse inside shield
        wCtx.strokeStyle = pal.secondary;
        wCtx.lineWidth = 2;
        wCtx.beginPath();
        wCtx.moveTo(cx - 12, cy + 2);
        wCtx.lineTo(cx - 3, cy + 12);
        wCtx.lineTo(cx + 15, cy - 10);
        wCtx.stroke();

        // 4 ISO orbital dots
        for (let i = 0; i < 4; i++) {
          const a = wt * 0.8 + (i * Math.PI) / 2;
          wCtx.fillStyle = pal.bright;
          wCtx.beginPath();
          wCtx.arc(cx + Math.cos(a) * 52, cy + Math.sin(a) * 52, 2.5, 0, Math.PI * 2);
          wCtx.fill();
        }
      } else if (currentWidgetType === 'os') {
        // Kernel Ring 0 -> Ring 3 topology
        [16, 30, 46].forEach((r, idx) => {
          wCtx.strokeStyle = idx === 0 ? pal.bright : `rgba(${pal.rgbSecondary}, 0.65)`;
          wCtx.lineWidth = 1.4;
          wCtx.beginPath();
          wCtx.arc(cx, cy, r, 0, Math.PI * 2);
          wCtx.stroke();

          const a = wt * (1.5 - idx * 0.35);
          wCtx.fillStyle = pal.ink;
          wCtx.beginPath();
          wCtx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 3, 0, Math.PI * 2);
          wCtx.fill();
        });
        wCtx.fillStyle = pal.accent;
        wCtx.beginPath();
        wCtx.arc(cx, cy, 4, 0, Math.PI * 2);
        wCtx.fill();
      } else if (currentWidgetType === 'scripting') {
        // Dual animated signal waves inside circular scope
        wCtx.strokeStyle = `rgba(${pal.rgbPrimary}, 0.4)`;
        wCtx.lineWidth = 1.2;
        wCtx.beginPath();
        wCtx.arc(cx, cy, 48, 0, Math.PI * 2);
        wCtx.stroke();

        [0, 1.5].forEach((phase, idx) => {
          wCtx.strokeStyle = idx === 0 ? pal.bright : pal.secondary;
          wCtx.lineWidth = 1.6;
          wCtx.beginPath();
          for (let x = -38; x <= 38; x += 2) {
            const amp = 16 * Math.cos((x / 38) * (Math.PI / 2));
            const y = Math.sin(x * 0.14 + wt * 3 + phase) * amp;
            if (x === -38) wCtx.moveTo(cx + x, cy + y);
            else wCtx.lineTo(cx + x, cy + y);
          }
          wCtx.stroke();
        });
      } else {
        // siem: Radial telemetry equalizer bars + monitor core
        const bars = 16;
        for (let i = 0; i < bars; i++) {
          const a = (i * Math.PI * 2) / bars + wt * 0.4;
          const len = 14 + Math.abs(Math.sin(wt * 2.8 + i * 0.7)) * 22;
          wCtx.strokeStyle = i % 2 === 0 ? pal.bright : pal.secondary;
          wCtx.lineWidth = 2.2;
          wCtx.beginPath();
          wCtx.moveTo(cx + Math.cos(a) * 16, cy + Math.sin(a) * 16);
          wCtx.lineTo(cx + Math.cos(a) * (16 + len), cy + Math.sin(a) * (16 + len));
          wCtx.stroke();
        }
        wCtx.fillStyle = isPearlTheme() ? '#111118' : '#e9d5ff';
        wCtx.beginPath();
        wCtx.arc(cx, cy, 4.5, 0, Math.PI * 2);
        wCtx.fill();
      }

      if (!prefersReducedMotion) {
        wt += 0.025;
        requestAnimationFrame(drawSkillWidget);
      }
    };
    drawSkillWidget();
  }

  if (skillsInspector && railItems.length) {
    let activeRailItem = railItems[0];
    let skillCycleTimer = null;

    let deckAutoScrollLock = false;
    let deckLockTimer = null;

    const escapeSkillHtml = (s) =>
      String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const buildMobileSkillDeck = () => {
      const visibleItems = railItems.filter((el) => !el.classList.contains('is-hidden'));
      const total = visibleItems.length;

      if (skillsMobileDeck) {
        skillsMobileDeck.innerHTML = visibleItems
          .map((el, idx) => {
            const name = escapeSkillHtml(el.dataset.name || '');
            const badge = escapeSkillHtml(el.dataset.badge || '');
            const level = escapeSkillHtml(el.dataset.level || 'expert');
            const score = Number(el.dataset.score || 80);
            const tools = (el.dataset.tools || '').split('|').filter(Boolean);
            const idxStr = `${String(idx + 1).padStart(2, '0')} // ${String(total).padStart(2, '0')}`;
            const toolsHtml = tools
              .map((t) => `<span class="stage-tool"><span class="tool-slash">/</span> ${escapeSkillHtml(t)}</span>`)
              .join('');

            return `
              <div class="skill-mobile-card" data-deck-idx="${idx}">
                <div class="stage-meta">
                  <span class="stage-index">${idxStr}</span>
                  <span class="skill-level level-${level}">${badge}</span>
                  <span class="stage-count">${tools.length} tools</span>
                </div>
                <h3 class="stage-title">${name}</h3>
                <div class="stage-meter-wrap" aria-hidden="true">
                  <div class="stage-meter-track">
                    <div class="stage-meter-fill" style="width: ${score}%"></div>
                  </div>
                </div>
                <div class="stage-tools">${toolsHtml}</div>
              </div>`;
          })
          .join('');
        skillsMobileDeck.scrollLeft = 0;
      }

      if (skillsDots) {
        skillsDots.innerHTML = '';
        visibleItems.forEach((vItem, idx) => {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = idx === 0 ? 'skill-dot is-active' : 'skill-dot';
          dot.setAttribute('aria-label', vItem.dataset.name || `Skill ${idx + 1}`);
          dot.setAttribute('aria-selected', String(idx === 0));
          dot.addEventListener('click', () => {
            stopSkillAutoCycle();
            activateSkillDomain(vItem, true, true);
            startSkillAutoCycle();
          });
          skillsDots.appendChild(dot);
        });
      }
    };

    const moveIndicator = (item) => {
      if (!railIndicator || !item || item.classList.contains('is-hidden')) return;
      railIndicator.style.height = `${item.offsetHeight}px`;
      railIndicator.style.transform = `translateY(${item.offsetTop}px)`;
    };

    const activateSkillDomain = (item, animateText = true, scrollDeck = true) => {
      if (!item || item.classList.contains('is-hidden')) return;
      activeRailItem = item;

      const visibleItems = railItems.filter((el) => !el.classList.contains('is-hidden'));
      const pos = visibleItems.indexOf(item) + 1;
      const total = visibleItems.length;

      railItems.forEach((el) => {
        const isCurrent = el === item;
        el.classList.toggle('is-active', isCurrent);
        el.setAttribute('aria-selected', String(isCurrent));
      });

      moveIndicator(item);

      const name = item.dataset.name || '';
      const badge = item.dataset.badge || '';
      const level = item.dataset.level || 'expert';
      const score = item.dataset.score || '80';
      const tools = (item.dataset.tools || '').split('|').filter(Boolean);
      currentWidgetType = item.dataset.widget || 'vapt';

      if (stageWidgetLabel) {
        const wLabel = item.dataset.widgetLabel || 'SCAN // ACTIVE';
        if (animateText) {
          scrambleText(stageWidgetLabel, wLabel, 300);
        } else {
          stageWidgetLabel.textContent = wLabel;
        }
      }
      if (stageIndex) {
        stageIndex.textContent = `${String(pos).padStart(2, '0')} // ${String(total).padStart(2, '0')}`;
      }
      if (stageBadge) {
        stageBadge.textContent = badge;
        stageBadge.className = `skill-level level-${level}`;
      }
      if (stageCount) {
        stageCount.textContent = `${tools.length} tools`;
      }
      if (stageTitle) {
        if (animateText) {
          scrambleText(stageTitle, name, 360);
        } else {
          stageTitle.textContent = name;
        }
      }
      if (stageMeterFill) {
        stageMeterFill.style.width = `${score}%`;
      }
      if (stageTools) {
        stageTools.innerHTML = '';
        tools.forEach((tool, idx) => {
          const span = document.createElement('span');
          span.className = 'stage-tool';
          span.style.animationDelay = prefersReducedMotion ? '0ms' : `${idx * 38}ms`;

          const slash = document.createElement('span');
          slash.className = 'tool-slash';
          slash.textContent = '/';

          span.appendChild(slash);
          span.appendChild(document.createTextNode(' ' + tool));
          stageTools.appendChild(span);
        });
      }

      if (skillsDots) {
        skillsDots.querySelectorAll('.skill-dot').forEach((dot, idx) => {
          const isCurr = idx === pos - 1;
          dot.classList.toggle('is-active', isCurr);
          dot.setAttribute('aria-selected', String(isCurr));
        });
      }

      // Scroll physically to the matching glass card box on mobile
      const isMobileView = window.matchMedia('(max-width: 768px)').matches;
      if (isMobileView && scrollDeck && skillsMobileDeck) {
        const targetCard = skillsMobileDeck.querySelector(`.skill-mobile-card[data-deck-idx="${pos - 1}"]`);
        if (targetCard) {
          deckAutoScrollLock = true;
          clearTimeout(deckLockTimer);
          const targetLeft = skillsMobileDeck.scrollLeft + (targetCard.getBoundingClientRect().left - skillsMobileDeck.getBoundingClientRect().left);
          skillsMobileDeck.scrollTo({ left: Math.max(0, targetLeft), behavior: animateText ? 'smooth' : 'auto' });
          deckLockTimer = setTimeout(() => { deckAutoScrollLock = false; }, 550);
        }
      }

      // Keep active pill centered horizontally on mobile rail without vertical page jump
      const railWrap = item.parentElement;
      if (railWrap && isMobileView) {
        const targetLeft = item.offsetLeft - (railWrap.clientWidth - item.offsetWidth) / 2;
        railWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
    };

    const stopSkillAutoCycle = () => {
      clearInterval(skillCycleTimer);
      skillCycleTimer = null;
    };

    const startSkillAutoCycle = () => {
      if (prefersReducedMotion || skillCycleTimer) return;
      skillCycleTimer = setInterval(() => {
        if (document.hidden) return;
        const visible = railItems.filter((el) => !el.classList.contains('is-hidden'));
        if (visible.length <= 1) return;
        const currIdx = visible.indexOf(activeRailItem);
        const nextItem = visible[(currIdx + 1) % visible.length];
        activateSkillDomain(nextItem, true, true);
      }, 3600);
    };

    railItems.forEach((item) => {
      item.addEventListener('mouseenter', () => {
        stopSkillAutoCycle();
        if (item !== activeRailItem) activateSkillDomain(item, true, true);
      });
      item.addEventListener('click', () => {
        stopSkillAutoCycle();
        activateSkillDomain(item, true, true);
      });
    });

    skillsInspector.addEventListener('mouseleave', () => {
      startSkillAutoCycle();
    });

    if (skillsMobileDeck) {
      let deckRaf = null;
      const syncFromDeckScroll = () => {
        if (deckAutoScrollLock) return;
        const cards = Array.from(skillsMobileDeck.querySelectorAll('.skill-mobile-card'));
        const visible = railItems.filter((el) => !el.classList.contains('is-hidden'));
        if (!cards.length || !visible.length) return;
        const deckLeft = skillsMobileDeck.getBoundingClientRect().left;
        let bestIdx = 0;
        let bestDist = Infinity;
        cards.forEach((card, i) => {
          const dist = Math.abs(card.getBoundingClientRect().left - deckLeft);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        });
        const targetItem = visible[bestIdx];
        if (targetItem && targetItem !== activeRailItem) {
          activateSkillDomain(targetItem, true, false);
        }
      };

      skillsMobileDeck.addEventListener('scroll', () => {
        if (deckRaf) return;
        deckRaf = requestAnimationFrame(() => {
          deckRaf = null;
          syncFromDeckScroll();
        });
      }, { passive: true });
      skillsMobileDeck.addEventListener('scrollend', syncFromDeckScroll, { passive: true });
      skillsMobileDeck.addEventListener('touchstart', () => {
        deckAutoScrollLock = false;
        stopSkillAutoCycle();
      }, { passive: true });
      skillsMobileDeck.addEventListener('touchend', () => {
        startSkillAutoCycle();
      }, { passive: true });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach((b) => b.classList.toggle('active', b === btn));

        railItems.forEach((item) => {
          const match = filter === 'all' || item.dataset.level === filter;
          item.classList.toggle('is-hidden', !match);
        });

        buildMobileSkillDeck();
        const firstVisible = railItems.find((el) => !el.classList.contains('is-hidden'));
        if (firstVisible) {
          requestAnimationFrame(() => activateSkillDomain(firstVisible, true, true));
        }
      });
    });

    buildMobileSkillDeck();
    window.addEventListener('resize', () => moveIndicator(activeRailItem));
    requestAnimationFrame(() => activateSkillDomain(railItems[0], false, false));
    startSkillAutoCycle();
  }

  /* ---------- 8. Experience Career Topology Graph Canvas ---------- */
  const topoCanvas = document.getElementById('topoCanvas');
  const expTopology = document.getElementById('expTopology');
  const topoPills = Array.from(document.querySelectorAll('.topo-pill'));
  const expDateEl = document.getElementById('expDate');
  const expStateEl = document.getElementById('expState');
  const expRoleEl = document.getElementById('expRole');
  const expCompanyEl = document.getElementById('expCompany');
  const expBulletsEl = document.getElementById('expBullets');
  const expWidgetCanvas = document.getElementById('expWidgetCanvas');
  const expWidgetTag = document.getElementById('expWidgetTag');
  const expWidgetMetric = document.getElementById('expWidgetMetric');

  if (topoCanvas && expTopology) {
    const expEntries = [
      {
        date: 'Sep 2025 – Present',
        state: 'ACTIVE',
        isActive: true,
        widgetTag: 'JOHN & SMITH // KOCHI',
        widgetMetric: '20+ APPS · 50% RISK CUT · 100% READY',
        role: 'Cyber Security Engineer',
        company: 'John & Smith — Kochi, Kerala',
        bullets: [
          'Conducted end-to-end VAPT on <strong>20+ web and mobile applications</strong>, reducing exploitable risk by <strong>50%</strong>.',
          'Led CERT-In engagement activities — security assessments, documentation, and executive-level reporting.',
          'Maintained CERT-In empanelment compliance, sustaining <strong>100% audit readiness</strong>.',
          'Applied OWASP Top 10, MITRE ATT&amp;CK, and Cyber Kill Chain methodologies to prioritize remediation.'
        ]
      },
      {
        date: 'Sep 2024 – Sep 2025',
        state: 'COMMITTED',
        isActive: false,
        widgetTag: 'JOHN & SMITH // KOZHIKODE',
        widgetMetric: '4 ISO · 55% POSTURE · 70% LESS RISK',
        role: 'Associate Cyber Security Test Engineer',
        company: 'John & Smith — Kozhikode, Kerala',
        bullets: [
          'Performed detailed VAPT on <strong>15+ web applications</strong> and networks, reducing attack surface by <strong>45%</strong>.',
          'Executed real-world red team simulations, successfully bypassing security controls and improving security posture by <strong>55%</strong>.',
          'Led implementation of ISO 27001, ISO 9001, ISO 20000-1 &amp; ISO 27701 — <strong>100% audit clearance</strong>, <strong>70% less compliance risk</strong>.',
          'Conducted network security audits, cutting unauthorized access attempts by <strong>60%</strong>.'
        ]
      },
      {
        date: 'Jul 2023 – Aug 2024',
        state: 'ARCHIVED',
        isActive: false,
        widgetTag: 'TECHBYHEART // KOCHI',
        widgetMetric: '10+ CLIENTS · 40% POSTURE UP',
        role: 'Cyber Security Analyst',
        company: 'TechByHeart — Kochi, India',
        bullets: [
          'Conducted penetration testing across <strong>10+ client environments</strong> to identify vulnerabilities.',
          'Produced structured risk reports that improved client security posture by <strong>40%</strong>.',
          'Performed network and web application vulnerability scans using automated and manual techniques, validating findings through manual exploitation.',
          'Executed authenticated and unauthenticated penetration tests, uncovering privilege escalation and lateral movement paths later confirmed with clients.'
        ]
      }
    ];

    const topoNodes = [
      { expIdx: 2, rx: 0.16, ry: 0.56, label: 'TechByHeart', sub: 'Jul 2023 – Aug 2024' },
      { expIdx: 1, rx: 0.50, ry: 0.34, label: 'John & Smith (Kozhikode)', sub: 'Sep 2024 – Sep 2025' },
      { expIdx: 0, rx: 0.84, ry: 0.56, label: 'John & Smith (Kochi)', sub: 'Sep 2025 – Present' }
    ];

    const getNodePos = (n, idx, width) => {
      if (width <= 560) {
        if (idx === 0) return { x: 22, align: 'left', textX: 6 };
        if (idx === 2) return { x: width - 22, align: 'right', textX: width - 6 };
        return { x: width * 0.5, align: 'center', textX: width * 0.5 };
      }
      const x = width * n.rx;
      return { x, align: 'center', textX: x };
    };

    const tCtx = topoCanvas.getContext('2d');
    let activeExp = 0;
    let hoveredNode = -1;
    let pktT = 0;

    const selectExperience = (expIdx, animateText = true) => {
      activeExp = expIdx;
      const entry = expEntries[expIdx];
      if (!entry) return;

      topoPills.forEach((pill) => {
        const match = Number(pill.dataset.exp) === expIdx;
        pill.classList.toggle('is-active', match);
        pill.setAttribute('aria-selected', String(match));
      });

      if (expDateEl) expDateEl.textContent = entry.date;
      if (expStateEl) {
        expStateEl.textContent = entry.state;
        expStateEl.className = entry.isActive ? 'log-state state-active' : 'log-state';
      }
      if (expRoleEl) {
        if (animateText) {
          scrambleText(expRoleEl, entry.role, 360);
        } else {
          expRoleEl.textContent = entry.role;
        }
      }
      if (expCompanyEl) expCompanyEl.textContent = entry.company;
      if (expWidgetTag) {
        if (animateText) scrambleText(expWidgetTag, entry.widgetTag, 320);
        else expWidgetTag.textContent = entry.widgetTag;
      }
      if (expWidgetMetric) {
        if (animateText) scrambleText(expWidgetMetric, entry.widgetMetric, 360);
        else expWidgetMetric.textContent = entry.widgetMetric;
      }
      if (expBulletsEl) {
        expBulletsEl.innerHTML = '';
        entry.bullets.forEach((html, i) => {
          const li = document.createElement('li');
          li.style.animationDelay = prefersReducedMotion ? '0ms' : `${i * 55}ms`;
          li.innerHTML = html;
          expBulletsEl.appendChild(li);
        });
      }
    };

    const resizeTopo = () => {
      const wrap = topoCanvas.parentElement;
      topoCanvas.width = Math.max(280, wrap.clientWidth);
      topoCanvas.height = Math.max(150, Math.round(topoCanvas.getBoundingClientRect().height) || 190);
    };
    resizeTopo();
    window.addEventListener('resize', resizeTopo);

    const drawTopo = () => {
      const w = topoCanvas.width;
      const h = topoCanvas.height;
      const isNarrow = w <= 560;
      const pal = getCanvasPalette();
      tCtx.clearRect(0, 0, w, h);

      const pts = topoNodes.map((n, idx) => {
        const pos = getNodePos(n, idx, w);
        return {
          ...n,
          x: pos.x,
          align: pos.align,
          textX: pos.textX,
          y: h * n.ry
        };
      });

      // Quadratic career route paths
      tCtx.strokeStyle = pal.path;
      tCtx.lineWidth = 2;
      tCtx.beginPath();
      tCtx.moveTo(pts[0].x, pts[0].y);
      tCtx.quadraticCurveTo((pts[0].x + pts[1].x) / 2, h * 0.2, pts[1].x, pts[1].y);
      tCtx.quadraticCurveTo((pts[1].x + pts[2].x) / 2, h * 0.2, pts[2].x, pts[2].y);
      tCtx.stroke();

      // Traveling telemetry packets along the route
      if (!prefersReducedMotion) {
        pktT = (pktT + 0.009) % 1;
        [pktT, (pktT + 0.5) % 1].forEach((progress) => {
          let px, py;
          if (progress < 0.5) {
            const t = progress * 2;
            const cx = (pts[0].x + pts[1].x) / 2;
            const cy = h * 0.2;
            px = (1 - t) * (1 - t) * pts[0].x + 2 * (1 - t) * t * cx + t * t * pts[1].x;
            py = (1 - t) * (1 - t) * pts[0].y + 2 * (1 - t) * t * cy + t * t * pts[1].y;
          } else {
            const t = (progress - 0.5) * 2;
            const cx = (pts[1].x + pts[2].x) / 2;
            const cy = h * 0.2;
            px = (1 - t) * (1 - t) * pts[1].x + 2 * (1 - t) * t * cx + t * t * pts[2].x;
            py = (1 - t) * (1 - t) * pts[1].y + 2 * (1 - t) * t * cy + t * t * pts[2].y;
          }
          tCtx.save();
          tCtx.shadowColor = pal.accent;
          tCtx.shadowBlur = 8;
          tCtx.fillStyle = pal.accent;
          tCtx.beginPath();
          tCtx.arc(px, py, 3.6, 0, Math.PI * 2);
          tCtx.fill();
          tCtx.shadowBlur = 0;
          tCtx.fillStyle = '#ffffff';
          tCtx.beginPath();
          tCtx.arc(px, py, 1.5, 0, Math.PI * 2);
          tCtx.fill();
          tCtx.restore();
        });
      }

      // Nodes & labels
      const pearlTopo = isPearlTheme();
      const pulseWave = (Math.sin(pktT * Math.PI * 4) + 1) * 0.5;
      pts.forEach((n) => {
        const isActive = n.expIdx === activeExp;
        const isHot = n.expIdx === hoveredNode;

        if (isActive || isHot) {
          tCtx.strokeStyle = `rgba(${pal.rgbPrimary}, ${(0.24 + pulseWave * 0.28).toFixed(2)})`;
          tCtx.lineWidth = 1.5;
          tCtx.beginPath();
          tCtx.arc(n.x, n.y, (isActive ? 14 : 12) + pulseWave * 4, 0, Math.PI * 2);
          tCtx.stroke();

          tCtx.fillStyle = `rgba(${pal.rgbPrimary}, 0.12)`;
          tCtx.beginPath();
          tCtx.arc(n.x, n.y, isActive ? 16 : 13, 0, Math.PI * 2);
          tCtx.fill();
        }

        tCtx.fillStyle = isActive ? pal.accent : (pearlTopo ? '#ffffff' : pal.bg);
        tCtx.strokeStyle = isActive ? (pearlTopo ? '#ffffff' : pal.bright) : pal.accent;
        tCtx.lineWidth = isActive ? 2.4 : 2;
        tCtx.beginPath();
        tCtx.arc(n.x, n.y, isActive ? 9 : 6.8, 0, Math.PI * 2);
        tCtx.fill();
        tCtx.stroke();

        if (isActive) {
          tCtx.fillStyle = '#ffffff';
          tCtx.beginPath();
          tCtx.arc(n.x, n.y, 2.8, 0, Math.PI * 2);
          tCtx.fill();
        } else {
          tCtx.fillStyle = pal.accent;
          tCtx.beginPath();
          tCtx.arc(n.x, n.y, 2.1, 0, Math.PI * 2);
          tCtx.fill();
        }

        tCtx.fillStyle = isActive ? pal.ink : pal.muted;
        tCtx.font = isNarrow
          ? (isActive ? 'bold 11.5px "JetBrains Mono", monospace' : '11px "JetBrains Mono", monospace')
          : (isActive ? 'bold 13px "JetBrains Mono", monospace' : '12px "JetBrains Mono", monospace');
        tCtx.textAlign = n.align;
        tCtx.fillText(n.label, n.textX, n.y + (isNarrow ? 26 : 30));

        tCtx.fillStyle = pal.bright;
        tCtx.font = isNarrow ? '9.5px "JetBrains Mono", monospace' : '11px "JetBrains Mono", monospace';
        tCtx.fillText(n.sub, n.textX, n.y + (isNarrow ? 42 : 48));
      });

      if (!prefersReducedMotion) {
        requestAnimationFrame(drawTopo);
      }
    };

    const hitTestNode = (clientX, clientY) => {
      const rect = topoCanvas.getBoundingClientRect();
      const mx = clientX - rect.left;
      const my = clientY - rect.top;
      const w = rect.width;
      const h = rect.height;
      const hitRadius = w <= 560 ? 58 : 42;
      for (let idx = 0; idx < topoNodes.length; idx++) {
        const n = topoNodes[idx];
        const nx = getNodePos(n, idx, w).x;
        const ny = h * n.ry;
        if (Math.hypot(nx - mx, ny - my) < hitRadius) {
          return n.expIdx;
        }
      }
      return -1;
    };

    topoCanvas.addEventListener('mousemove', (e) => {
      const hit = hitTestNode(e.clientX, e.clientY);
      hoveredNode = hit;
      topoCanvas.style.cursor = hit >= 0 ? 'pointer' : 'default';
      if (hit >= 0 && hit !== activeExp) {
        selectExperience(hit, true);
      }
    });

    topoCanvas.addEventListener('mouseleave', () => {
      hoveredNode = -1;
      topoCanvas.style.cursor = 'default';
    });

    topoCanvas.addEventListener('click', (e) => {
      const hit = hitTestNode(e.clientX, e.clientY);
      if (hit >= 0) selectExperience(hit, true);
    });

    topoPills.forEach((pill) => {
      pill.addEventListener('click', () => selectExperience(Number(pill.dataset.exp), true));
      pill.addEventListener('mouseenter', () => {
        const idx = Number(pill.dataset.exp);
        if (idx !== activeExp) selectExperience(idx, true);
      });
    });

    selectExperience(0, false);
    drawTopo();

    // Role-specific left-side animated widget (#expWidgetCanvas)
    if (expWidgetCanvas) {
      const ewCtx = expWidgetCanvas.getContext('2d');
      let ewT = 0;
      let ewVisible = true;

      if ('IntersectionObserver' in window) {
        const ewObs = new IntersectionObserver((entries) => {
          ewVisible = entries[0]?.isIntersecting ?? true;
        }, { threshold: 0.05 });
        ewObs.observe(expWidgetCanvas);
      }

      const drawExpWidget = () => {
        if (ewVisible && !document.hidden) {
          const w = expWidgetCanvas.width;
          const h = expWidgetCanvas.height;
          const cx = w / 2;
          const cy = h / 2;
          const pal = getCanvasPalette();
          ewCtx.clearRect(0, 0, w, h);
          ewT += 0.024;

          if (activeExp === 0) {
            // Nexavault Kochi: Web Browser + Mobile App VAPT Scanner & CERT-In Seal
            // 1. Web browser wireframe
            const bx = 24, by = 34, bw = 128, bh = 108;
            ewCtx.strokeStyle = `rgba(${pal.rgbBright}, 0.78)`;
            ewCtx.lineWidth = 1.5;
            ewCtx.strokeRect(bx, by, bw, bh);
            ewCtx.beginPath();
            ewCtx.moveTo(bx, by + 20);
            ewCtx.lineTo(bx + bw, by + 20);
            ewCtx.stroke();
            // Browser dots
            [0, 1, 2].forEach((d) => {
              ewCtx.fillStyle = d === 0 ? '#f43f5e' : d === 1 ? '#f59e0b' : pal.cyan;
              ewCtx.beginPath();
              ewCtx.arc(bx + 10 + d * 10, by + 10, 2.2, 0, Math.PI * 2);
              ewCtx.fill();
            });
            // Code/UI lines inside browser
            ewCtx.strokeStyle = `rgba(${pal.rgbPrimary}, 0.4)`;
            [40, 58, 76, 94].forEach((ly, i) => {
              ewCtx.beginPath();
              ewCtx.moveTo(bx + 14, by + ly);
              ewCtx.lineTo(bx + 54 + (i % 2) * 44, by + ly);
              ewCtx.stroke();
            });

            // 2. Mobile device wireframe overlapping on right
            const mx = 166, my = 52, mw = 64, mh = 114;
            ewCtx.fillStyle = pal.bgPanel;
            ewCtx.fillRect(mx, my, mw, mh);
            ewCtx.strokeStyle = pal.cyan;
            ewCtx.lineWidth = 1.6;
            ewCtx.strokeRect(mx, my, mw, mh);
            ewCtx.beginPath();
            ewCtx.moveTo(mx + 22, my + 10);
            ewCtx.lineTo(mx + 42, my + 10);
            ewCtx.stroke();

            // 3. Animated VAPT scan laser sweeping across both Web + Mobile
            const scanProgress = (Math.sin(ewT * 1.4) + 1) / 2;
            const scanY = 44 + scanProgress * 116;
            const laserGrad = ewCtx.createLinearGradient(16, scanY, 240, scanY);
            laserGrad.addColorStop(0, `rgba(${pal.rgbSecondary}, 0)`);
            laserGrad.addColorStop(0.5, pal.cyan);
            laserGrad.addColorStop(1, `rgba(${pal.rgbBright}, 0)`);
            ewCtx.strokeStyle = laserGrad;
            ewCtx.lineWidth = 2.2;
            ewCtx.beginPath();
            ewCtx.moveTo(16, scanY);
            ewCtx.lineTo(242, scanY);
            ewCtx.stroke();

            // Vulnerability targets resolve into verified emerald checks as beam passes
            const targets = [[68, 74], [108, 108], [198, 92], [198, 132]];
            targets.forEach(([tx, ty]) => {
              const patched = scanY > ty;
              if (patched) {
                ewCtx.fillStyle = '#10b981';
                ewCtx.beginPath();
                ewCtx.arc(tx, ty, 5.2, 0, Math.PI * 2);
                ewCtx.fill();
                ewCtx.strokeStyle = '#ffffff';
                ewCtx.lineWidth = 1.5;
                ewCtx.lineCap = 'round';
                ewCtx.lineJoin = 'round';
                ewCtx.beginPath();
                ewCtx.moveTo(tx - 2.4, ty + 0.2);
                ewCtx.lineTo(tx - 0.5, ty + 2.2);
                ewCtx.lineTo(tx + 2.7, ty - 2);
                ewCtx.stroke();
              } else {
                ewCtx.strokeStyle = '#f43f5e';
                ewCtx.lineWidth = 1.4;
                ewCtx.beginPath();
                ewCtx.arc(tx, ty, 4.4, 0, Math.PI * 2);
                ewCtx.stroke();
                ewCtx.fillStyle = '#f43f5e';
                ewCtx.beginPath();
                ewCtx.arc(tx, ty, 1.8, 0, Math.PI * 2);
                ewCtx.fill();
              }
            });

            // Bottom status telemetry
            ewCtx.fillStyle = pal.ink;
            ewCtx.font = 'bold 10px "JetBrains Mono", monospace';
            ewCtx.textAlign = 'center';
            ewCtx.fillText('WEB + MOBILE VAPT // CERT-IN 100%', cx, 194);
          } else if (activeExp === 1) {
            // Nexavault Kozhikode: Red-Team Probe + 4 ISO Standards Shield Grid
            const isoCodes = ['ISO 27001', 'ISO 9001', 'ISO 20000', 'ISO 27701'];
            const positions = [
              [62, 54],
              [198, 54],
              [62, 146],
              [198, 146]
            ];

            // Firewall barrier arc in center
            ewCtx.strokeStyle = pal.cyan;
            ewCtx.lineWidth = 2;
            ewCtx.beginPath();
            ewCtx.arc(cx, 100, 34, 0, Math.PI * 2);
            ewCtx.stroke();

            // Red-team probe pulse hitting center shield and resolving
            const probeT = (ewT * 0.75) % 1;
            const probeX = 16 + probeT * (cx - 46);
            ewCtx.fillStyle = '#f43f5e';
            ewCtx.beginPath();
            ewCtx.arc(probeX, 100, 3.5, 0, Math.PI * 2);
            ewCtx.fill();

            // Center shield emblem
            ewCtx.strokeStyle = pal.ink;
            ewCtx.lineWidth = 1.6;
            ewCtx.beginPath();
            ewCtx.moveTo(cx, 82);
            ewCtx.lineTo(cx + 14, 90);
            ewCtx.lineTo(cx + 14, 102);
            ewCtx.quadraticCurveTo(cx + 11, 114, cx, 118);
            ewCtx.quadraticCurveTo(cx - 11, 114, cx - 14, 102);
            ewCtx.lineTo(cx - 14, 90);
            ewCtx.closePath();
            ewCtx.stroke();

            // 4 ISO Badges wired to central shield
            positions.forEach(([px, py], i) => {
              const pulse = 0.5 + 0.5 * Math.sin(ewT * 2.5 + i * 1.4);
              ewCtx.strokeStyle = `rgba(${pal.rgbPrimary}, ${0.32 + pulse * 0.45})`;
              ewCtx.lineWidth = 1.2;
              ewCtx.beginPath();
              ewCtx.moveTo(cx, 100);
              ewCtx.lineTo(px, py);
              ewCtx.stroke();

              ewCtx.fillStyle = pal.bgPanel;
              ewCtx.fillRect(px - 36, py - 13, 72, 26);
              ewCtx.strokeStyle = `rgba(${pal.rgbBright}, ${0.5 + pulse * 0.45})`;
              ewCtx.lineWidth = 1.3;
              ewCtx.strokeRect(px - 36, py - 13, 72, 26);

              ewCtx.fillStyle = pal.ink;
              ewCtx.font = '10px "JetBrains Mono", monospace';
              ewCtx.textAlign = 'center';
              ewCtx.textBaseline = 'middle';
              ewCtx.fillText(isoCodes[i], px, py);
            });

            ewCtx.fillStyle = pal.cyan;
            ewCtx.font = 'bold 10px "JetBrains Mono", monospace';
            ewCtx.textAlign = 'center';
            ewCtx.fillText('RED TEAM + 4x ISO // 100% CLEAR', cx, 194);
          } else {
            // TechByHeart Kochi: 10+ Client Pentest Audit & +40% Posture Lift Chart
            const metrics = [
              { label: 'AUTH', h: 0.72 },
              { label: 'WEB', h: 0.85 },
              { label: 'NET', h: 0.68 },
              { label: 'PRIV', h: 0.92 },
              { label: 'RISK', h: 0.78 }
            ];
            const baseY = 160;
            const maxBarH = 104;

            // Baseline axis
            ewCtx.strokeStyle = `rgba(${pal.rgbPrimary}, 0.4)`;
            ewCtx.lineWidth = 1.2;
            ewCtx.beginPath();
            ewCtx.moveTo(26, baseY);
            ewCtx.lineTo(w - 26, baseY);
            ewCtx.stroke();

            // Escalating posture curve + bars
            const scanCol = Math.floor((ewT * 1.4) % metrics.length);
            metrics.forEach((m, i) => {
              const bx = 42 + i * 40;
              const wave = 0.08 * Math.sin(ewT * 2.4 + i);
              const bh = Math.round((m.h + wave) * maxBarH);
              const isScanned = i === scanCol;

              const barGrad = ewCtx.createLinearGradient(bx, baseY - bh, bx, baseY);
              barGrad.addColorStop(0, isScanned ? pal.cyan : pal.bright);
              barGrad.addColorStop(1, `rgba(${pal.rgbPrimary}, 0.2)`);
              ewCtx.fillStyle = barGrad;
              ewCtx.fillRect(bx - 10, baseY - bh, 20, bh);

              ewCtx.fillStyle = isScanned ? pal.ink : pal.muted;
              ewCtx.font = '9px "JetBrains Mono", monospace';
              ewCtx.textAlign = 'center';
              ewCtx.fillText(m.label, bx, baseY + 14);
            });

            // Posture trend line across bar tops
            ewCtx.strokeStyle = pal.cyan;
            ewCtx.lineWidth = 1.8;
            ewCtx.beginPath();
            metrics.forEach((m, i) => {
              const bx = 42 + i * 40;
              const bh = (m.h + 0.08 * Math.sin(ewT * 2.4 + i)) * maxBarH;
              if (i === 0) ewCtx.moveTo(bx, baseY - bh - 8);
              else ewCtx.lineTo(bx, baseY - bh - 8);
            });
            ewCtx.stroke();

            ewCtx.fillStyle = pal.ink;
            ewCtx.font = 'bold 10px "JetBrains Mono", monospace';
            ewCtx.textAlign = 'center';
            ewCtx.fillText('10+ CLIENT PENTESTS // +40% POSTURE', cx, 196);
          }
        }

        if (!prefersReducedMotion) {
          requestAnimationFrame(drawExpWidget);
        }
      };
      drawExpWidget();
    }
  }

  /* ---------- 9. Interactive 4-Step Methodology Pipeline (Nonstop Mobile Carousel + < > Controls) ---------- */
  const methodologyPipeline = document.getElementById('methodologyPipeline');
  const methodSteps = document.querySelectorAll('#methodologyPipeline .method-step');
  const methodPrevBtn = document.getElementById('methodPrevBtn');
  const methodNextBtn = document.getElementById('methodNextBtn');
  if (methodologyPipeline && methodSteps.length) {
    const pipelineMobileMq = window.matchMedia('(max-width: 768px)');
    let activeStep = 0;
    let pipelineTimer = null;
    let pipeTouchX = 0;

    const setActiveStep = (idx) => {
      activeStep = (idx + methodSteps.length) % methodSteps.length;
      methodSteps.forEach((s, i) => s.classList.toggle('is-active', i === activeStep));
      if (pipelineMobileMq.matches) {
        methodologyPipeline.style.transform = `translate3d(-${activeStep * 100}%, 0, 0)`;
      } else {
        methodologyPipeline.style.transform = '';
      }
    };

    const startPipelineAuto = () => {
      clearInterval(pipelineTimer);
      if (!prefersReducedMotion || pipelineMobileMq.matches) {
        pipelineTimer = setInterval(() => {
          if (!document.hidden) {
            setActiveStep(activeStep + 1);
          }
        }, 2400);
      }
    };

    startPipelineAuto();

    if (methodPrevBtn) {
      methodPrevBtn.addEventListener('click', () => {
        setActiveStep(activeStep - 1);
        startPipelineAuto();
      });
    }

    if (methodNextBtn) {
      methodNextBtn.addEventListener('click', () => {
        setActiveStep(activeStep + 1);
        startPipelineAuto();
      });
    }

    methodologyPipeline.addEventListener('touchstart', (e) => {
      pipeTouchX = e.touches[0]?.clientX || 0;
    }, { passive: true });

    methodologyPipeline.addEventListener('touchend', (e) => {
      if (!pipelineMobileMq.matches) return;
      const dx = (e.changedTouches[0]?.clientX || 0) - pipeTouchX;
      if (Math.abs(dx) > 36) {
        setActiveStep(dx < 0 ? activeStep + 1 : activeStep - 1);
        startPipelineAuto();
      }
    }, { passive: true });

    methodSteps.forEach((step, idx) => {
      step.addEventListener('mouseenter', () => {
        if (pipelineMobileMq.matches) return;
        clearInterval(pipelineTimer);
        setActiveStep(idx);
      });
      step.addEventListener('click', () => {
        setActiveStep(idx);
        if (pipelineMobileMq.matches) {
          startPipelineAuto();
        } else {
          clearInterval(pipelineTimer);
        }
      });
    });

    pipelineMobileMq.addEventListener('change', () => {
      setActiveStep(activeStep);
      startPipelineAuto();
    });
  }

  /* ---------- 9a. Mobile Scrollable Project Grid + Dot Indicator ---------- */
  const projectsGrid = document.getElementById('projectsGrid');
  const projectCards = Array.from(document.querySelectorAll('#projectsGrid .project-card'));
  const projectDots = Array.from(document.querySelectorAll('#projectsDots .project-dot'));
  if (projectsGrid && projectCards.length && projectDots.length) {
    let projRaf = null;

    const setProjectDot = (idx) => {
      projectDots.forEach((dot, i) => {
        const active = i === idx;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });
    };

    const syncProjectDotsFromScroll = () => {
      const gridRect = projectsGrid.getBoundingClientRect();
      let bestIdx = 0;
      let bestDist = Infinity;
      projectCards.forEach((card, i) => {
        const dist = Math.abs(card.getBoundingClientRect().left - gridRect.left);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });
      setProjectDot(bestIdx);
    };

    projectsGrid.addEventListener('scroll', () => {
      if (projRaf) return;
      projRaf = requestAnimationFrame(() => {
        projRaf = null;
        syncProjectDotsFromScroll();
      });
    }, { passive: true });
    projectsGrid.addEventListener('scrollend', syncProjectDotsFromScroll, { passive: true });

    projectDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.proj);
        const card = projectCards[idx];
        if (!card) return;
        setProjectDot(idx);
        const targetLeft = projectsGrid.scrollLeft + (card.getBoundingClientRect().left - projectsGrid.getBoundingClientRect().left);
        projectsGrid.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: 'smooth'
        });
      });
    });
  }

  /* ---------- 9b. Project Dossier Cursor Spotlight & Magnetic Moving Buttons ---------- */
  if (!prefersReducedMotion) {
    document.querySelectorAll('.vault-dossier').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--px', `${e.clientX - r.left}px`);
        card.style.setProperty('--py', `${e.clientY - r.top}px`);
      });
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--px', '-250px');
        card.style.setProperty('--py', '-250px');
      });
    });

    document.querySelectorAll('.btn, .filter-btn, .details-toggle').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 6;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 4;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ---------- 9. Project Details Expand/Collapse ---------- */
  document.querySelectorAll('.details-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const target = document.getElementById(targetId);
      const labelSpan = btn.querySelector('span');
      if (!target || !labelSpan) return;

      const isOpen = target.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      const nextText = isOpen
        ? 'Hide responsibilities & achievements'
        : 'View responsibilities & achievements';
      scrambleText(labelSpan, nextText, 280);
    });
  });

  /* ---------- 10. 3D Quantum Helix + Auto-Switching Glassmorphism Certifications ---------- */
  const helixShowcase = document.getElementById('helixShowcase');
  const helixCanvas = document.getElementById('helixCanvas');
  const helixPairTag = document.getElementById('helixPairTag');
  const helixKindBadge = document.getElementById('helixKindBadge');
  const helixIcon = document.getElementById('helixIcon');
  const helixTitle = document.getElementById('helixTitle');
  const helixDesc = document.getElementById('helixDesc');
  const helixProgressFill = document.getElementById('helixProgressFill');
  const helixPills = Array.from(document.querySelectorAll('#helixNavPills .helix-pill'));

  if (helixShowcase && helixCanvas) {
    const helixItems = [
      {
        short: 'CEH v12',
        kind: 'CERTIFICATION',
        isEdu: false,
        title: 'Certified Ethical Hacker v12',
        desc: 'CEH — offensive security & ethical hacking methodology',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.8-3 8.4-7 9-4-.6-7-4.2-7-9V6l7-3z"/><path d="M9 12.2l2 2 4-4.2"/></svg>'
      },
      {
        short: 'CSA',
        kind: 'CERTIFICATION',
        isEdu: false,
        title: 'Certified SOC Analyst',
        desc: 'CSA — security operations & incident monitoring',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>'
      },
      {
        short: 'Lead Auditor',
        kind: 'CERTIFICATION',
        isEdu: false,
        title: 'Lead Auditor',
        desc: 'ISO 9001:2015 · ISO/IEC 27701:2019 · ISO/IEC 20000-1:2018',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="17" rx="1.5"/><path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/><path d="M9 12.5l2 2 4-4.3"/></svg>'
      },
      {
        short: 'Cisco EH',
        kind: 'CERTIFICATION',
        isEdu: false,
        title: 'Ethical Hacker',
        desc: 'Cisco — network & systems security fundamentals',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M7.6 7.4 10.6 16"/><path d="M16.4 7.4 13.4 16"/><path d="M8.2 6h7.6"/></svg>'
      },
      {
        short: 'NSE1',
        kind: 'CERTIFICATION',
        isEdu: false,
        title: 'NSE1',
        desc: 'Fortinet — Information Security Awareness',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.8-3 8.4-7 9-4-.6-7-4.2-7-9V6l7-3z"/></svg>'
      },
      {
        short: 'Linux Inv',
        kind: 'CERTIFICATION',
        isEdu: false,
        title: 'Certified Linux Investigator',
        desc: 'CSI — Linux forensics & investigation',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M7 9l3 3-3 3"/><path d="M12 15h5"/></svg>'
      }
    ];

    const hCtx = helixCanvas.getContext('2d');
    const cycleMs = 3400;
    let activeHelix = 0;
    let helixAngle = 0;
    let helixHover = false;
    let progressStart = performance.now();
    let helixTimer = null;

    const resetProgressBar = () => {
      progressStart = performance.now();
      if (helixProgressFill) {
        helixProgressFill.style.transition = 'none';
        helixProgressFill.style.width = '0%';
        void helixProgressFill.offsetWidth;
        if (!prefersReducedMotion && !helixHover) {
          helixProgressFill.style.transition = `width ${cycleMs}ms linear`;
          helixProgressFill.style.width = '100%';
        } else {
          helixProgressFill.style.width = '100%';
        }
      }
    };

    const selectHelixItem = (idx, animateText = true) => {
      activeHelix = (idx + helixItems.length) % helixItems.length;
      const item = helixItems[activeHelix];

      if (helixPairTag) {
        helixPairTag.textContent = `BASE PAIR // 0${activeHelix + 1} OF 0${helixItems.length}`;
      }
      if (helixKindBadge) {
        helixKindBadge.textContent = item.kind;
        helixKindBadge.className = item.isEdu ? 'cert-pulse is-edu' : 'cert-pulse';
      }
      if (helixIcon) {
        helixIcon.innerHTML = item.icon;
      }
      if (helixTitle) {
        if (animateText) {
          scrambleText(helixTitle, item.title, 340);
        } else {
          helixTitle.textContent = item.title;
        }
      }
      if (helixDesc) {
        helixDesc.textContent = item.desc;
      }

      helixPills.forEach((p, i) => {
        const active = i === activeHelix;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });

      resetProgressBar();
    };

    const startHelixAutoCycle = () => {
      if (prefersReducedMotion || helixTimer) return;
      resetProgressBar();
      helixTimer = setInterval(() => {
        selectHelixItem(activeHelix + 1, true);
      }, cycleMs);
    };

    const stopHelixAutoCycle = () => {
      clearInterval(helixTimer);
      helixTimer = null;
      if (helixProgressFill) {
        helixProgressFill.style.transition = 'none';
      }
    };

    const drawHelix = () => {
      const w = helixCanvas.width;
      const h = helixCanvas.height;
      const cx = w / 2 - 44;
      const amp = 84;
      const topY = 44;
      const stepY = 46;
      const twist = 0.78;
      const pal = getCanvasPalette();
      const pearl = isPearlTheme();
      hCtx.clearRect(0, 0, w, h);

      helixAngle += helixHover ? 0.009 : 0.024;

      // Subtle ambient radial glow behind active rung
      const activeY = topY + activeHelix * stepY;
      const field = hCtx.createRadialGradient(cx, activeY, 4, cx, activeY, 110);
      field.addColorStop(0, pearl ? `rgba(${pal.rgbPrimary}, 0.14)` : `rgba(${pal.rgbPrimary}, 0.24)`);
      field.addColorStop(0.55, pearl ? 'rgba(251, 113, 133, 0.08)' : 'rgba(56, 189, 248, 0.08)');
      field.addColorStop(1, 'transparent');
      hCtx.fillStyle = field;
      hCtx.beginPath();
      hCtx.arc(cx, activeY, 110, 0, Math.PI * 2);
      hCtx.fill();

      // Continuous 3D-weaving DNA backbone ribbons (smooth depth fade, back pass then front pass)
      const samples = 84;
      const minI = -0.35;
      const maxI = helixItems.length - 1 + 0.35;

      const drawStrandSegments = (strandSign, frontPass) => {
        for (let s = 0; s < samples; s++) {
          const t0 = minI + (s / samples) * (maxI - minI);
          const t1 = minI + ((s + 1) / samples) * (maxI - minI);
          const p0 = helixAngle + t0 * twist;
          const p1 = helixAngle + t1 * twist;
          const depthRaw = Math.cos((p0 + p1) * 0.5) * strandSign;
          const isFront = depthRaw > 0;
          if (isFront !== frontPass) continue;

          const depth = (depthRaw + 1) * 0.5;
          const alpha = 0.24 + depth * 0.7;
          const x0 = cx + Math.sin(p0) * amp * strandSign;
          const y0 = topY + t0 * stepY;
          const x1 = cx + Math.sin(p1) * amp * strandSign;
          const y1 = topY + t1 * stepY;

          hCtx.save();
          const mobDark = !pearl && isMobileViewport();
          if (strandSign === 1) {
            hCtx.strokeStyle = pearl
              ? `rgba(${pal.rgbPrimary}, ${alpha.toFixed(2)})`
              : `rgba(${mobDark ? '158, 130, 201' : '216, 180, 254'}, ${alpha.toFixed(2)})`;
            hCtx.shadowColor = isFront ? `rgba(${pal.rgbBright}, ${mobDark ? 0.25 : 0.45})` : 'transparent';
          } else {
            hCtx.strokeStyle = pearl
              ? `rgba(251, 113, 133, ${(alpha * 0.92).toFixed(2)})`
              : `rgba(${mobDark ? '130, 167, 196' : '103, 232, 249'}, ${alpha.toFixed(2)})`;
            hCtx.shadowColor = isFront ? (pearl ? 'rgba(251, 113, 133, 0.35)' : `rgba(${mobDark ? '130, 167, 196' : '56, 189, 248'}, ${mobDark ? 0.3 : 0.55})`) : 'transparent';
          }
          hCtx.shadowBlur = isFront ? (pearl || mobDark ? 3 : 8) : 0;
          hCtx.lineWidth = 1.4 + depth * 2;
          hCtx.lineCap = 'round';
          hCtx.beginPath();
          hCtx.moveTo(x0, y0);
          hCtx.lineTo(x1, y1);
          hCtx.stroke();
          hCtx.restore();
        }
      };

      // Back backbone ribbons
      drawStrandSegments(1, false);
      drawStrandSegments(-1, false);

      // Base-pair rungs
      for (let i = 0; i < helixItems.length; i++) {
        const y = topY + i * stepY;
        const phase = helixAngle + i * twist;
        const x1 = cx + Math.sin(phase) * amp;
        const x2 = cx - Math.sin(phase) * amp;
        const isCurrent = i === activeHelix;

        hCtx.save();
        if (isCurrent) {
          const rungGrad = hCtx.createLinearGradient(x1, y, x2, y);
          rungGrad.addColorStop(0, pal.accent);
          rungGrad.addColorStop(0.5, pearl ? '#fb7185' : pal.ink);
          rungGrad.addColorStop(1, pearl ? '#be123c' : pal.cyan);
          hCtx.strokeStyle = rungGrad;
          hCtx.shadowColor = pearl ? `rgba(${pal.rgbPrimary}, 0.4)` : `rgba(${pal.rgbBright}, 0.7)`;
          hCtx.shadowBlur = pearl ? 4 : 10;
          hCtx.lineWidth = 2.6;
        } else {
          hCtx.strokeStyle = pearl ? `rgba(${pal.rgbPrimary}, 0.3)` : `rgba(${pal.rgbPrimary}, 0.42)`;
          hCtx.lineWidth = 1.3;
        }
        hCtx.beginPath();
        hCtx.moveTo(x1, y);
        hCtx.lineTo(x2, y);
        hCtx.stroke();
        hCtx.restore();
      }

      // Front backbone ribbons (weave over rungs)
      drawStrandSegments(1, true);
      drawStrandSegments(-1, true);

      // Nodes & glowing labels
      for (let i = 0; i < helixItems.length; i++) {
        const y = topY + i * stepY;
        const phase = helixAngle + i * twist;
        const x1 = cx + Math.sin(phase) * amp;
        const x2 = cx - Math.sin(phase) * amp;
        const z1 = Math.cos(phase);
        const isCurrent = i === activeHelix;

        const drawNode = (nx, radius, fill, glow) => {
          hCtx.save();
          if (isCurrent) {
            hCtx.fillStyle = glow;
            hCtx.beginPath();
            hCtx.arc(nx, y, radius + 5, 0, Math.PI * 2);
            hCtx.fill();
          }
          hCtx.shadowColor = pearl ? `rgba(${pal.rgbPrimary}, 0.35)` : fill;
          hCtx.shadowBlur = isCurrent ? (pearl ? 5 : 12) : (pearl ? 2 : 5);
          hCtx.fillStyle = fill;
          hCtx.beginPath();
          hCtx.arc(nx, y, radius, 0, Math.PI * 2);
          hCtx.fill();

          hCtx.fillStyle = '#ffffff';
          hCtx.beginPath();
          hCtx.arc(nx, y, isCurrent ? 2.5 : 1.4, 0, Math.PI * 2);
          hCtx.fill();
          hCtx.restore();
        };

        drawNode(
          x1,
          isCurrent ? 7 : (z1 > 0 ? 5.2 : 3.8),
          z1 > 0 ? (pearl ? pal.accent : '#d8b4fe') : (pearl ? '#fda4af' : '#7c3aed'),
          pearl ? `rgba(${pal.rgbPrimary}, 0.2)` : `rgba(${pal.rgbBright}, 0.28)`
        );
        drawNode(
          x2,
          isCurrent ? 7 : (z1 < 0 ? 5.2 : 3.8),
          z1 < 0 ? (pearl ? '#be123c' : pal.cyan) : (pearl ? '#fb7185' : '#4f46e5'),
          pearl ? 'rgba(251, 113, 133, 0.22)' : 'rgba(56, 189, 248, 0.26)'
        );

        // Connector tick & label on right
        const labelX = cx + amp + 24;
        if (isCurrent) {
          hCtx.strokeStyle = `rgba(${pal.rgbBright}, 0.65)`;
          hCtx.lineWidth = 1;
          hCtx.setLineDash([3, 3]);
          hCtx.beginPath();
          hCtx.moveTo(Math.max(x1, x2) + 10, y);
          hCtx.lineTo(labelX - 6, y);
          hCtx.stroke();
          hCtx.setLineDash([]);
        }

        hCtx.save();
        if (isCurrent) {
          hCtx.shadowColor = pearl ? `rgba(${pal.rgbPrimary}, 0.3)` : 'rgba(192, 132, 252, 0.85)';
          hCtx.shadowBlur = pearl ? 4 : 10;
        }
        hCtx.fillStyle = isCurrent ? pal.ink : (pearl ? '#525264' : 'rgba(186, 174, 218, 0.72)');
        hCtx.font = isCurrent ? 'bold 12px "JetBrains Mono", monospace' : '11px "JetBrains Mono", monospace';
        hCtx.textAlign = 'left';
        hCtx.textBaseline = 'middle';
        hCtx.fillText(helixItems[i].short, labelX, y);
        hCtx.restore();
      }

      if (!prefersReducedMotion) {
        requestAnimationFrame(drawHelix);
      }
    };

    helixCanvas.addEventListener('click', (e) => {
      const rect = helixCanvas.getBoundingClientRect();
      const my = ((e.clientY - rect.top) / rect.height) * helixCanvas.height;
      const idx = Math.max(0, Math.min(helixItems.length - 1, Math.round((my - 44) / 46)));
      selectHelixItem(idx, true);
    });

    helixPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        selectHelixItem(Number(pill.dataset.helix), true);
      });
    });

    helixShowcase.addEventListener('mouseenter', () => {
      helixHover = true;
      stopHelixAutoCycle();
    });
    helixShowcase.addEventListener('mouseleave', () => {
      helixHover = false;
      startHelixAutoCycle();
    });

    selectHelixItem(0, false);
    drawHelix();
    startHelixAutoCycle();
  }

  /* ---------- 10b. Education Nodes Hover Cipher ---------- */
  document.querySelectorAll('.edu-node').forEach((node) => {
    const titleEl = node.querySelector('.edu-node-title');
    if (titleEl) {
      node.addEventListener('mouseenter', () => {
        const targetText = node.dataset.cipherTitle || titleEl.textContent.trim();
        scrambleText(titleEl, targetText, 340);
      });
    }
  });

  /* ---------- 11. Optimized Contact Actions & Kochi Uplink Beacon ---------- */
  const contactBeaconCanvas = document.getElementById('contactBeaconCanvas');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailLabel = document.getElementById('copyEmailLabel');
  const gmailConnectBtn = document.getElementById('gmailConnectBtn');

  let beaconPulses = [0.15, 0.65];

  if (contactBeaconCanvas) {
    const bCtx = contactBeaconCanvas.getContext('2d');
    let bt = 0;
    let beaconVisible = true;

    if ('IntersectionObserver' in window) {
      const bObs = new IntersectionObserver((entries) => {
        beaconVisible = entries[0]?.isIntersecting ?? true;
      }, { threshold: 0.05 });
      bObs.observe(contactBeaconCanvas);
    }

    const drawBeacon = () => {
      if (beaconVisible && !document.hidden) {
        const w = contactBeaconCanvas.width;
        const h = contactBeaconCanvas.height;
        const pal = getCanvasPalette();
        const pearl = isPearlTheme();
        bCtx.clearRect(0, 0, w, h);

        bt += 0.025;
        beaconPulses = beaconPulses.map((p) => p + 0.012).filter((p) => p <= 1);
        if (beaconPulses.length < 2 && Math.random() < 0.024) beaconPulses.push(0);

        // Subtle base telemetry horizon grid
        bCtx.strokeStyle = pearl ? `rgba(${pal.rgbPrimary}, 0.14)` : 'rgba(168, 85, 247, 0.18)';
        bCtx.lineWidth = 1;
        bCtx.beginPath();
        bCtx.ellipse(w * 0.5, h * 0.78, 108, 22, 0, 0, Math.PI * 2);
        bCtx.stroke();

        // Start & target coordinates (Mail Envelope -> Kochi Geo-Pin)
        const envX = 56;
        const envY = 114 + Math.sin(bt * 1.4) * 3.5;
        const pinX = 200;
        const pinY = 74;
        const ctrlX = 126;
        const ctrlY = 24;

        // Curved encrypted TLS handoff arc
        bCtx.save();
        bCtx.setLineDash([4, 5]);
        bCtx.lineDashOffset = -bt * 14;
        bCtx.strokeStyle = pearl ? `rgba(${pal.rgbPrimary}, 0.48)` : 'rgba(192, 132, 252, 0.52)';
        bCtx.lineWidth = 1.6;
        bCtx.beginPath();
        bCtx.moveTo(envX + 26, envY - 8);
        bCtx.quadraticCurveTo(ctrlX, ctrlY, pinX - 14, pinY + 8);
        bCtx.stroke();
        bCtx.restore();

        // Traveling encrypted message orbs along the arc
        [0, 0.5].forEach((offset) => {
          const t = (bt * 0.34 + offset) % 1;
          const ox = (1 - t) * (1 - t) * (envX + 26) + 2 * (1 - t) * t * ctrlX + t * t * (pinX - 14);
          const oy = (1 - t) * (1 - t) * (envY - 8) + 2 * (1 - t) * t * ctrlY + t * t * (pinY + 8);
          bCtx.save();
          bCtx.shadowColor = pal.accent;
          bCtx.shadowBlur = 8;
          bCtx.fillStyle = pal.accent;
          bCtx.beginPath();
          bCtx.arc(ox, oy, 3.6, 0, Math.PI * 2);
          bCtx.fill();
          bCtx.fillStyle = '#ffffff';
          bCtx.beginPath();
          bCtx.arc(ox, oy, 1.4, 0, Math.PI * 2);
          bCtx.fill();
          bCtx.restore();
        });

        // 1. Animated Floating Encrypted Mail Card (Left)
        const ew = 50;
        const eh = 34;
        bCtx.save();
        bCtx.fillStyle = pal.bgPanel;
        bCtx.strokeStyle = pal.accent;
        bCtx.lineWidth = 1.7;
        bCtx.beginPath();
        if (typeof bCtx.roundRect === 'function') {
          bCtx.roundRect(envX - ew / 2, envY - eh / 2, ew, eh, 7);
        } else {
          bCtx.rect(envX - ew / 2, envY - eh / 2, ew, eh);
        }
        bCtx.fill();
        bCtx.stroke();

        // Envelope V-flap
        bCtx.beginPath();
        bCtx.moveTo(envX - ew / 2 + 3, envY - eh / 2 + 4);
        bCtx.lineTo(envX, envY + 3);
        bCtx.lineTo(envX + ew / 2 - 3, envY - eh / 2 + 4);
        bCtx.stroke();

        // Verified shield badge on corner of envelope
        bCtx.fillStyle = pal.accent;
        bCtx.beginPath();
        bCtx.arc(envX + ew / 2 - 3, envY - eh / 2 + 3, 6.5, 0, Math.PI * 2);
        bCtx.fill();
        bCtx.strokeStyle = '#ffffff';
        bCtx.lineWidth = 1.4;
        bCtx.beginPath();
        bCtx.moveTo(envX + ew / 2 - 5.5, envY - eh / 2 + 3.2);
        bCtx.lineTo(envX + ew / 2 - 3.6, envY - eh / 2 + 5);
        bCtx.lineTo(envX + ew / 2 - 0.5, envY - eh / 2 + 1.2);
        bCtx.stroke();
        bCtx.restore();

        bCtx.fillStyle = pal.muted;
        bCtx.font = 'bold 9.5px "JetBrains Mono", monospace';
        bCtx.textAlign = 'center';
        bCtx.fillText('DIRECT MAIL', envX, envY + 34);

        // 2. Pulsing Location Pin Node for Kochi (Right)
        beaconPulses.forEach((p) => {
          bCtx.strokeStyle = pearl
            ? `rgba(${pal.rgbPrimary}, ${((1 - p) * 0.55).toFixed(3)})`
            : `rgba(103, 232, 249, ${((1 - p) * 0.6).toFixed(3)})`;
          bCtx.lineWidth = 1.4;
          bCtx.beginPath();
          bCtx.ellipse(pinX, pinY + 26, 8 + p * 28, 4 + p * 10, 0, 0, Math.PI * 2);
          bCtx.stroke();
        });

        // Floating teardrop pin
        const pinFloat = Math.sin(bt * 1.6 + 1) * 3;
        const py = pinY + pinFloat;
        bCtx.save();
        bCtx.shadowColor = pal.accent;
        bCtx.shadowBlur = pearl ? 6 : 12;
        bCtx.fillStyle = pal.accent;
        bCtx.beginPath();
        bCtx.arc(pinX, py - 4, 13, Math.PI * 0.82, Math.PI * 0.18, false);
        bCtx.lineTo(pinX, py + 19);
        bCtx.closePath();
        bCtx.fill();
        bCtx.restore();

        // Inner crisp center circle of location pin
        bCtx.fillStyle = '#ffffff';
        bCtx.beginPath();
        bCtx.arc(pinX, py - 4, 5, 0, Math.PI * 2);
        bCtx.fill();

        bCtx.fillStyle = pal.accent;
        bCtx.font = 'bold 9.5px "JetBrains Mono", monospace';
        bCtx.textAlign = 'center';
        bCtx.fillText('TLS 1.3 // READY', ctrlX, 26);
        bCtx.fillStyle = pal.ink;
        bCtx.fillText('KOCHI NODE', pinX, pinY + 50);
      }

      if (!prefersReducedMotion) {
        requestAnimationFrame(drawBeacon);
      }
    };
    drawBeacon();
  }

  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'manjimasureshbabu@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyEmailLabel.textContent = 'Copied ✓';
      } catch {
        copyEmailLabel.textContent = email;
      }
      beaconPulses.push(0);
      setTimeout(() => {
        copyEmailLabel.textContent = 'Copy Email';
      }, 2200);
    });
  }

  if (gmailConnectBtn) {
    gmailConnectBtn.addEventListener('click', () => {
      beaconPulses.push(0);
    });
  }

  /* ---------- 12. Sticky Nav Active-Link Tracking & Mobile Menu ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === id);
    });
  };

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveNav(entry.target.id);
      });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

    sections.forEach((sec) => navObserver.observe(sec));
  }

  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('nav-links');

  if (hamburger && navLinksContainer) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinksContainer.classList.toggle('mobile-open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navLinksContainer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('mobile-open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- 13. Mobile UX: About Read-More, Auto Card Slider & Skill Widget Placement ---------- */
  const mobileMq = window.matchMedia('(max-width: 768px)');

  // About "... read more" toggle
  const aboutReadMore = document.getElementById('aboutReadMore');
  const aboutMoreText = document.getElementById('aboutMoreText');
  if (aboutReadMore && aboutMoreText) {
    aboutReadMore.addEventListener('click', () => {
      const expanded = aboutMoreText.classList.toggle('is-expanded');
      aboutReadMore.setAttribute('aria-expanded', String(expanded));
      aboutReadMore.textContent = expanded ? 'show less' : '... read more';
    });
  }

  // About cards mobile auto-slider with dots + touch swipe
  const aboutTrack = document.getElementById('aboutCardsTrack');
  const aboutDots = Array.from(document.querySelectorAll('#aboutCarouselDots .about-dot'));
  if (aboutTrack && aboutDots.length) {
    let aboutSlideIdx = 0;
    let aboutTimer = null;
    let touchStartX = 0;

    const applyAboutSlide = (idx) => {
      aboutSlideIdx = (idx + aboutDots.length) % aboutDots.length;
      if (mobileMq.matches) {
        aboutTrack.style.transform = `translate3d(-${aboutSlideIdx * 100}%, 0, 0)`;
      } else {
        aboutTrack.style.transform = '';
      }
      aboutDots.forEach((dot, i) => {
        const active = i === aboutSlideIdx;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });
    };

    const stopAboutSlider = () => {
      if (aboutTimer) {
        clearInterval(aboutTimer);
        aboutTimer = null;
      }
    };

    const startAboutSlider = () => {
      stopAboutSlider();
      if (!mobileMq.matches || prefersReducedMotion) return;
      aboutTimer = setInterval(() => {
        if (!document.hidden) applyAboutSlide(aboutSlideIdx + 1);
      }, 3200);
    };

    aboutDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        applyAboutSlide(Number(dot.dataset.slide));
        startAboutSlider();
      });
    });

    aboutTrack.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0]?.clientX || 0;
      stopAboutSlider();
    }, { passive: true });

    aboutTrack.addEventListener('touchend', (e) => {
      const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
      if (Math.abs(dx) > 40) {
        applyAboutSlide(dx < 0 ? aboutSlideIdx + 1 : aboutSlideIdx - 1);
      }
      startAboutSlider();
    }, { passive: true });

    const syncAboutSlider = () => {
      applyAboutSlide(aboutSlideIdx);
      if (mobileMq.matches) startAboutSlider();
      else stopAboutSlider();
    };
    syncAboutSlider();
    mobileMq.addEventListener('change', syncAboutSlider);
  }

  // Skills widget mobile placement (top-right next to .skill-filters on mobile)
  const stageWidgetWrap = document.getElementById('stageWidgetWrap');
  const stageHeaderGrid = document.getElementById('stageHeaderGrid');
  const skillWidgetMobileSlot = document.getElementById('skillWidgetMobileSlot');
  if (stageWidgetWrap && stageHeaderGrid && skillWidgetMobileSlot) {
    const syncSkillWidgetSlot = () => {
      if (mobileMq.matches) {
        if (stageWidgetWrap.parentElement !== skillWidgetMobileSlot) {
          skillWidgetMobileSlot.appendChild(stageWidgetWrap);
        }
      } else if (stageWidgetWrap.parentElement !== stageHeaderGrid) {
        stageHeaderGrid.appendChild(stageWidgetWrap);
      }
    };
    syncSkillWidgetSlot();
    mobileMq.addEventListener('change', syncSkillWidgetSlot);
  }

  /* ---------- 14. Portfolio Security Assistant Chatbot (Knowledge-Backed) ---------- */
  const chatFab = document.getElementById('chatFab');
  const chatDrawer = document.getElementById('chatDrawer');
  const chatCloseBtn = document.getElementById('chatCloseBtn');
  const chatResetBtn = document.getElementById('chatResetBtn');
  const chatMessages = document.getElementById('chatMessages');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatChips = document.querySelectorAll('#chatQuick .chat-chip');

  if (chatFab && chatDrawer && chatMessages && chatForm && chatInput) {
    let kb = window.MANJIMA_KNOWLEDGE || null;

    // Optional live sync from knowledge.json when hosted over HTTP/HTTPS
    if (window.location.protocol !== 'file:' && typeof fetch === 'function') {
      fetch('knowledge.json')
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && data.profile) {
            kb = { ...(kb || {}), ...data, faqs: (kb && kb.faqs) || data.faqs || [] };
          }
        })
        .catch(() => {});
    }

    const escapeHtml = (str) =>
      String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const linkifyAnswer = (text) => {
      let safe = escapeHtml(text);
      safe = safe.replace(
        /manjimasureshbabu@gmail\.com/g,
        '<a href="mailto:manjimasureshbabu@gmail.com">manjimasureshbabu@gmail.com</a>'
      );
      safe = safe.replace(
        /linkedin\.com\/in\/manjimak/g,
        '<a href="https://linkedin.com/in/manjimak" target="_blank" rel="noopener noreferrer">linkedin.com/in/manjimak</a>'
      );
      safe = safe.replace(
        /assets\/Manjima_K_Resume\.pdf/g,
        '<a href="assets/Manjima_K_Resume.pdf" download="Manjima_K_Resume.pdf">Download Resume (PDF)</a>'
      );
      return safe;
    };

    const appendMessage = (text, sender) => {
      const bubble = document.createElement('div');
      bubble.className = `chat-msg ${sender === 'user' ? 'is-user' : 'is-bot'}`;
      if (sender === 'bot') {
        bubble.innerHTML = linkifyAnswer(text);
      } else {
        bubble.textContent = text;
      }
      chatMessages.appendChild(bubble);
      if (sender === 'bot' && chatMessages.children.length > 1) {
        chatMessages.scrollTop = Math.max(0, bubble.offsetTop - 12);
      } else {
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }
    };

    const greetBot = () => {
      chatMessages.innerHTML = '';
      appendMessage(
        "Hi! I'm MK // SEC-ASSISTANT. Ask me anything about Manjima K — her 3+ years in VAPT & Red Teaming, tools (Burp Suite, Nmap, MobSF, SIEM), experience at John & Smith & TechByHeart, ISO/CERT-In audits, certifications, education, or how to hire her.",
        'bot'
      );
    };
    greetBot();

    const answerQuestion = (rawQuery) => {
      const q = rawQuery.trim().toLowerCase();
      if (!q) return '';
      if (!kb) {
        return 'Knowledge base is loading — please reach Manjima at manjimasureshbabu@gmail.com or linkedin.com/in/manjimak.';
      }

      if (/^(hi|hello|hey|hai|greetings|good\s*(morning|afternoon|evening))\b/.test(q)) {
        return `Hello! I can answer questions about ${kb.profile.name} (${kb.profile.role} in ${kb.profile.location}). What would you like to know — her experience, skills/tools, VAPT projects, certifications, education, or contact details?`;
      }
      if (/\b(thanks|thank you|thx|cool|awesome|great|nice)\b/.test(q) && q.split(/\s+/).length <= 5) {
        return 'You’re welcome! Feel free to ask anything else about Manjima K, or use "Let\'s Connect" / LinkedIn to reach out directly.';
      }

      const tokens = q.replace(/[^a-z0-9+/\s-]/g, ' ').split(/\s+/).filter((t) => t.length > 1);

      // 1. Specific company / role lookup
      const companyHit = (kb.experience || []).filter((exp) => {
        const hay = `${exp.company} ${exp.location} ${exp.role} ${exp.period}`.toLowerCase();
        return (
          (q.includes('techbyheart') && hay.includes('techbyheart')) ||
          ((q.includes('john') || q.includes('smith') || q.includes('nexavault')) && hay.includes('john')) ||
          (q.includes('kozhikode') && hay.includes('kozhikode'))
        );
      });
      if (companyHit.length && !q.includes('all experience') && !q.includes('career')) {
        return companyHit
          .map(
            (exp) =>
              `${exp.role} @ ${exp.company} (${exp.location} · ${exp.period}):\n` +
              exp.highlights.map((h) => `• ${h}`).join('\n')
          )
          .join('\n\n');
      }

      // 2. Specific tool lookup inside skills
      const matchedSkills = [];
      (kb.skills || []).forEach((s) => {
        const matchedTools = s.tools.filter((tool) => {
          const tl = tool.toLowerCase();
          return q.includes(tl) || tokens.some((tok) => tok.length >= 3 && tl.split(/[\s/()-]+/).includes(tok));
        });
        if (matchedTools.length) {
          matchedSkills.push(`• ${s.category} [${s.level}]: ${matchedTools.join(', ')} (full stack: ${s.tools.join(', ')})`);
        }
      });
      if (matchedSkills.length && !q.includes('all skill') && tokens.length <= 7) {
        return `Yes — here is Manjima's verified experience with that:\n${matchedSkills.join('\n')}`;
      }

      // 3. Score FAQ intents (supports combined queries like "certifications and education")
      const scoredFaqs = (kb.faqs || [])
        .map((faq) => {
          let score = 0;
          faq.keywords.forEach((kw) => {
            if (q.includes(kw)) score += kw.includes(' ') ? 4 : 3;
            else if (tokens.some((tok) => kw.startsWith(tok) || tok.startsWith(kw))) score += 1.5;
          });
          return { faq, score };
        })
        .filter((item) => item.score >= 1.5)
        .sort((a, b) => b.score - a.score);

      if (scoredFaqs.length) {
        const top = scoredFaqs[0];
        if (scoredFaqs.length > 1 && scoredFaqs[1].score >= 3 && scoredFaqs[1].score >= top.score * 0.65) {
          return `${top.faq.answer}\n\n${scoredFaqs[1].faq.answer}`;
        }
        return top.faq.answer;
      }

      // 4. Deep fallback search across all knowledge entries
      const allFacts = [
        kb.profile.summary,
        ...(kb.experience || []).map((e) => `${e.role} @ ${e.company} (${e.period}): ${e.highlights.join(' ')}`),
        ...(kb.skills || []).map((s) => `${s.category} (${s.level}): ${s.tools.join(', ')}`),
        ...(kb.projects || []).map((p) => `${p.title}: ${p.summary}`),
        ...(kb.certifications || []).map((c) => `Certification: ${c}`),
        ...(kb.education || []).map((ed) => `Education: ${ed}`)
      ];
      const deepHits = allFacts.filter((fact) =>
        tokens.some((tok) => tok.length >= 3 && fact.toLowerCase().includes(tok))
      );
      if (deepHits.length) {
        return deepHits.slice(0, 3).map((d) => `• ${d}`).join('\n\n');
      }

      return `${kb.profile.summary}\n\nTry asking about her experience at John & Smith / TechByHeart, specific VAPT or SIEM tools, ISO/CERT-In projects, certifications, education, or contact info (manjimasureshbabu@gmail.com).`;
    };

    const setChatOpen = (open) => {
      chatDrawer.classList.toggle('is-open', open);
      chatDrawer.setAttribute('aria-hidden', String(!open));
      chatFab.setAttribute('aria-expanded', String(open));
      if (open) {
        setTimeout(() => chatInput.focus(), 60);
      }
    };

    chatFab.addEventListener('click', () => {
      setChatOpen(!chatDrawer.classList.contains('is-open'));
    });

    if (chatCloseBtn) {
      chatCloseBtn.addEventListener('click', () => setChatOpen(false));
    }

    if (chatResetBtn) {
      chatResetBtn.addEventListener('click', greetBot);
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && chatDrawer.classList.contains('is-open')) {
        setChatOpen(false);
      }
    });

    const handleQuestion = (q) => {
      const trimmed = q.trim();
      if (!trimmed) return;
      appendMessage(trimmed, 'user');
      const reply = answerQuestion(trimmed);
      setTimeout(() => appendMessage(reply, 'bot'), 140);
    };

    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = chatInput.value;
      chatInput.value = '';
      handleQuestion(val);
    });

    chatChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        handleQuestion(chip.dataset.q || chip.textContent);
      });
    });
  }
});
