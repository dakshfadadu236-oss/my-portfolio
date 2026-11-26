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

  // ----------------------------------------------------------------------------
  // 2. INTERACTIVE PARTICLES CANVAS
  // ----------------------------------------------------------------------------
  const canvas = document.getElementById('bg-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let particles = [];
    const particleCount = Math.min(Math.floor(width / 22), 65);
    const maxDistance = 110;

    let mouse = { x: null, y: null, radius: 120 };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45;
        this.radius = Math.random() * 1.8 + 0.8;
        this.baseColor = Math.random() > 0.4 ? 'rgba(99, 102, 241, ' : 'rgba(6, 182, 212, ';
        this.alpha = Math.random() * 0.45 + 0.15;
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
            this.x -= Math.cos(angle) * force * 1.5;
            this.y -= Math.sin(angle) * force * 1.5;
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

    function initParticles() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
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
            ctx.strokeStyle = `rgba(99, 102, 241, ${opacity * 0.14})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      connectParticles();
      requestAnimationFrame(animate);
    }

    initParticles();
    animate();

    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initParticles();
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
});
