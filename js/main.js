/**
 * ==============================================================================
 * FD DEVELOPER PORTFOLIO - MAIN JAVASCRIPT
 * Modern, clean, modular Vanilla JS
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ----------------------------------------------------------------------------
  // 1. DYNAMIC FOOTER YEAR
  // ----------------------------------------------------------------------------
  const currentYearEl = document.getElementById('current-year');
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsFineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ----------------------------------------------------------------------------
  // 2. INTERACTIVE PARTICLES & SUBTLE FLOATING 3D GEOMETRY CANVAS
  // ----------------------------------------------------------------------------
  const canvas = document.getElementById('bg-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let particles = [];
    let floatingShapes = [];
    const particleCount = Math.min(Math.floor(width / 24), 56);
    const getShapeCount = () => (width < 768 ? 9 : 16);
    const maxDistance = 110;

    let mouse = { x: null, y: null, radius: 130 };

    if (supportsFineHover && !prefersReducedMotion) {
      window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }, { passive: true });

      window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
      });
    }

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.z = Math.random() * 0.65 + 0.35;
        this.vx = (Math.random() - 0.5) * 0.42 * this.z;
        this.vy = (Math.random() - 0.5) * 0.42 * this.z;
        this.radius = (Math.random() * 1.5 + 0.7) * this.z;
        this.baseColor = Math.random() > 0.35 ? 'rgba(234, 88, 12, ' : 'rgba(82, 82, 82, ';
        this.alpha = (Math.random() * 0.24 + 0.1) * this.z;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse proximity push
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const angle = Math.atan2(dy, dx);
            const force = (mouse.radius - dist) / mouse.radius;
            this.x -= Math.cos(angle) * force * 1.4;
            this.y -= Math.sin(angle) * force * 1.4;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.baseColor + this.alpha + ')';
        ctx.fill();
      }
    }

    // Subtle floating 3D wireframe polyhedra in background depth matching portfolio palette
    const CUBE_VERTS = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
    ];
    const CUBE_EDGES = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];
    const OCTA_VERTS = [
      [0, -1.3, 0], [1.05, 0, 0], [0, 0, 1.05], [-1.05, 0, 0], [0, 0, -1.05], [0, 1.3, 0]
    ];
    const OCTA_EDGES = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1]
    ];
    const TETRA_VERTS = [
      [0, -1.25, 0], [1.1, 0.85, 0.7], [-1.1, 0.85, 0.7], [0, 0.85, -1.15]
    ];
    const TETRA_EDGES = [
      [0, 1], [0, 2], [0, 3],
      [1, 2], [2, 3], [3, 1]
    ];

    const SHAPE_PALETTE = [
      { stroke: 'rgba(234, 88, 12, 0.28)', fill: 'rgba(234, 88, 12, 0.03)', node: 'rgba(234, 88, 12, 0.36)' },     // Primary Orange
      { stroke: 'rgba(194, 65, 12, 0.24)', fill: 'rgba(194, 65, 12, 0.025)', node: 'rgba(194, 65, 12, 0.32)' },   // Hover Dark Orange
      { stroke: 'rgba(23, 23, 23, 0.16)', fill: 'rgba(23, 23, 23, 0.02)', node: 'rgba(23, 23, 23, 0.22)' },       // Heading Black
      { stroke: 'rgba(82, 82, 82, 0.2)', fill: 'rgba(82, 82, 82, 0.025)', node: 'rgba(82, 82, 82, 0.26)' }       // Body Grey
    ];

    class FloatingShape3D {
      constructor(index, total) {
        const type = index % 3;
        if (type === 0) {
          this.verts = CUBE_VERTS;
          this.edges = CUBE_EDGES;
        } else if (type === 1) {
          this.verts = OCTA_VERTS;
          this.edges = OCTA_EDGES;
        } else {
          this.verts = TETRA_VERTS;
          this.edges = TETRA_EDGES;
        }

        // Distribute evenly across viewport with organic jitter
        const cols = Math.ceil(Math.sqrt(total * (width / Math.max(height, 1))));
        const rows = Math.ceil(total / Math.max(cols, 1));
        const col = index % Math.max(cols, 1);
        const row = Math.floor(index / Math.max(cols, 1));
        const cellW = width / Math.max(cols, 1);
        const cellH = height / Math.max(rows, 1);

        this.x = col * cellW + (0.2 + Math.random() * 0.6) * cellW;
        this.y = row * cellH + (0.2 + Math.random() * 0.6) * cellH;
        this.depth = Math.random() * 0.6 + 0.55;
        this.size = (Math.random() * 22 + 22) * this.depth;
        this.vx = (Math.random() - 0.5) * 0.28 * this.depth;
        this.vy = (Math.random() - 0.5) * 0.28 * this.depth;
        this.rx = Math.random() * Math.PI * 2;
        this.ry = Math.random() * Math.PI * 2;
        this.vrx = (Math.random() - 0.5) * 0.006 + 0.002;
        this.vry = (Math.random() - 0.5) * 0.007 + 0.0025;
        this.palette = SHAPE_PALETTE[index % SHAPE_PALETTE.length];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.rx += this.vrx;
        this.ry += this.vry;

        // Gentle mouse repulsion as floating background obstacles
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const avoidRadius = 150;
          if (dist < avoidRadius && dist > 0.1) {
            const force = (avoidRadius - dist) / avoidRadius;
            this.x -= (dx / dist) * force * 0.9 * this.depth;
            this.y -= (dy / dist) * force * 0.9 * this.depth;
          }
        }

        if (this.x < -70) this.x = width + 70;
        if (this.x > width + 70) this.x = -70;
        if (this.y < -70) this.y = height + 70;
        if (this.y > height + 70) this.y = -70;
      }

      draw() {
        const cosX = Math.cos(this.rx);
        const sinX = Math.sin(this.rx);
        const cosY = Math.cos(this.ry);
        const sinY = Math.sin(this.ry);
        const focal = 250;

        let offsetX = 0;
        let offsetY = 0;
        if (mouse.x !== null && mouse.y !== null) {
          offsetX = ((mouse.x - width * 0.5) / width) * 24 * this.depth;
          offsetY = ((mouse.y - height * 0.5) / height) * 24 * this.depth;
        }

        const projected = this.verts.map(([vx, vy, vz]) => {
          const x1 = vx * cosY - vz * sinY;
          const z1 = vx * sinY + vz * cosY;
          const y2 = vy * cosX - z1 * sinX;
          const z2 = vy * sinX + z1 * cosX;

          const scale = focal / (focal + z2 * this.size * 0.5);
          return [
            this.x + offsetX + x1 * this.size * scale,
            this.y + offsetY + y2 * this.size * scale
          ];
        });

        // Subtle soft translucent core aura
        ctx.beginPath();
        ctx.arc(this.x + offsetX, this.y + offsetY, this.size * 0.95, 0, Math.PI * 2);
        ctx.fillStyle = this.palette.fill;
        ctx.fill();

        // Crisp 3D wireframe edges
        ctx.beginPath();
        for (let i = 0; i < this.edges.length; i++) {
          const [a, b] = this.edges[i];
          ctx.moveTo(projected[a][0], projected[a][1]);
          ctx.lineTo(projected[b][0], projected[b][1]);
        }
        ctx.strokeStyle = this.palette.stroke;
        ctx.lineWidth = 1.35;
        ctx.stroke();

        // Crisp corner vertices
        ctx.fillStyle = this.palette.node;
        for (let i = 0; i < projected.length; i++) {
          ctx.beginPath();
          ctx.arc(projected[i][0], projected[i][1], 1.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function initParticles() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
      const totalShapes = getShapeCount();
      floatingShapes = [];
      for (let i = 0; i < totalShapes; i++) {
        floatingShapes.push(new FloatingShape3D(i, totalShapes));
      }
    }

    function connectParticles() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const opacity = 1 - dist / maxDistance;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(234, 88, 12, ${opacity * 0.1})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }
    }

    function renderFrame(shouldUpdate) {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < floatingShapes.length; i++) {
        if (shouldUpdate) floatingShapes[i].update();
        floatingShapes[i].draw();
      }
      for (let i = 0; i < particles.length; i++) {
        if (shouldUpdate) particles[i].update();
        particles[i].draw();
      }
      connectParticles();
    }

    function animate() {
      renderFrame(true);
      requestAnimationFrame(animate);
    }

    initParticles();
    if (prefersReducedMotion) {
      renderFrame(false);
    } else {
      animate();
    }

    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initParticles();
        if (prefersReducedMotion) renderFrame(false);
      }, 150);
    });
  }

  // ----------------------------------------------------------------------------
  // 3. TYPEWRITER EFFECT
  // ----------------------------------------------------------------------------
  const typewriterEl = document.getElementById('typewriter');
  if (typewriterEl) {
    const roles = [
      'Aspiring MERN Stack Developer',
      'Computer Engineering Student',
      'Backend & API Explorer',
      'Problem Solver & DSA Enthusiast'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 90;
    const deletingSpeed = 45;
    const delayBetweenWords = 1800;

    function type() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        typewriterEl.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typewriterEl.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      let delta = isDeleting ? deletingSpeed : typingSpeed;

      if (!isDeleting && charIndex === currentRole.length) {
        delta = delayBetweenWords;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delta = 400;
      }

      setTimeout(type, delta);
    }

    setTimeout(type, 600);
  }

  // ----------------------------------------------------------------------------
  // 4. STICKY NAVBAR & ACTIVE LINK ON SCROLL
  // ----------------------------------------------------------------------------
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function updateNavbar() {
    const scrollY = window.pageYOffset;

    // Header background blur & shadow
    if (scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active link highlighting
    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 140;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });

        drawerLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  // ----------------------------------------------------------------------------
  // 5. MOBILE DRAWER NAVIGATION
  // ----------------------------------------------------------------------------
  const navToggle = document.getElementById('nav-toggle');
  const drawerClose = document.getElementById('drawer-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');

  function openDrawer() {
    mobileDrawer.classList.add('open');
    drawerOverlay.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer.classList.remove('open');
    drawerOverlay.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (navToggle) navToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

  drawerLinks.forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  // ----------------------------------------------------------------------------
  // 6. SKILLS TAB FILTERING
  // ----------------------------------------------------------------------------
  const skillFilterBtns = document.querySelectorAll('.skill-filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      skillFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      skillCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 20);
          setTimeout(() => {
            if (card.style.display === 'flex') card.style.transform = '';
          }, 300);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // ----------------------------------------------------------------------------
  // 7. PROJECTS TAB FILTERING
  // ----------------------------------------------------------------------------
  const projectFilterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      projectFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 20);
          setTimeout(() => {
            if (card.style.display === 'flex') card.style.transform = '';
          }, 300);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // ----------------------------------------------------------------------------
  // 8. INTERACTIVE PROJECT DETAILS MODAL
  // ----------------------------------------------------------------------------
  const projectModal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBodyContent = document.getElementById('modal-body-content');
  const modalTriggers = document.querySelectorAll('.project-modal-trigger');

  // Detailed Project Database
  const projectData = {
    'bank-transaction': {
      title: 'Bank Transaction Management System',
      tag: 'Full Stack & ACID Financial Transactions',
      image: 'assets/images/project-bank.svg',
      overview: 'An enterprise-grade financial transaction platform designed to manage customer bank accounts, process concurrent fund transfers, enforce double-entry bookkeeping, and ensure strict ACID guarantees. Powered by the MERN stack with MongoDB session-based transaction rollbacks and JWT security.',
      features: [
        'Atomic, consistent fund transfer engine with automatic transaction rollbacks on failure.',
        'Real-time account balance updates and multi-currency exchange rate calculation.',
        'Cryptographic audit trail with SHA-256 hash chains verifying transaction integrity.',
        'Multi-factor role-based access control (Admin, Teller, Customer) with JWT authentication.',
        'Interactive financial analytics dashboard displaying cash flow trends and PDF statement exports.'
      ],
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'ACID Transactions', 'JWT', 'RESTful APIs', 'Tailwind CSS'],
      github: 'https://github.com/dakshfadadu236',
      demo: 'https://bank-ledger.enterprise.io'
    },
    'ai-resume': {
      title: 'AI Powered Resume Analyzer',
      tag: 'AI, LLM Integration & Natural Language Processing',
      image: 'assets/images/project-resume.svg',
      overview: 'An advanced AI-powered recruitment intelligence tool that evaluates candidate resumes against industry job descriptions. Built using React.js and Node.js with LangChain and OpenAI / NLP APIs, it delivers instant ATS compliance scoring, keyword gap diagnostics, and automated semantic feedback.',
      features: [
        'Automated PDF & DOCX text extraction with structural parsing (Skills, Experience, Education).',
        'Real-time ATS (Applicant Tracking System) compatibility score calculation (0 - 100%).',
        'Semantic keyword matching comparing resume vocabulary against target job postings.',
        'Generative AI suggestions providing bullet-point rewrites and quantifiable metric recommendations.',
        'Interactive visual score breakdown with skill alignment radar and formatting health checks.'
      ],
      tech: ['React.js', 'Node.js', 'Express.js', 'OpenAI / NLP', 'PDF Parsing', 'MongoDB', 'Tailwind CSS'],
      github: 'https://github.com/dakshfadadu236',
      demo: 'https://ai-resume-analyzer.dev'
    }
  };

  function openProjectModal(projectId) {
    const data = projectData[projectId];
    if (!data) return;

    modalBodyContent.innerHTML = `
      <div class="modal-image-box">
        <img src="${data.image}" alt="${data.title}">
      </div>
      <div class="modal-header-info">
        <span class="modal-tag">${data.tag}</span>
        <h3 class="modal-title">${data.title}</h3>
      </div>
      <p class="modal-overview">${data.overview}</p>
      
      <h4 class="modal-section-title"><i class="fa-solid fa-star"></i> Key Architecture Features</h4>
      <div class="modal-feature-list">
        ${data.features.map(f => `
          <div class="modal-feature-item">
            <i class="fa-solid fa-circle-check"></i>
            <span>${f}</span>
          </div>
        `).join('')}
      </div>

      <h4 class="modal-section-title"><i class="fa-solid fa-code"></i> Technologies & Tools</h4>
      <div class="modal-tech-stack">
        ${data.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
      </div>

      <div class="modal-actions">
        <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
          <i class="fa-brands fa-github"></i> View GitHub Repo
        </a>
        <a href="${data.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-glass">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo / Documentation
        </a>
      </div>
    `;

    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const projectId = trigger.getAttribute('data-target');
      openProjectModal(projectId);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  // Keyboard escape handler for drawer & modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeProjectModal();
    }
  });

  // ----------------------------------------------------------------------------
  // 9. COPY EMAIL TO CLIPBOARD WITH TOAST
  // ----------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyTooltip = document.getElementById('copy-tooltip');
  const toast = document.getElementById('toast-notification');
  const toastMessage = document.getElementById('toast-message');

  function showToast(message) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = 'dakshfadadu236@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          handleCopiedState();
        }).catch(() => {
          fallbackCopyText(email);
        });
      } else {
        fallbackCopyText(email);
      }
    });
  }

  function fallbackCopyText(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      handleCopiedState();
    } catch (err) {
      showToast('Could not copy email, please copy manually: ' + text);
    }
    document.body.removeChild(textArea);
  }

  function handleCopiedState() {
    copyEmailBtn.classList.add('copied');
    if (copyTooltip) copyTooltip.textContent = 'Copied!';
    showToast('Email address copied to clipboard: dakshfadadu236@gmail.com');

    setTimeout(() => {
      copyEmailBtn.classList.remove('copied');
      if (copyTooltip) copyTooltip.textContent = 'Copy';
    }, 2500);
  }

  // ----------------------------------------------------------------------------
  // 10. INTERACTIVE CONTACT FORM WITH CLIENT-SIDE VALIDATION
  // ----------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const submitBtn = document.getElementById('submit-btn');
  const formAlert = document.getElementById('form-alert');

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  function checkField(input, condition) {
    const group = input.closest('.form-group');
    if (!condition) {
      group.classList.add('has-error');
      return false;
    } else {
      group.classList.remove('has-error');
      return true;
    }
  }

  // Live input error removal
  [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      const group = input.closest('.form-group');
      if (group) group.classList.remove('has-error');
      if (formAlert) formAlert.style.display = 'none';
    });
  });

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = checkField(nameInput, nameInput.value.trim().length >= 2);
      const isEmailValid = checkField(emailInput, validateEmail(emailInput.value.trim()));
      const isSubjectValid = checkField(subjectInput, subjectInput.value.trim().length >= 3);
      const isMessageValid = checkField(messageInput, messageInput.value.trim().length >= 10);

      if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
        if (formAlert) {
          formAlert.className = 'form-alert error';
          formAlert.textContent = 'Please fix the errors in the highlighted fields above.';
          formAlert.style.display = 'block';
        }
        return;
      }

      // Live submission to FormBoost endpoint
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      const endpoint = 'https://formboost.app/f/4gzvx8a7';
      const payload = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        subject: subjectInput.value.trim(),
        message: messageInput.value.trim()
      };

      fetch(endpoint, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })
        .then(async (response) => {
          submitBtn.classList.remove('loading');
          submitBtn.disabled = false;

          if (response.ok) {
            const senderName = payload.name;
            contactForm.reset();

            if (formAlert) {
              formAlert.className = 'form-alert success';
              formAlert.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you, <strong>${senderName}</strong>! Your message has been sent successfully. I will get back to you soon.`;
              formAlert.style.display = 'block';
            }

            showToast(`Message sent from ${senderName}! Thank you.`);
          } else {
            let errorData;
            try {
              errorData = await response.json();
            } catch (_) {}
            const errorMsg = errorData?.message || errorData?.error || 'Failed to deliver message. Please try again or email directly.';
            if (formAlert) {
              formAlert.className = 'form-alert error';
              formAlert.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> ${errorMsg}`;
              formAlert.style.display = 'block';
            }
            showToast('Failed to send message.');
          }
        })
        .catch((error) => {
          submitBtn.classList.remove('loading');
          submitBtn.disabled = false;

          if (formAlert) {
            formAlert.className = 'form-alert error';
            formAlert.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> An error occurred while sending. You can also reach me directly at <a href="mailto:dakshfadadu236@gmail.com" style="color:var(--accent-cyan);text-decoration:underline;">dakshfadadu236@gmail.com</a>.`;
            formAlert.style.display = 'block';
          }
          showToast('Could not send message. Please try again.');
        });
    });
  }

  // ----------------------------------------------------------------------------
  // 11. BACK TO TOP BUTTON
  // ----------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('back-to-top-btn');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ----------------------------------------------------------------------------
  // 12. SCROLL REVEAL ANIMATION
  // ----------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach((el) => revealObserver.observe(el));

  // ----------------------------------------------------------------------------
  // 13. 3D MOUSE INTERACTION (HERO PARALLAX & CARD TILT)
  // ----------------------------------------------------------------------------
  if (!prefersReducedMotion && supportsFineHover) {
    // 13a. Smooth 3D Hero Parallax Stage
    const heroSection = document.getElementById('hero');
    const avatarCardWrapper = document.querySelector('.avatar-card-wrapper');

    if (heroSection && avatarCardWrapper) {
      let targetRx = 0;
      let targetRy = 0;
      let currentRx = 0;
      let currentRy = 0;
      let heroRafId = null;

      function updateHeroParallax() {
        currentRx += (targetRx - currentRx) * 0.1;
        currentRy += (targetRy - currentRy) * 0.1;

        avatarCardWrapper.style.transform = `perspective(1100px) rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(2)}deg)`;

        if (Math.abs(targetRx - currentRx) > 0.03 || Math.abs(targetRy - currentRy) > 0.03) {
          heroRafId = requestAnimationFrame(updateHeroParallax);
        } else {
          heroRafId = null;
          if (targetRx === 0 && targetRy === 0) {
            avatarCardWrapper.classList.remove('is-tilting');
            avatarCardWrapper.style.transform = '';
          }
        }
      }

      heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        const normX = (e.clientX - rect.left) / rect.width - 0.5;
        const normY = (e.clientY - rect.top) / rect.height - 0.5;

        targetRy = normX * 14;
        targetRx = -normY * 12;
        avatarCardWrapper.classList.add('is-tilting');
        if (!heroRafId) {
          heroRafId = requestAnimationFrame(updateHeroParallax);
        }
      }, { passive: true });

      heroSection.addEventListener('mouseleave', () => {
        targetRx = 0;
        targetRy = 0;
        if (!heroRafId) {
          heroRafId = requestAnimationFrame(updateHeroParallax);
        }
      });
    }

    // 13b. Mouse-following 3D Tilt for Cards
    function attach3DTilt(selector, { maxTilt, liftY, liftZ, scale }) {
      const elements = document.querySelectorAll(selector);

      elements.forEach((el) => {
        let rafId = null;
        let lastEvent = null;

        function applyTilt() {
          rafId = null;
          if (!lastEvent) return;

          const rect = el.getBoundingClientRect();
          const x = lastEvent.clientX - rect.left;
          const y = lastEvent.clientY - rect.top;
          const normX = x / rect.width - 0.5;
          const normY = y / rect.height - 0.5;

          const rotateY = normX * (maxTilt * 2);
          const rotateX = -normY * (maxTilt * 2);

          el.style.setProperty('--mouse-x', `${x.toFixed(1)}px`);
          el.style.setProperty('--mouse-y', `${y.toFixed(1)}px`);
          el.style.transform = `perspective(1050px) translate3d(0, ${liftY}px, ${liftZ}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`;
        }

        el.addEventListener('mouseenter', () => {
          el.classList.add('is-tilting');
        });

        el.addEventListener('mousemove', (e) => {
          lastEvent = e;
          if (!rafId) {
            rafId = requestAnimationFrame(applyTilt);
          }
        }, { passive: true });

        el.addEventListener('mouseleave', () => {
          lastEvent = null;
          if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
          el.classList.remove('is-tilting');
          el.style.transform = '';
        });
      });
    }

    attach3DTilt('.skill-card', { maxTilt: 5, liftY: -6, liftZ: 8, scale: 1.01 });
    attach3DTilt('.pillar-card', { maxTilt: 3.5, liftY: -4, liftZ: 6, scale: 1.006 });
    attach3DTilt('.contact-info, .contact-form-wrapper', { maxTilt: 1.8, liftY: -2, liftZ: 4, scale: 1.002 });
  }
});
