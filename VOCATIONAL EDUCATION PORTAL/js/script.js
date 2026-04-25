// script.js - shared interactive functionality

document.addEventListener('DOMContentLoaded', () => {

  // ---------- MOBILE NAV TOGGLE (red & white) ----------
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.main-nav');
  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      if (navMenu.style.display === 'flex') {
        navMenu.style.display = 'none';
      } else {
        navMenu.style.display = 'flex';
        navMenu.style.flexDirection = 'column';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '70px';
        navMenu.style.left = '0';
        navMenu.style.width = '100%';
        navMenu.style.backgroundColor = 'white';
        navMenu.style.padding = '1rem';
        navMenu.style.boxShadow = '0 12px 20px rgba(0,0,0,0.05)';
        navMenu.style.zIndex = '99';
        const ul = navMenu.querySelector('ul');
        if (ul) ul.style.flexDirection = 'column';
      }
    });
  }

  // ---------- QUIZ MODAL for demo.html (career quiz) ----------
  const quizTrigger = document.getElementById('quizTriggerBtn');
  const quizModal = document.getElementById('quizModal');
  const closeQuizSpan = document.querySelector('.closeQuiz');
  if (quizTrigger && quizModal) {
    quizTrigger.addEventListener('click', () => {
      quizModal.style.display = 'flex';
    });
    if (closeQuizSpan) {
      closeQuizSpan.addEventListener('click', () => {
        quizModal.style.display = 'none';
      });
    }
    window.addEventListener('click', (e) => {
      if (e.target === quizModal) quizModal.style.display = 'none';
    });
    const quizOptions = document.querySelectorAll('.quiz-opt');
    const feedbackDiv = document.getElementById('quizFeedback');
    quizOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        feedbackDiv.innerHTML = `<p style="color:#b91c1c; margin-top:16px;">✅ Great choice! A SkillForge mentor will reach out with a tailored roadmap for <strong>${opt.innerText}</strong>.</p>`;
        setTimeout(() => {
          feedbackDiv.innerHTML = '';
          quizModal.style.display = 'none';
        }, 1800);
      });
    });
  }

  // ---------- CONTACT FORM VALIDATION (contact.html) ----------
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      const msg = document.getElementById('message')?.value.trim();
      if (!name || !email || !msg) {
        formFeedback.innerHTML = '<span style="color:#c62828;">⚠️ Please fill all required fields.</span>';
        return;
      }
      if (!email.includes('@') || !email.includes('.')) {
        formFeedback.innerHTML = '<span style="color:#c62828;">⚠️ Enter a valid email address.</span>';
        return;
      }
      formFeedback.innerHTML = '<span style="color:#2e7d32;">✓ Message sent! Our team will reply within 24h (demo inquiry).</span>';
      contactForm.reset();
      setTimeout(() => formFeedback.innerHTML = '', 4000);
    });
  }

  // Additional: fix image fallback for missing assets (graceful)
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('error', function() {
      if (!this.dataset.fallback) {
        this.src = 'https://placehold.co/800x500/ffe0e0/c62828?text=SkillForge+Visual';
        this.dataset.fallback = 'true';
      }
    });
  });
});