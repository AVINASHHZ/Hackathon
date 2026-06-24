/* ============================================
   StudyFlow AI - Enhanced JavaScript
   Theme Toggle, Animations, Particles, Counters
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Reduced Motion Check ----------
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ============================================
  // THEME SYSTEM
  // ============================================
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  function getPreferredTheme() {
    const saved = localStorage.getItem('studyflow-theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function setTheme(theme, animate = true) {
    if (animate) {
      // Add transition class first, then change theme on next frame
      document.body.classList.add('theme-transitioning');
      requestAnimationFrame(() => {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('studyflow-theme', theme);
        // Update particle colors
        if (typeof updateParticleColor === 'function') {
          updateParticleColor(theme);
        }
        // Remove transition class after animation completes
        setTimeout(() => {
          document.body.classList.remove('theme-transitioning');
        }, 380);
      });
    } else {
      html.setAttribute('data-theme', theme);
      localStorage.setItem('studyflow-theme', theme);
      if (typeof updateParticleColor === 'function') {
        updateParticleColor(theme);
      }
    }
  }

  // Set initial theme (no animation on load)
  setTheme(getPreferredTheme(), false);

  // Toggle on click
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('studyflow-theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });

  // ============================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  if (!prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');

          // Animate progress bars
          const progressBar = entry.target.querySelector('.progress-bar-fill');
          if (progressBar) {
            const targetWidth = progressBar.getAttribute('data-width');
            setTimeout(() => {
              progressBar.style.width = targetWidth + '%';
            }, 300);
          }

          // Don't unobserve — animate only once
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Show everything immediately if reduced motion
    revealElements.forEach(el => el.classList.add('visible'));
    document.querySelectorAll('.progress-bar-fill').forEach(bar => {
      bar.style.width = bar.getAttribute('data-width') + '%';
    });
  }

  // ============================================
  // ANIMATED COUNTERS
  // ============================================
  const counterElements = document.querySelectorAll('[data-counter]');
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    counterElements.forEach(el => {
      const target = parseInt(el.getAttribute('data-counter'));
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1500;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = current + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  // Trigger counters when mockup is visible
  const mockupSection = document.querySelector('.hero-mockup');
  if (mockupSection && !prefersReducedMotion) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(animateCounters, 400);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    counterObserver.observe(mockupSection);
  } else {
    // Set final values immediately
    counterElements.forEach(el => {
      const target = el.getAttribute('data-counter');
      const suffix = el.getAttribute('data-suffix') || '';
      el.textContent = target + suffix;
    });
  }

  // ============================================
  // NAVBAR — Scroll Effect + Active Link
  // ============================================
  const navbar = document.getElementById('navbar');
  const navLinksAnchors = document.querySelectorAll('.nav-links a[data-section]');
  const sections = document.querySelectorAll('section[id]');

  function updateNavbar() {
    const currentScroll = window.scrollY;

    // Background on scroll
    if (currentScroll > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active nav link highlight
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - navbar.offsetHeight - 100;
      if (currentScroll >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinksAnchors.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === currentSection) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });

  // ============================================
  // SCROLL TO TOP BUTTON
  // ============================================
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================
  // MOBILE MENU TOGGLE
  // ============================================
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // ============================================
  // SMOOTH SCROLL
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const navHeight = navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ============================================
  // DASHBOARD MOCKUP CHART
  // ============================================
  const chartContainer = document.getElementById('mockupChart');

  if (chartContainer) {
    const barData = [
      { height: 45, color: 'linear-gradient(180deg, #7c3aed, #a855f7)' },
      { height: 70, color: 'linear-gradient(180deg, #7c3aed, #a855f7)' },
      { height: 55, color: 'linear-gradient(180deg, #7c3aed, #a855f7)' },
      { height: 85, color: 'linear-gradient(180deg, #06b6d4, #22d3ee)' },
      { height: 60, color: 'linear-gradient(180deg, #7c3aed, #a855f7)' },
      { height: 90, color: 'linear-gradient(180deg, #06b6d4, #22d3ee)' },
      { height: 40, color: 'linear-gradient(180deg, #7c3aed, #a855f7)' },
      { height: 75, color: 'linear-gradient(180deg, #06b6d4, #22d3ee)' },
      { height: 65, color: 'linear-gradient(180deg, #7c3aed, #a855f7)' },
      { height: 95, color: 'linear-gradient(180deg, #22c55e, #4ade80)' },
      { height: 50, color: 'linear-gradient(180deg, #7c3aed, #a855f7)' },
      { height: 80, color: 'linear-gradient(180deg, #06b6d4, #22d3ee)' },
    ];

    barData.forEach(bar => {
      const barEl = document.createElement('div');
      barEl.classList.add('mockup-bar');
      barEl.style.height = bar.height + 'px';
      barEl.style.background = bar.color;
      chartContainer.appendChild(barEl);
    });
  }

  // ============================================
  // PARTICLE SYSTEM
  // ============================================
  const canvas = document.getElementById('particleCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let particleColor = html.getAttribute('data-theme') === 'light'
      ? 'rgba(124, 58, 237, 0.15)'
      : 'rgba(124, 58, 237, 0.3)';

    // Expose color updater
    window.updateParticleColor = function(theme) {
      particleColor = theme === 'light'
        ? 'rgba(124, 58, 237, 0.15)'
        : 'rgba(124, 58, 237, 0.3)';
    };

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Create particles — lightweight count
    const particleCount = Math.min(Math.floor(window.innerWidth / 25), 60);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = particleColor;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      });

      // Draw connections between nearby particles
      ctx.globalAlpha = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = particleColor;
            ctx.globalAlpha = (1 - dist / 120) * 0.15;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      requestAnimationFrame(drawParticles);
    }

    drawParticles();
  }

  // ============================================
  // PARALLAX ORBS ON MOUSE MOVE
  // ============================================
  const orbs = document.querySelectorAll('.bg-orb');

  if (orbs.length > 0 && window.innerWidth > 768 && !prefersReducedMotion) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;

      orbs.forEach((orb, i) => {
        const factor = (i + 1) * 15;
        orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
      });
    });
  }

  // ============================================
  // 3D TILT EFFECT ON CARDS
  // ============================================
  const tiltCards = document.querySelectorAll('.feature-card, .step-card');

  if (window.innerWidth > 768 && !prefersReducedMotion) {
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / centerY * -4;
        const rotateY = (x - centerX) / centerX * 4;

        card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) translateY(0)';
      });
    });
  }

  // ============================================
  // BUTTON RIPPLE EFFECT
  // ============================================
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousedown', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width * 100);
      const y = ((e.clientY - rect.top) / rect.height * 100);
      btn.style.setProperty('--ripple-x', x + '%');
      btn.style.setProperty('--ripple-y', y + '%');
    });
  });

});
